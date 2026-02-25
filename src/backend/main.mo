// Copyright 2024 krause. Licensed under MIT license; see LICENSE for details.

import Map "mo:core/Map";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";
import Stripe "stripe/stripe";
import OutCall "http-outcalls/outcall";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // Include authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  //--------------------------
  // GAME DATA / TYPES
  //--------------------------

  // User profile type
  public type UserProfile = {
    name : Text;
    email : ?Text;
  };

  // User progress data and types
  public type UserProgress = {
    xp : Nat;
    level : Nat;
    streakCount : Nat;
    longestStreak : Nat;
    hearts : Nat;
    subscriptionTier : SubscriptionTier;
    lastActivity : Time.Time;
    badges : List.List<Text>;
    learningGoals : List.List<Text>;
    placementQuizResults : Nat;
    completedLessons : Map.Map<Text, Nat>;
  };

  public type SubscriptionTier = {
    #free;
    #plus;
    #pro;
  };

  // DTO for UserProgress
  public type UserProgressView = {
    xp : Nat;
    level : Nat;
    streakCount : Nat;
    longestStreak : Nat;
    hearts : Nat;
    subscriptionTier : SubscriptionTier;
    lastActivity : Time.Time;
    badges : [Text];
    learningGoals : [Text];
    placementQuizResults : Nat;
    completedLessons : [(Text, Nat)];
  };

  // Lesson structures
  public type MathTopic = {
    #preAlgebra;
    #algebraI;
    #algebraII;
    #geometry;
    #trigonometry;
    #preCalculus;
    #calculus;
    #literalAlgebra;
    #statisticsProbability;
    #linearAlgebra;
    #financialMath;
  };

  public type DifficultyLevel = {
    #beginner;
    #intermediate;
    #advanced;
  };

  public type ExerciseType = {
    #multipleChoice;
    #fillInBlank;
    #dragDrop;
    #stepByStep;
    #timedChallenge;
  };

  public type Exercise = {
    exerciseType : ExerciseType;
    question : Text;
    correctAnswer : Text;
    possibleAnswers : List.List<Text>;
    explanation : Text;
  };

  public type Lesson = {
    id : Text;
    title : Text;
    description : Text;
    topic : MathTopic;
    difficulty : DifficultyLevel;
    exercises : List.List<Exercise>;
    conceptExplanation : Text;
  };

  // DTO for Exercise
  public type ExerciseView = {
    exerciseType : ExerciseType;
    question : Text;
    correctAnswer : Text;
    possibleAnswers : [Text];
    explanation : Text;
  };

  // DTO for Lesson
  public type LessonView = {
    id : Text;
    title : Text;
    description : Text;
    topic : MathTopic;
    difficulty : DifficultyLevel;
    exercises : [ExerciseView];
    conceptExplanation : Text;
  };

  // Session data
  public type SessionData = {
    currentLesson : Nat;
    questionsAnswered : Nat;
    correctCount : Nat;
    incorrectCount : Nat;
    xpEarned : Nat;
    mistakes : List.List<Text>;
  };

  //--------------------------
  // STATE
  //--------------------------

  // User profiles
  let userProfiles = Map.empty<Principal, UserProfile>();

  // User progress
  let userProgressMap = Map.empty<Principal, UserProgress>();

  // Helper function to get or create user progress
  func getOrCreateUserProgress(caller : Principal) : UserProgress {
    switch (userProgressMap.get(caller)) {
      case (null) {
        let newUserProgress : UserProgress = {
          xp = 0;
          level = 1;
          streakCount = 0;
          longestStreak = 0;
          hearts = 5;
          subscriptionTier = #free;
          lastActivity = Time.now();
          badges = List.empty<Text>();
          learningGoals = List.empty<Text>();
          placementQuizResults = 0;
          completedLessons = Map.empty<Text, Nat>();
        };
        userProgressMap.add(caller, newUserProgress);
        newUserProgress;
      };
      case (?state) { state };
    };
  };

  // Lessons
  let lessons = Map.empty<Text, Lesson>();
  let lessonsForTopic = Map.empty<Text, List.List<Text>>();

  //--------------------------
  // CONVERSION FUNCTIONS
  //--------------------------

  // Convert Exercise to ExerciseView
  func exerciseValToView(exercise : Exercise) : ExerciseView {
    { exercise with possibleAnswers = exercise.possibleAnswers.toArray() };
  };

  // Convert Lesson to LessonView
  func lessonValToView(lesson : Lesson) : LessonView {
    {
      lesson with
      exercises = lesson.exercises.toArray().map(exerciseValToView);
    };
  };

  // Convert UserProgress to UserProgressView
  func userProgressValToView(progress : UserProgress) : UserProgressView {
    {
      progress with
      badges = progress.badges.toArray();
      learningGoals = progress.learningGoals.toArray();
      completedLessons = progress.completedLessons.toArray();
    };
  };

  // Convert ExerciseView to Exercise
  func exerciseViewToVal(exercise : ExerciseView) : Exercise {
    {
      exercise with possibleAnswers = List.fromArray(exercise.possibleAnswers);
    };
  };

  // Convert LessonView to Lesson
  func lessonViewToVal(lesson : LessonView) : Lesson {
    {
      lesson with
      exercises = List.fromArray(lesson.exercises.map(exerciseViewToVal));
    };
  };

  // Convert UserProgressView to UserProgress
  func userProgressViewToVal(progress : UserProgressView) : UserProgress {
    {
      progress with
      badges = List.fromArray(progress.badges);
      learningGoals = List.fromArray(progress.learningGoals);
      completedLessons = Map.fromArray<Text, Nat>(progress.completedLessons);
    };
  };

  //--------------------------
  // USER PROFILE FUNCTIONS
  //--------------------------

  // (getCallerUserProfile, getUserProfile and saveCallerUserProfile are now included in MixinAuthorization.)

  //--------------------------
  // PUBLIC FUNCTIONS
  //--------------------------

  // User progress
  public query ({ caller }) func getUserProgress() : async UserProgressView {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access progress data");
    };

    switch (userProgressMap.get(caller)) {
      case (null) {
        Runtime.trap("No progress data found");
      };
      case (?progress) { userProgressValToView(progress) };
    };
  };

  public shared ({ caller }) func updateUserProgress(progress : UserProgressView) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update progress data");
    };
    userProgressMap.add(caller, userProgressViewToVal(progress));
  };

  public query ({ caller }) func getLessonsForTopic(topic : MathTopic) : async [Text] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access lessons");
    };
    switch (lessonsForTopic.get(debug_show (topic))) {
      case (null) { [] };
      case (?lessonIds) { lessonIds.toArray() };
    };
  };

  //--------------------------
  // LESSON/GAME LOGIC
  //--------------------------

  func completeExercise(caller : Principal, lessonId : Text, correct : Bool) {
    let progress = getOrCreateUserProgress(caller);

    let xpGained = if (correct) { 10 } else { 2 };
    let updatedXP = progress.xp + xpGained;
    let updatedStreakCount = if (correct) { progress.streakCount + 1 } else { 0 };
    let updatedLongestStreak = Nat.max(updatedStreakCount, progress.longestStreak);

    // Record completed lesson with XP
    let updatedCompletedLessons = progress.completedLessons.clone();
    switch (updatedCompletedLessons.get(lessonId)) {
      case (null) {
        updatedCompletedLessons.add(lessonId, xpGained);
      };
      case (?existingXp) {
        updatedCompletedLessons.add(lessonId, existingXp + xpGained);
      };
    };

    // Update progress
    let updatedProgress : UserProgress = {
      xp = updatedXP;
      level = progress.level;
      streakCount = updatedStreakCount;
      longestStreak = updatedLongestStreak;
      hearts = progress.hearts;
      subscriptionTier = progress.subscriptionTier;
      lastActivity = Time.now();
      badges = progress.badges;
      learningGoals = progress.learningGoals;
      placementQuizResults = progress.placementQuizResults;
      completedLessons = updatedCompletedLessons;
    };

    userProgressMap.add(caller, updatedProgress);
  };

  //--------------------------
  // ADMIN FUNCTIONS
  //--------------------------

  public shared ({ caller }) func addLesson(lesson : LessonView) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add lessons");
    };

    let lessonVal = lessonViewToVal(lesson);
    lessons.add(lessonVal.id, lessonVal);

    // Add lesson to topic mapping
    let topicKey = debug_show (lessonVal.topic);
    let existing = switch (lessonsForTopic.get(topicKey)) {
      case (null) {
        let newList = List.empty<Text>();
        newList.add(lessonVal.id);
        newList;
      };
      case (?existing) {
        existing.add(lessonVal.id);
        existing;
      };
    };

    lessonsForTopic.add(topicKey, existing);
  };

  public query ({ caller }) func getLesson(lessonId : Text) : async LessonView {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access lessons");
    };
    switch (lessons.get(lessonId)) {
      case (null) { Runtime.trap("Lesson not found") };
      case (?lesson) { lessonValToView(lesson) };
    };
  };

  //--------------------------
  // SUBSCRIPTION MANAGEMENT
  //--------------------------

  // Subscription management
  var configuration : ?Stripe.StripeConfiguration = null;

  public query ({ caller }) func isStripeConfigured() : async Bool {
    configuration != null;
  };

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    configuration := ?config;
  };

  func getStripeConfiguration() : Stripe.StripeConfiguration {
    switch (configuration) {
      case (null) { Runtime.trap("Stripe needs to be first configured") };
      case (?value) { value };
    };
  };

  public shared ({ caller }) func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check session status");
    };
    await Stripe.getSessionStatus(getStripeConfiguration(), sessionId, transform);
  };

  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create checkout sessions");
    };
    await Stripe.createCheckoutSession(getStripeConfiguration(), caller, items, successUrl, cancelUrl, transform);
  };

  public query ({ caller }) func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };
};

import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type Time = bigint;
export interface UserProgressView {
    xp: bigint;
    learningGoals: Array<string>;
    lastActivity: Time;
    badges: Array<string>;
    subscriptionTier: SubscriptionTier;
    level: bigint;
    completedLessons: Array<[string, bigint]>;
    longestStreak: bigint;
    placementQuizResults: bigint;
    streakCount: bigint;
    hearts: bigint;
}
export interface ExerciseView {
    question: string;
    explanation: string;
    correctAnswer: string;
    possibleAnswers: Array<string>;
    exerciseType: ExerciseType;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export interface LessonView {
    id: string;
    title: string;
    topic: MathTopic;
    difficulty: DifficultyLevel;
    exercises: Array<ExerciseView>;
    description: string;
    conceptExplanation: string;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export enum DifficultyLevel {
    intermediate = "intermediate",
    beginner = "beginner",
    advanced = "advanced"
}
export enum ExerciseType {
    dragDrop = "dragDrop",
    fillInBlank = "fillInBlank",
    multipleChoice = "multipleChoice",
    timedChallenge = "timedChallenge",
    stepByStep = "stepByStep"
}
export enum MathTopic {
    linearAlgebra = "linearAlgebra",
    calculus = "calculus",
    literalAlgebra = "literalAlgebra",
    preCalculus = "preCalculus",
    algebraI = "algebraI",
    geometry = "geometry",
    algebraII = "algebraII",
    preAlgebra = "preAlgebra",
    statisticsProbability = "statisticsProbability",
    financialMath = "financialMath",
    trigonometry = "trigonometry"
}
export enum SubscriptionTier {
    pro = "pro",
    free = "free",
    plus = "plus"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addLesson(lesson: LessonView): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    getCallerUserRole(): Promise<UserRole>;
    getLesson(lessonId: string): Promise<LessonView>;
    getLessonsForTopic(topic: MathTopic): Promise<Array<string>>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    getUserProgress(): Promise<UserProgressView>;
    isCallerAdmin(): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateUserProgress(progress: UserProgressView): Promise<void>;
}

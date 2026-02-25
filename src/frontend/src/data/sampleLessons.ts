import {
  LessonView,
  ExerciseView,
  MathTopic,
  DifficultyLevel,
  ExerciseType,
} from '../backend';

// Sample lessons for Pre-Algebra
export const sampleLessons: LessonView[] = [
  {
    id: 'pre-algebra-1',
    title: 'Introduction to Integers',
    topic: MathTopic.preAlgebra,
    difficulty: DifficultyLevel.beginner,
    description: 'Learn about positive and negative numbers',
    conceptExplanation:
      'Integers are whole numbers that can be positive, negative, or zero. They are used to represent quantities in both directions, like temperatures above and below freezing, or money earned and spent.',
    exercises: [
      {
        exerciseType: ExerciseType.multipleChoice,
        question: 'What is -5 + 8?',
        possibleAnswers: ['3', '-3', '13', '-13'],
        correctAnswer: '3',
        explanation:
          'When adding a positive number to a negative number, find the difference and use the sign of the larger absolute value. |8| > |-5|, so the answer is positive: 8 - 5 = 3',
      },
      {
        exerciseType: ExerciseType.fillInBlank,
        question: 'If the temperature is -3°C and it rises by 7°C, what is the new temperature?',
        possibleAnswers: [],
        correctAnswer: '4',
        explanation: '-3 + 7 = 4°C. Starting from -3 and moving 7 units to the right on the number line gives us 4.',
      },
      {
        exerciseType: ExerciseType.multipleChoice,
        question: 'Which integer is greater: -10 or -5?',
        possibleAnswers: ['-10', '-5', 'They are equal', 'Cannot be determined'],
        correctAnswer: '-5',
        explanation:
          '-5 is greater than -10. On a number line, numbers to the right are always greater. -5 is closer to zero than -10.',
      },
      {
        exerciseType: ExerciseType.fillInBlank,
        question: 'Calculate: -12 - 8 = ?',
        possibleAnswers: [],
        correctAnswer: '-20',
        explanation:
          'Subtracting a positive number from a negative number moves further left on the number line: -12 - 8 = -20',
      },
      {
        exerciseType: ExerciseType.multipleChoice,
        question: 'What is the absolute value of -15?',
        possibleAnswers: ['15', '-15', '0', '30'],
        correctAnswer: '15',
        explanation:
          'The absolute value represents the distance from zero, which is always positive. |-15| = 15',
      },
    ],
  },
  {
    id: 'pre-algebra-2',
    title: 'Order of Operations',
    topic: MathTopic.preAlgebra,
    difficulty: DifficultyLevel.beginner,
    description: 'Master PEMDAS and solve complex expressions',
    conceptExplanation:
      'The order of operations (PEMDAS) tells us the sequence to follow when evaluating expressions: Parentheses, Exponents, Multiplication and Division (left to right), Addition and Subtraction (left to right).',
    exercises: [
      {
        exerciseType: ExerciseType.multipleChoice,
        question: 'Calculate: 3 + 4 × 2',
        possibleAnswers: ['14', '11', '10', '16'],
        correctAnswer: '11',
        explanation:
          'Following PEMDAS, multiply first: 4 × 2 = 8, then add: 3 + 8 = 11. Do NOT calculate left to right!',
      },
      {
        exerciseType: ExerciseType.stepByStep,
        question: 'Solve step by step: (6 + 2) × 3 - 4',
        possibleAnswers: [],
        correctAnswer: '20',
        explanation:
          'Step 1: Parentheses first: (6 + 2) = 8\nStep 2: Multiply: 8 × 3 = 24\nStep 3: Subtract: 24 - 4 = 20',
      },
      {
        exerciseType: ExerciseType.fillInBlank,
        question: 'What is 20 ÷ 4 + 3 × 2?',
        possibleAnswers: [],
        correctAnswer: '11',
        explanation:
          'Division and multiplication first (left to right): 20 ÷ 4 = 5, then 3 × 2 = 6, finally 5 + 6 = 11',
      },
      {
        exerciseType: ExerciseType.timedChallenge,
        question: 'Quick! Calculate: 15 - 3 × 2 + 8',
        possibleAnswers: [],
        correctAnswer: '17',
        explanation: 'Multiply first: 3 × 2 = 6, then left to right: 15 - 6 + 8 = 9 + 8 = 17',
      },
    ],
  },
  {
    id: 'pre-algebra-3',
    title: 'Introduction to Variables',
    topic: MathTopic.preAlgebra,
    difficulty: DifficultyLevel.intermediate,
    description: 'Understand variables and simple algebraic expressions',
    conceptExplanation:
      'Variables are symbols (usually letters) that represent unknown or changing values. They allow us to write general rules and solve problems where some information is missing.',
    exercises: [
      {
        exerciseType: ExerciseType.multipleChoice,
        question: 'If x = 5, what is 3x + 2?',
        possibleAnswers: ['17', '15', '13', '10'],
        correctAnswer: '17',
        explanation: 'Substitute x = 5: 3(5) + 2 = 15 + 2 = 17',
      },
      {
        exerciseType: ExerciseType.fillInBlank,
        question: 'Solve for x: x + 7 = 12',
        possibleAnswers: [],
        correctAnswer: '5',
        explanation:
          'Subtract 7 from both sides: x + 7 - 7 = 12 - 7, so x = 5. Check: 5 + 7 = 12 ✓',
      },
      {
        exerciseType: ExerciseType.dragDrop,
        question: 'Arrange the steps to solve: 2x = 10',
        possibleAnswers: ['Divide both sides by 2', 'x = 5', 'Check: 2(5) = 10'],
        correctAnswer: 'Divide both sides by 2',
        explanation:
          'To isolate x, divide both sides by 2: 2x ÷ 2 = 10 ÷ 2, which gives x = 5',
      },
      {
        exerciseType: ExerciseType.multipleChoice,
        question: 'If y = 3, what is 4y - 6?',
        possibleAnswers: ['6', '12', '8', '18'],
        correctAnswer: '6',
        explanation: 'Substitute y = 3: 4(3) - 6 = 12 - 6 = 6',
      },
    ],
  },
];

// Helper function to get lesson by ID
export function getLessonById(id: string): LessonView | undefined {
  return sampleLessons.find((lesson) => lesson.id === id);
}

// Helper function to get lessons by topic
export function getLessonsByTopic(topic: MathTopic): LessonView[] {
  return sampleLessons.filter((lesson) => lesson.topic === topic);
}

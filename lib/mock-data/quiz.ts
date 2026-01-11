export interface QuizQuestion {
  id: string;
  type: 'multiple-choice' | 'short-answer';
  question: string;
  points: number;
  options?: string[];
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    type: 'multiple-choice',
    question: 'What is the purpose of React Hooks?',
    points: 4,
    options: [
      'A. To use state and other React features in functional components',
      'B. To create class components',
      'C. To style React components',
      'D. To handle routing in React applications',
    ],
  },
  {
    id: 'q2',
    type: 'multiple-choice',
    question: 'Which hook is used for side effects in React?',
    points: 4,
    options: [
      'A. To use state and other React features in functional components',
      'B. To create class components',
      'C. To style React components',
      'D. To handle routing in React applications',
    ],
  },
  {
    id: 'q3',
    type: 'short-answer',
    question: 'Explain the Virtual DOM and its benefits',
    points: 10,
  },
  {
    id: 'q4',
    type: 'multiple-choice',
    question: 'What is the purpose of React Hooks?',
    points: 4,
    options: [
      'A. To use state and other React features in functional components',
      'B. To create class components',
      'C. To style React components',
      'D. To handle routing in React applications',
    ],
  },
  {
    id: 'q5',
    type: 'multiple-choice',
    question: 'Which hook is used for side effects in React?',
    points: 4,
    options: [
      'A. To use state and other React features in functional components',
      'B. To create class components',
      'C. To style React components',
      'D. To handle routing in React applications',
    ],
  },
  {
    id: 'q6',
    type: 'short-answer',
    question: 'Explain the Virtual DOM and its benefits',
    points: 10,
  },
];
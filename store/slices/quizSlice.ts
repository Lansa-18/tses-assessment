import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface QuizState {
  answers: Record<string, string>;
  currentQuestion: number;
  isSubmitted: boolean;
  score: number | null;
}

const initialState: QuizState = {
  answers: {},
  currentQuestion: 0,
  isSubmitted: false,
  score: null,
};

const quizSlice = createSlice({
  name: "quiz",
  initialState,
  reducers: {
    setAnswer: (
      state,
      action: PayloadAction<{ questionId: string; answer: string }>
    ) => {
      state.answers[action.payload.questionId] = action.payload.answer;
    },
    setCurrentQuestion: (state, action: PayloadAction<number>) => {
      state.currentQuestion = action.payload;
    },
    submitQuiz: (state) => {
      state.isSubmitted = true;
    },
    setScore: (state, action: PayloadAction<number>) => {
      state.score = action.payload;
    },
    resetQuiz: (state) => {
      state.answers = {};
      state.currentQuestion = 0;
      state.isSubmitted = false;
      state.score = null;
    },
  },
});

export const {
  setAnswer,
  setCurrentQuestion,
  submitQuiz,
  setScore,
  resetQuiz,
} = quizSlice.actions;
export default quizSlice.reducer;

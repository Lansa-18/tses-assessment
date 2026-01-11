import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface PaginationState {
  courses: { currentPage: number; totalPages: number };
  learners: { currentPage: number; totalPages: number };
}

const initialState: PaginationState = {
  courses: { currentPage: 1, totalPages: 24 },
  learners: { currentPage: 1, totalPages: 10 },
};

const paginationSlice = createSlice({
  name: 'pagination',
  initialState,
  reducers: {
    setCoursesPage: (state, action: PayloadAction<number>) => {
      state.courses.currentPage = action.payload;
    },
    setCoursesTotalPages: (state, action: PayloadAction<number>) => {
      state.courses.totalPages = action.payload;
    },
    setLearnersPage: (state, action: PayloadAction<number>) => {
      state.learners.currentPage = action.payload;
    },
    setLearnersTotalPages: (state, action: PayloadAction<number>) => {
      state.learners.totalPages = action.payload;
    },
  },
});

export const { setCoursesPage, setCoursesTotalPages, setLearnersPage, setLearnersTotalPages } = paginationSlice.actions;
export default paginationSlice.reducer;
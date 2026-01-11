import { configureStore } from '@reduxjs/toolkit';
import sidebarReducer from './slices/sidebarSlice';
import searchReducer from './slices/searchSlice';
import quizReducer from './slices/quizSlice';
import paginationReducer from './slices/paginationSlice';
import userReducer from './slices/userSlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      sidebar: sidebarReducer,
      search: searchReducer,
      quiz: quizReducer,
      pagination: paginationReducer,
      user: userReducer,
    },
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
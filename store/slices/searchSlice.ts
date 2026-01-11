import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SearchState {
  query: string;
  category: string | null;
  dateFilter: string | null;
}

const initialState: SearchState = {
  query: '',
  category: null,
  dateFilter: null,
};

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.query = action.payload;
    },
    setCategory: (state, action: PayloadAction<string | null>) => {
      state.category = action.payload;
    },
    setDateFilter: (state, action: PayloadAction<string | null>) => {
      state.dateFilter = action.payload;
    },
    clearFilters: (state) => {
      state.query = '';
      state.category = null;
      state.dateFilter = null;
    },
  },
});

export const { setSearchQuery, setCategory, setDateFilter, clearFilters } = searchSlice.actions;
export default searchSlice.reducer;
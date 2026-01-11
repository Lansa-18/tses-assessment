import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  profile: {
    name: string;
    email: string;
    avatar: string;
  };
  notifications: {
    count: number;
    unread: boolean;
  };
}

const initialState: UserState = {
  profile: {
    name: 'Madison Greg',
    email: 'Madison.reertr@gmail.com',
    avatar: '/assets/avatars/madison-greg.jpg',
  },
  notifications: {
    count: 4,
    unread: true,
  },
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserProfile: (state, action: PayloadAction<Partial<UserState['profile']>>) => {
      state.profile = { ...state.profile, ...action.payload };
    },
    setNotifications: (state, action: PayloadAction<{ count: number; unread: boolean }>) => {
      state.notifications = action.payload;
    },
    markNotificationsAsRead: (state) => {
      state.notifications.unread = false;
    },
  },
});

export const { setUserProfile, setNotifications, markNotificationsAsRead } = userSlice.actions;
export default userSlice.reducer;
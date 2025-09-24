import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface ProfileState {
  name: string;
  email: string;
  phone: string;
  profileImage?: string;
  notificationsEnabled: boolean;
}

const initialState: ProfileState = {
  name: "",
  email: "",
  phone: "",
  profileImage: undefined,
  notificationsEnabled: true,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    updateProfile: (state, action: PayloadAction<Partial<ProfileState>>) => {
      Object.assign(state, action.payload);
    },
    toggleNotifications: (state) => {
      state.notificationsEnabled = !state.notificationsEnabled;
    },
    resetProfile: () => initialState,
  },
});

export const { updateProfile, toggleNotifications, resetProfile } = profileSlice.actions;
export default profileSlice.reducer;


import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthUser } from "@/types/apis/auth.types";

type AuthStatus =
  | "checking"
  | "authenticated"
  | "unauthenticated";

type AuthState = {
  user: AuthUser | null;
  status: AuthStatus;
};

const initialState: AuthState = {
  user: null,
  status: "checking",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthenticated: (state, action: PayloadAction<AuthUser>) => {
      state.user = action.payload;
      state.status = "authenticated";
    },

    setChecking: (state) => {
      state.status = "checking";
    },

    clearAuth: (state) => {
      state.user = null;
      state.status = "unauthenticated";
    },
  },
});

export const {
  setAuthenticated,
  setChecking,
  clearAuth,
} = authSlice.actions;

export default authSlice.reducer;

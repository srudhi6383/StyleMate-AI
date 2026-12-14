import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type {
  AuthState,
  User,
} from "../../types/auth.types";

const initialState: AuthState = {
  user: null,
  initialized: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<User>
    ) => {
      state.user = action.payload;
      state.initialized = true;
    },

    clearCredentials: (state) => {
      state.user = null;
      state.initialized = true;
    },
  },
});

export const {
  setCredentials,
  clearCredentials,
} = authSlice.actions;

export default authSlice.reducer;
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { AuthResponse, LoginInput, User } from "../types/auth.types";
import { axiosApi } from "../utils/api";

interface UserState {
  usersData: User | null;
  userLoading: boolean;
  userError: string | null;
}
export const loginUser = createAsyncThunk<
  User,
  LoginInput,
  { rejectValue: string }
>("user/fetchUser", async (data, { rejectWithValue }) => {
  const api = new axiosApi();
  try {
    const response = await api.post<AuthResponse>("/auth/login", data);
    console.log("response", response);
    // Setting a cookie
    document.cookie = "token=" + response.token + "; path=/";
    return response.user;
  } catch (err: any) {
    return rejectWithValue(err.message); // <-- clean message from handleError
  }
});

const initialState: UserState = {
  usersData: null,
  userLoading: false,
  userError: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    logout: (state) => {
      state.usersData = null;
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.userLoading = true;
        state.userError = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.userLoading = false;
        state.usersData = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.userLoading = false;
        // ✅ prefer rejectWithValue over action.error.message
        state.userError = action.payload || "Something went wrong";
      });
  },
});

export const { logout } = userSlice.actions;
export default userSlice.reducer;

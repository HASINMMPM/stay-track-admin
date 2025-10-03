import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { axiosApi } from "../utils/api";
import type { User, UserGetResponse } from "../types/auth.types";

// Thunk
export const fetchResidents = createAsyncThunk<User[]>(
  "residents/fetchResidents",
  async () => {
    const api = new axiosApi();
    const response = await api.get<UserGetResponse>("/auth/get?role=user");
    return response.doc;
  }
);

// State type
interface ResidentsState {
  residentsList: User[];
  residentsLoading: boolean;

  error: string | null;
}

const initialState: ResidentsState = {
  residentsList: [],
  residentsLoading: false,
  error: null,
};

// Slice
const residentsSlice = createSlice({
  name: "owners",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchResidents.pending, (state) => {
        state.residentsLoading = true;
      })
      .addCase(fetchResidents.fulfilled, (state, action) => {
        state.residentsLoading = false;
        state.residentsList = action.payload; 
      })
      .addCase(fetchResidents.rejected, (state, action) => {
        state.residentsLoading = false;
        state.error = action.error.message ?? null;
      });
  },
});

export default residentsSlice.reducer;

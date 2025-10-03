import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { axiosApi } from "../utils/api";
import type { User, UserGetResponse } from "../types/auth.types";

// Thunk
export const fetchOwners = createAsyncThunk<User[]>(
  "owners/fetchOwners",
  async () => {
    const api = new axiosApi();
    const response = await api.get<UserGetResponse>("/auth/get?role=owner");
    return response.doc;
  }
);

// State type
interface OwnersState {
  ownersList: User[];
  ownersLoading: boolean;

  error: string | null;
}

const initialState: OwnersState = {
  ownersList: [],
  ownersLoading: false,
  error: null,
};

// Slice
const ownersSlice = createSlice({
  name: "owners",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOwners.pending, (state) => {
        state.ownersLoading = true;
      })
      .addCase(fetchOwners.fulfilled, (state, action) => {
        state.ownersLoading = false;
        state.ownersList = action.payload; 
      })
      .addCase(fetchOwners.rejected, (state, action) => {
        state.ownersLoading = false;
        state.error = action.error.message ?? null; 
      });
  },
});

export default ownersSlice.reducer;

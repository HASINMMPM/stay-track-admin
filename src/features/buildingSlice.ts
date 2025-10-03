import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { axiosApi } from "../utils/api";
import type { PaginatedBuildings, Building } from "../types/building.types";

// Thunks
export const fetchApprovedBuildings = createAsyncThunk<Building[]>(
  "building/fetchApprovedBuildings",
  async () => {
    const api = new axiosApi();
    const response = await api.get<PaginatedBuildings>(
      "/building/get-all/?status=approved"
    );
    return response.doc;
  }
);

export const fetchPendingBuildings = createAsyncThunk<Building[]>(
  "building/fetchPendingBuildings",
  async () => {
    console.log("fetchPendingBuildings");
    const api = new axiosApi();
    const response = await api.get<PaginatedBuildings>(
      "/building/get-all/?status=pending"
    );
    return response.doc;
  }
);

export const fetchRejectedBuildings = createAsyncThunk<Building[]>(
  "building/fetchRejectedBuildings",
  async () => {
    const api = new axiosApi();
    const response = await api.get<PaginatedBuildings>(
      "/building/get-all/?status=rejected"
    );
    return response.doc;
  }
);

// State type
interface BuildingState {
  buildingsList: Building[];
  buildingsLoading: boolean;
  error: string | null;
}

const initialState: BuildingState = {
  buildingsList: [],
  buildingsLoading: false,
  error: null,
};

// Slice
const buildingSlice = createSlice({
  name: "building",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Approved
    builder
      .addCase(fetchApprovedBuildings.pending, (state) => {
        state.buildingsLoading = true;
      })
      .addCase(fetchApprovedBuildings.fulfilled, (state, action) => {
        state.buildingsLoading = false;
        state.buildingsList = action.payload;
      })
      .addCase(fetchApprovedBuildings.rejected, (state, action) => {
        state.buildingsLoading = false;
        state.error = action.error.message ?? null;
      });

    // Pending
    builder
      .addCase(fetchPendingBuildings.pending, (state) => {
        state.buildingsLoading = true;
      })
      .addCase(fetchPendingBuildings.fulfilled, (state, action) => {
        state.buildingsLoading = false;
        state.buildingsList = action.payload;
      })
      .addCase(fetchPendingBuildings.rejected, (state, action) => {
        state.buildingsLoading = false;
        state.error = action.error.message ?? null;
      });

    // Rejected
    builder
      .addCase(fetchRejectedBuildings.pending, (state) => {
        state.buildingsLoading = true;
      })
      .addCase(fetchRejectedBuildings.fulfilled, (state, action) => {
        state.buildingsLoading = false;
        state.buildingsList = action.payload;
      })
      .addCase(fetchRejectedBuildings.rejected, (state, action) => {
        state.buildingsLoading = false;
        state.error = action.error.message ?? null;
      });
  },
});

export default buildingSlice.reducer;

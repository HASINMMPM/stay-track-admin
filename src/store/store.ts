import { configureStore } from "@reduxjs/toolkit";
import buildingReducer from "../features/buildingSlice";
import ownersReducer from "../features/ownerSlice";
import residentsReducer from "../features/residentSlice";
import userReducer from "../features/userSlice";

const store = configureStore({
  reducer: {
    owners: ownersReducer,
    building: buildingReducer,
    residents: residentsReducer,
    user: userReducer,
  },
});

// ✅ Add these two exports
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;

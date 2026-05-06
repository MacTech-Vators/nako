import { createSlice } from '@reduxjs/toolkit';

const rideSlice = createSlice({
  name: 'ride',
  initialState: {
    upcomingRides: [],
    currentRide: null,
    rideHistory: [],
    loading: false,
    error: null,
  },
  reducers: {
    getRidesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    getRidesSuccess: (state, action) => {
      state.loading = false;
      state.upcomingRides = action.payload;
    },
    getRidesFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setCurrentRide: (state, action) => {
      state.currentRide = action.payload;
    },
    addToHistory: (state, action) => {
      state.rideHistory.push(action.payload);
    },
  },
});

export const { getRidesStart, getRidesSuccess, getRidesFailure, setCurrentRide, addToHistory } = rideSlice.actions;
export default rideSlice.reducer;

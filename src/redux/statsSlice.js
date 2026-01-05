import { createSlice } from "@reduxjs/toolkit";

const statsSlice = createSlice({
  name: "stats",
  initialState: [],
  reducers: {
    addStats: (state, action) => {
      const stats = action.payload;
      state = stats;
    },
  },
});

export const { addStats } = statsSlice.actions;
export default statsSlice.reducer;

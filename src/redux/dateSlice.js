import { createSlice } from "@reduxjs/toolkit";

const dateSlice = createSlice({
  name: "stats",
  initialState: [],
  reducers: {
    changeDate: (state, action) => {
      const date = action.payload;
      state = date;
    },
  },
});

export const { changeDate } = dateSlice.actions;
export default dateSlice.reducer;

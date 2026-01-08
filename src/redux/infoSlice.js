import { createSlice } from "@reduxjs/toolkit";

const infoSlice = createSlice({
  name: "info",
  initialState: [],
  reducers: {
    changeInfo: (state, action) => {
      const info = action.payload;
      console.log("info", info);
      return info;
    },
  },
});

export const { changeInfo } = infoSlice.actions;
export default infoSlice.reducer;

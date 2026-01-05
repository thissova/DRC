import { configureStore } from "@reduxjs/toolkit";
import dateReducer from "./dateSlice";
import statsReducer from "./statsSlice";

export const store = configureStore({
  reducer: {
    stats: statsReducer,
    date: dateReducer,
  },
});

import { configureStore } from "@reduxjs/toolkit";
import cartasReducer from "./cartasSlice";

export const store = configureStore({
  reducer: {
    cartas: cartasReducer,
  },
});

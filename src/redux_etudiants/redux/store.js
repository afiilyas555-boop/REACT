import { configureStore } from "@reduxjs/toolkit";
import etudiantReducer from "./etudiantSlice";

export const store = configureStore({
  reducer: {
    etudiant: etudiantReducer,
  },
});

import { createSlice } from "@reduxjs/toolkit";

const etudiantSlice = createSlice({
  name: "etudiant",
  initialState: {
    listE: [],
  },
  reducers: {
    ajouter: (state, action) => {
      state.listE.push(action.payload);
    },
  },
});

export const { ajouter } = etudiantSlice.actions;
export default etudiantSlice.reducer;

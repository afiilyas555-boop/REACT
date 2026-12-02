
import { configureStore } from "@reduxjs/toolkit";

import ProduitSlice from "./ProduitSlice";

const store = configureStore({
    reducer:  ProduitSlice.reducer
    
});

export default store;

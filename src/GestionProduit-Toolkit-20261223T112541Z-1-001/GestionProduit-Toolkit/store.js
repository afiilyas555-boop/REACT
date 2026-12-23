import { configureStore } from "@reduxjs/toolkit";
import produitSlice from "./ProduitSlice";

const store=configureStore({
    reducer: {
        produits:produitSlice.reducer,
        

    }
});
export default store;
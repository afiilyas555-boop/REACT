import { createSlice } from "@reduxjs/toolkit";
import { produit } from "./data.jsx";

 const ProduitSlice = createSlice({
    name:"produitSlice",
    initialState:{
        list_produit:produit,
        nomrech:''},
        reducers: {
            ajouterProduit:(state,action)=>{state.list_produit.push(action.payload)},
            Rechercher:(state,action)=>{state.nomrech=action.payload}
        }
});
export default ProduitSlice;
export const {ajouterProduit,Rechercher} = ProduitSlice.actions;  
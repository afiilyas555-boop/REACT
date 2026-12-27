import { createSlice } from "@reduxjs/toolkit";
import { produits } from "./data";

const produitSlice=createSlice({
    name:'gestion produit',
    initialState:{
        listProduits:produits,
        nomRecherche:'',
        idM:produits[0].id
    },
    reducers:{
        ajouter:(state,action)=>{
            state.listProduits.push(action.payload);
        },
        supprimer:(state,action)=>{
            state.listProduits=state.listProduits.filter(p=>p.id!=action.payload);
        },
        rechercher:(state,action)=>{
            state.nomRecherche=action.payload;
        },
        selectionner:(state,action)=>{
            state.idM=action.payload;
        },
        modifier:(state,action)=>{
            let pr=state.listProduits.find(p=>p.id==state.idM);
            pr.nom=action.payload.nom;
            pr.prix=action.payload.prix;


    
           
        }

    }
})
export default produitSlice;
export const {ajouter,modifier,supprimer,rechercher,selectionner}=produitSlice.actions;
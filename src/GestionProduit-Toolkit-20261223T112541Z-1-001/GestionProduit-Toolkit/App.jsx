import AjouterProduit from "./AjouterProduit";
import "./App.css";
import ListProduit from "./ListProduit";
import SearchProduct from "./SearchProduct";
import UpdateProduct from "./UpdateProduct";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Link } from "react-router-dom";



export default function App(){

    return <div className="container">
    <div className="top">
    <SearchProduct></SearchProduct>
    <AjouterProduit></AjouterProduit>
      
    </div>

    <div className="bottom">
    
      <ListProduit/>
      <UpdateProduct></UpdateProduct>
    </div>



</div>
}



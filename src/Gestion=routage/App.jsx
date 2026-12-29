import { NavLink, Route, Routes, Navigate } from "react-router-dom";
import "./App.css";
import ListProduit from "./ListProduit";
import SearchProduct from "./SearchProduct";
import AjouterProduit from "./AjouterProduit";
import UpdateProduct from "./UpdateProduct";

export default function App() {
  return (
    <div className="container">
      
     <nav >
      <Link to="/produits">Lister :</Link>
       <Link to="/ajouter">Ajouter :</Link>
        <Link to="/modifier/:id">modifier :</Link>
      </nav>

    <Routes>
        <Route
          path="/produits"  element={ <div className="bottom">
<h1>Gestion de produit</h1>
              <SearchProduct />
             <ListProduit />
            </div>
          }
        />
        <Route path="/ajouter" element={<AjouterProduit />} />
        <Route path="/modifier/:id" element={<UpdateProduct />} />
      </Routes>
    </div>
  );
}




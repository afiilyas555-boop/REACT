

import AjouterProduit from "./AjouterProduit";
import "./App.css";
import ListProduit from "./ListProduit";
import SearchProduct from "./SearchProduct";
import UpdateProduct from "./UpdateProduct";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

export default function App() {
    return (
        <BrowserRouter>
            <div className="container">

           <nav>
                <Link to="/">Liste </Link> | 
                    <Link to="/ajouter">Ajouter</Link> | 
                    <Link to="/modifier">Modifier</Link>
                </nav>

                <Routes>
                    <Route path="/" element={
                        <div>
                            <SearchProduct />
                            <ListProduit />
                        </div>
                    } />

                    <Route path="/ajouter" element={<AjouterProduit />} />

                    <Route path="/modifier" element={<UpdateProduct />} />
                </Routes>

            </div>
        </BrowserRouter>
    );
}
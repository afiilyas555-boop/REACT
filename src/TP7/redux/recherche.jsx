import { useSelector, useDispatch } from "react-redux";

import { setSearchTerm } from "./features/productsSlice";

function App() {

    const dispatch = useDispatch();

    const { produits, searchTerm } = useSelector(
        (state) => state.products
    );

    const produitsFiltres = produits.filter((p) =>
        p.nom.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>

            <h1>Gestion des produits</h1>

            <input
                type="text"
                placeholder="Rechercher un produit..."
                value={searchTerm}
                onChange={(e) =>
                    dispatch(setSearchTerm(e.target.value))
                }
            />

            {produitsFiltres.map((p) => (
                <div key={p.id}>
                    <h3>{p.nom}</h3>
                    <p>{p.prix} DH</p>
                </div>
            ))}

            {produitsFiltres.length === 0 && (
                <p>Aucun produit trouvé</p>
            )}

        </div>
    );
}

export default App;
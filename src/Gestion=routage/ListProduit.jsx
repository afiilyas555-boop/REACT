import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { selectionner, supprimer } from "./ProduitSlice";

export default function ListProduit() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const list = useSelector((s) => s.produits.listProduits);
  const nomR = useSelector((s) => s.produits.nomRecherche);
  const resultat = list.filter((p) =>
    p.nom.toLowerCase().includes(nomR.toLowerCase())
  );

  return (
    <div>
      {resultat.map((x) => (
        <div key={x.id} className="product">
          <h2>{x.nom}</h2>
          <p>Prix : {x.prix} DH</p>
          <button onClick={() => dispatch(supprimer(x.id))}>Supprimer</button>
          <button
            onClick={() => {
              dispatch(selectionner(x.id));
              navigate("/modifier");
            }}
          >
            Modifier
          </button>
        </div>
      ))}
      {resultat.length === 0 && <p>Aucun produit trouvé.</p>}
    </div>
  );
}

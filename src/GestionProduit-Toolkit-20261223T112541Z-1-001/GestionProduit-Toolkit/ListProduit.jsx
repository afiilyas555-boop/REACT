import { useDispatch, useSelector } from "react-redux"
import { selectionner, supprimer } from "./ProduitSlice";

export default function ListProduit(){
    const dispatch=useDispatch();
const list= useSelector(s=>s.produits.listProduits)
const nomR=useSelector(s=>s.produits.nomRecherche)
const Resultat=list.filter(p=>p.nom.includes(nomR));
    return <div>
        {Resultat.map(x=><div key={x.id}>
            <h2>{x.nom}</h2>
            <p>{x.prix}</p>
            <button onClick={()=>dispatch(supprimer(x.id))}>supprimer</button>
             <button onClick={()=>dispatch(selectionner(x.id))}>modifier</button>
            </div>)}
    </div>
}
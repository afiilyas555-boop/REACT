import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { ajouter } from "./ProduitSlice";

export default function AjouterProduit(){
    const dispatch=useDispatch()
    const list= useSelector(s=>s.produits.listProduits)
    const [nom,setNom]=useState('')
    const [prix,setPrix]=useState('')
    const add=(e)=>{
        e.preventDefault();
        let pr={id:Math.max(...list.map(x=>x.id))+1,
            nom,
            prix
        }
        console.log(pr)
        dispatch(ajouter(pr));
        setNom('')
        setPrix('')
    }

    return <form onSubmit={add}>
       Nom <input type="text" value={nom} onChange={(e)=>setNom(e.target.value)}/>
        Prix <input type="text" value={prix} onChange={(e)=>setPrix(e.target.value)}/>
    <input type='submit' value={'AJouter'}/>
    </form>
}
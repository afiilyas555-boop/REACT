import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { modifier } from "./ProduitSlice"

export default function UpdateProduct(){
 const dispatch=useDispatch()
    const list= useSelector(s=>s.produits.listProduits)
    const idM=useSelector(s=>s.produits.idM)
    let pr=list.find(x=>x.id==idM)
    const [nom,setNom]=useState(pr.nom)
    const [prix,setPrix]=useState(pr.prix)
    useEffect(()=>{
    pr=list.find(x=>x.id==idM)
    setNom(pr.nom)
    setPrix(pr.prix)
    },[idM])

    const Edit=(e)=>{
        e.preventDefault();
        dispatch(modifier({nom:nom,prix:prix}))
    }
     return <form onSubmit={Edit} >
        <h2>id produit: {idM}</h2>
       Nom <input type="text" value={nom} onChange={(e)=>setNom(e.target.value)}/>
        Prix <input type="text" value={prix} onChange={(e)=>setPrix(e.target.value)}/>
    <input type='submit' value={'Modifier'}/>
    </form>
}
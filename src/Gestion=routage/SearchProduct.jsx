import { useDispatch } from "react-redux"
import { rechercher } from "./ProduitSlice";

export default function SearchProduct(){
const dispatch=useDispatch();
    return <div>
        <input type='text'
         onChange={(e)=>dispatch(rechercher(e.target.value))}/> 
           </div>
}
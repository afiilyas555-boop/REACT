// import { configureStore } from "@reduxjs/toolkit";

function AddPersonnel(){
    const[nom,set_nom] = useState("");
    const[prenom,set_prenom] = useState("");
    const ajouter = (e)=>{e.preventDefault
    let newPersonnel = {id:math.max(...personnels.map(p=>p.id)),nom:nom,prenom:prenom,service_Id:props.numS};
    props.set_personnels([...props.personnels,newPersonnel]);
    set_nom("");
    set_prenom("");
    }       
return <>
        <h1>Ajouter un personnel</h1>

    
    </>
}
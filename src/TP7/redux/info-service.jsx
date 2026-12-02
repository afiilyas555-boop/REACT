import {configureStore} from "@reduxjs/toolkit" ;
import { useSelector,useDispatch } from "react-redux";

function AddPersonnel(){
    const list = useSelector(state => state.list);
    const numS = useSelector(state => state.numS);

    const dispatrsh = useDispatch();

    const ajouter = (e)=>{e.preventDefault()};
    let pr ={id:Math.max(...dispatrsh(list.map(p=>p.id))),nom:nom,prenom:prenom,service_Id:numS};

    dispatch(ajouterPersonnel(pr));
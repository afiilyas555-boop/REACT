// ---------

import { useState } from "react";
// import {services,personnels} from "/data.jsx" ;

import {services,personnels} from "./data.jsx" ;
export function InfoService(props){

    const variable = services.find(x=>x.numero == prop.ser) ;
    const[ser,set_ser] = useState("");

    return (
    <div>
        service : <select onChange={(e)=>set_ser(e.target.value)}>
            {services.map(x=>{<option value={x.numero}>{x.titre}</option>})}
         </select>
      <div>
        
         numero : {variable.numero} ;
            titre : {variable.titre} ;
            description : {variable.description} ;
            numberPersonnaels : {personnels.filter(y=>y.service_Id == variable.numero ).length} ;
      
      </div>
      
    </div>
)
}









import {modules} from "./data";

export function Header(titre,description){
   return (
    <div>
        
            {modules.map((x)=>{return (
                <div key={x.id}>
                    <h1>{x.titre}</h1>
                    <h3>{x.description}</h3>
                </div>
            );
        })}
    </div>

   );}
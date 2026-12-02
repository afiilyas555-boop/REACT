
import { services } from "./data";
import { InfoService } from "./infoservice";

export function App(){
    const[ser,set_ser] = useState(services[0].numero) ;
    const variable = services.find(x=>x.numero == ser) ;


    return  <>
    
        <InfoService ser={ser}/>  
          </>
    
}
// My React practice
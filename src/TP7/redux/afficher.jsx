import { useSelector } from "react-redux";




 function Afficher(){
    const list = useSelector(state => state.list_produit);
    return (
        <div>
            <h1>Liste des produits</h1> 
{list.map((p)=>(<div>{p.nom} {p.prix} {p.categorie}</div>))};
</div>
    )}

export default Afficher;


































































// import { useSelector } from "react-redux";

// function Afficher() {

//     const list = useSelector(state => state.produit.list_produit);

//     return (
//         <div>
//             <h1>Liste des produits</h1>

//             {list.map((p) => (
//                 <div >
//                     <p>Nom : {p.nom}</p>
//                     <p>Prix : {p.prix}</p>
//                     <p>Catégorie : {p.categorie}</p>
//                     <hr />
//                 </div>
//             ))}

//         </div>
//     );
// }

// export default Afficher;

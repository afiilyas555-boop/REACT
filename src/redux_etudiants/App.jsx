import { useSelector } from "react-redux";
import { AddForm } from "./AddForm";

export default function App() {
  const listE = useSelector((state) => state.etudiant.listE);

  return (
    <main>
      <h1>Gestion des étudiants</h1>
      <AddForm />

      <h2>Liste des étudiants</h2>
      {listE.length === 0 ? (
        <p>Aucun étudiant pour le moment.</p>
      ) : (
        <ul>
          {listE.map((etudiant) => (
            <li key={etudiant.id}>
              {etudiant.nom} {etudiant.prenom}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

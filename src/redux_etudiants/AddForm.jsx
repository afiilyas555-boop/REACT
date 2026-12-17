import { useState } from "react";
import { useDispatch } from "react-redux";
import { ajouter } from "./redux/etudiantSlice";

export function AddForm() {
  const [nomA, setNomA] = useState("");
  const [prenomA, setPrenomA] = useState("");
  const dispatch = useDispatch();

  function handleSubmit(e) {
    e.preventDefault();

    if (!nomA.trim() || !prenomA.trim()) {
      return;
    }

    dispatch(
      ajouter({
        id: Date.now(),
        nom: nomA.trim(),
        prenom: prenomA.trim(),
      })
    );

    setNomA("");
    setPrenomA("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Nom :
        <input
          type="text"
          value={nomA}
          onChange={(e) => setNomA(e.target.value)}
        />
      </label>
      <br />

      <label>
        Prénom :
        <input
          type="text"
          value={prenomA}
          onChange={(e) => setPrenomA(e.target.value)}
        />
      </label>
      <br />

      <button type="submit">Ajouter</button>
    </form>
  );
}

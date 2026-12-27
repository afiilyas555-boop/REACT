Projet exemple React + Redux Toolkit : gestion simple des étudiants.

Installation des dépendances (dans ton projet Vite/React) :
npm install @reduxjs/toolkit react-redux

Fichiers :
- redux/store.js : configure le store Redux
- redux/etudiantSlice.js : contient l'état listE et l'action ajouter
- AddForm.jsx : formulaire d'ajout
- App.jsx : affiche la liste avec useSelector
- main.jsx : connecte React au store avec Provider

Copie ces fichiers dans le dossier src de ton projet.
Si ton projet utilise déjà un main.jsx, remplace son contenu ou adapte-le
pour ajouter Provider autour de App.

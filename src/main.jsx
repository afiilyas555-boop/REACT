









// // redux
// import React from "react";
// import ReactDOM from "react-dom/client";
// import { Provider } from "react-redux"

// import store from "./TP7/redux/store";
// import { App } from "./TP7/redux/app";

// ReactDOM.createRoot(document.getElementById("root")).render(
//     <Provider store={store}>
//         <App />
//     </Provider>
// );









// // // main.jsx
// import react from 'react';
// // import { createRoot } from 'react-dom/client'
// // import Header from './tp0/header.jsx'
// // import { Listegroup } from './listegroup.jsx'
// // import { Liste_stagaire } from './tp0/lisate__stagaire.jsx'

// // import './Afi.css'

// // import { Listefiliere} from './tp0/liste_filiere.jsx'

// import {createRoot} from "react-dom/client";

// // import {App}    from "./tp3/App.jsx";
// // import {App}    from "./tp4/app.jsx";

// // import {App}    from "./tp6/App.jsx";

// import {App} from "./TP7/redux/app.jsx";

// createRoot(document.getElementById('root')).render(

// <App/>);




import React from "react";
import { createRoot } from "react-dom/client";
import App from "./my-portfolio/App.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
// import React from 'react'
// import { createRoot } from 'react-dom/client'
// import App from './App.jsx'
// import './index.css'

// createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>,
// )


import React from "react";
import { createRoot } from "react-dom/client";

// ========== APP 1 ==========
// Uncomment App 1 and comment App 2 to publish App 1.
// import App from "./App.jsx";
// import "./portfolio.css";

// ========== APP 2 ==========
// Comment App 1 above and uncomment these lines to publish App 2.
import App from "./App2.jsx";
import "./portfolio2.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


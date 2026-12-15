import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { ContactsProvider } from "./context/ContactsContext";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ContactsProvider>
      <App />
    </ContactsProvider>
  </React.StrictMode>
);
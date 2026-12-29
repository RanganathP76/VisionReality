import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles/site.css";

const root = document.getElementById("root");
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

// Built pages already contain their HTML (for Google); `npm start` does not.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);

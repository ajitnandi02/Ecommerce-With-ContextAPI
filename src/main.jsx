import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { ProductContextProvide } from "./Context/ProductContext/ProductContextProvider.jsx";

createRoot(document.getElementById("root")).render(
  <ProductContextProvide>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ProductContextProvide>,
);

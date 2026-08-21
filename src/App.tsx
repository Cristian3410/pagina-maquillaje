import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar/NavBarPage";
import MainContent from "./components/MainContent";
import Products from "./components/Products/ProductsPage";
import Catalog from "./components/Catalog/CatalogPage";

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<MainContent />} />

        {/* CAMBIA ESTO: de "/product/:id" a "/products/:id" en plural */}
        <Route path="/products/:id" element={<Products />} />

        <Route path="/brand/:brandName" element={<Catalog />} />
        <Route path="/category/:categoryName" element={<Catalog />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar/NavBarPage";
import MainContent from "./components/MainContent";
import Products from "./components/Products/ProductsPage";
import Catalog from "./components/Catalog/CatalogPage";
import CartPage from "./components/CartPage/CartPage"; 
import { useState } from "react";
import { AuthProvider } from "./contexts/AuthContext";
import { CartProvider } from "./contexts/CartContext";

function App() {

  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <NavBar onOpenLogin={() => setIsLoginOpen(true)} />
          <Routes>
            <Route path="/" element={<MainContent 
              isLoginOpen={isLoginOpen}
              onCloseLogin={() => setIsLoginOpen(false)}
            />} />

            <Route path="/products/:id" element={<Products />} />

            <Route path="/catalog" element={<Catalog />} />

            <Route path="/brand/:brandName" element={<Catalog />} />
            <Route path="/category/:categoryName" element={<Catalog />} />
            
            {/* 2. Agregas la ruta del carrito */}
            <Route path="/carrito" element={<CartPage onOpenLogin={() => setIsLoginOpen(true)} />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
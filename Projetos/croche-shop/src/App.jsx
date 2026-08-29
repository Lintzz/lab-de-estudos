import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Carrinho from "./pages/Carrinho";
import Checkout from "./pages/Checkout";
import ProductDetails from "./pages/ProductDetails";
import { Sobre, Politica, Termos } from "./pages/StaticPages";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Toaster position="bottom-center" />

        {/* MUDANÇA AQUI: Wrapper que ocupa a tela toda */}
        <div className="flex flex-col min-h-screen">
          <Navbar />

          {/* O flex-grow faz essa div "empurrar" o footer para baixo se sobrar espaço */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/cadastro" element={<Cadastro />} />
              <Route path="/carrinho" element={<Carrinho />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/produto/:id" element={<ProductDetails />} />
              <Route path="/sobre" element={<Sobre />} />
              <Route path="/politica" element={<Politica />} />
              <Route path="/termos" element={<Termos />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;

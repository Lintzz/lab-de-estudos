import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ShoppingBag, User, LogOut } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext"; // 1. Importamos o AuthContext

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartItems } = useCart();

  // 2. Pegamos o usuário e a função de logout do contexto
  const { user, logout } = useAuth();

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="bg-pink-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="font-bold text-2xl tracking-wider">
            Crochê<span className="text-pink-200">Shop</span>
          </Link>

          {/* MENU DESKTOP */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="hover:text-pink-200 transition">
              Home
            </Link>

            {/* 3. Lógica Condicional: Logado vs Deslogado */}
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium">
                  Olá, <span className="text-pink-200">{user.name}</span>
                </span>
                <button
                  onClick={logout}
                  className="hover:text-pink-200 transition flex items-center gap-1 text-sm"
                  title="Sair da conta"
                >
                  <LogOut size={18} /> Sair
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="hover:text-pink-200 transition flex items-center gap-1"
              >
                <User size={20} /> Entrar
              </Link>
            )}

            {/* Link do Carrinho */}
            <Link
              to="/carrinho"
              className="relative bg-white text-pink-600 px-4 py-2 rounded-full font-bold hover:bg-pink-100 transition flex items-center gap-2"
            >
              <ShoppingBag size={20} /> Carrinho
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-pink-600">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>

          {/* BOTÃO MOBILE */}
          <button
            className="md:hidden focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* MENU MOBILE EXPANDIDO */}
      {isMenuOpen && (
        <div className="md:hidden bg-pink-700 pb-4 px-4">
          <Link
            to="/"
            className="block py-2 hover:text-pink-300"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>

          {/* 4. Lógica Condicional Mobile */}
          {user ? (
            <>
              <div className="block py-2 text-pink-200 font-medium border-b border-pink-600 mb-2">
                Olá, {user.name}
              </div>
              <button
                onClick={() => {
                  logout();
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left py-2 hover:text-pink-300 items-center gap-2"
              >
                <LogOut size={18} /> Sair
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="block py-2 hover:text-pink-300"
              onClick={() => setIsMenuOpen(false)}
            >
              Login
            </Link>
          )}

          <Link
            to="/carrinho"
            className="block py-2 hover:text-pink-300 font-bold justify-between items-center mt-2"
            onClick={() => setIsMenuOpen(false)}
          >
            Ver Carrinho
            {totalItems > 0 && (
              <span className="bg-white text-pink-600 px-2 py-0.5 rounded-full text-xs">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      )}
    </nav>
  );
}

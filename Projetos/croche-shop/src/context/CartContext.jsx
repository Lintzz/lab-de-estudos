import { createContext, useState, useContext } from "react";
import toast from "react-hot-toast";
// 1. Criar o contexto (a "nuvem")
const CartContext = createContext();

// 2. Criar o Provedor (o componente que vai envolver o site todo)
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // Função para adicionar item
  const addToCart = (product) => {
    // Verifica se o item já está no carrinho
    const itemExists = cartItems.find((item) => item.id === product.id);

    if (itemExists) {
      // Se já existe, só aumenta a quantidade (+1)
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      // Se não existe, adiciona ele com quantidade 1
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
    toast.success("Adicionado ao carrinho! 🛒"); // Feedback simples
  };

  // Função para remover item
  const removeFromCart = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  // Função para calcular o total
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  // Função para diminuir a quantidade
  const decreaseQuantity = (id) => {
    const itemExists = cartItems.find((item) => item.id === id);

    // Se a quantidade for 1, removemos o item? Ou não fazemos nada?
    // Vamos fazer remover se chegar a 0:
    if (itemExists.quantity === 1) {
      removeFromCart(id);
    } else {
      setCartItems(
        cartItems.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
      );
    }
  };

  return (
    // Adicione decreaseQuantity no value
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        decreaseQuantity,
        clearCart,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// 3. Um Hook personalizado para facilitar o uso
export function useCart() {
  return useContext(CartContext);
}

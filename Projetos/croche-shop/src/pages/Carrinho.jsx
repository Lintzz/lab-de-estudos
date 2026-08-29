import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Trash2, ArrowRight, ShoppingBag, Minus, Plus } from "lucide-react";

export default function Carrinho() {
  const { cartItems, removeFromCart, addToCart, decreaseQuantity, cartTotal } =
    useCart();

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <ShoppingBag size={64} className="text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold text-gray-600 mb-2">
          Seu carrinho está vazio
        </h2>
        <p className="text-gray-500 mb-6">
          Parece que você ainda não escolheu seu boneco.
        </p>
        <Link
          to="/"
          className="bg-pink-600 text-white px-6 py-3 rounded-full font-bold hover:bg-pink-700 transition"
        >
          Voltar para a Loja
        </Link>
      </div>
    );
  }

  // CASO 2: Tem itens no carrinho
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Seu Carrinho</h1>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Cabeçalho da Lista (Só aparece em telas maiores 'md:grid') */}
        <div className="hidden md:grid grid-cols-6 gap-4 p-4 bg-gray-50 border-b text-gray-500 font-semibold">
          <div className="col-span-3">Produto</div>
          <div className="text-center">Qtd</div>
          <div className="text-right">Preço</div>
          <div className="text-center">Ação</div>
        </div>

        {/* Lista de Produtos */}
        <div className="divide-y divide-gray-100">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="p-4 flex flex-col md:grid md:grid-cols-6 md:gap-4 md:items-center"
            >
              {/* Foto e Nome */}
              <div className="col-span-3 flex items-center mb-4 md:mb-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-md mr-4"
                />
                <div>
                  <h3 className="font-bold text-gray-800">{item.name}</h3>
                  <p className="text-sm text-gray-500 line-clamp-1">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Quantidade */}
              <div className="flex justify-between md:justify-center items-center mb-2 md:mb-0">
                <span className="md:hidden text-gray-500">Qtd:</span>

                <div className="flex items-center bg-gray-100 rounded-full px-2 py-1">
                  {/* Botão Menos */}
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="p-1 text-pink-600 hover:bg-white rounded-full transition"
                  >
                    <Minus size={16} />
                  </button>

                  <span className="font-bold text-gray-700 mx-3 w-4 text-center">
                    {item.quantity}
                  </span>

                  {/* Botão Mais (Reusa a função addToCart que já soma +1) */}
                  <button
                    onClick={() => addToCart(item)}
                    className="p-1 text-pink-600 hover:bg-white rounded-full transition"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* Preço */}
              <div className="flex justify-between md:justify-end items-center mb-2 md:mb-0">
                <span className="md:hidden text-gray-500">Preço:</span>
                <span className="font-bold text-gray-800">
                  R$ {(item.price * item.quantity).toFixed(2).replace(".", ",")}
                </span>
              </div>

              {/* Botão Remover */}
              <div className="flex justify-end md:justify-center">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:bg-red-50 p-2 rounded-full transition"
                  title="Remover item"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Rodapé do Carrinho (Total e Botão Finalizar) */}
        <div className="bg-gray-50 p-6 flex flex-col md:flex-row justify-between items-center border-t">
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <p className="text-gray-500">Total do Pedido</p>
            <p className="text-3xl font-bold text-pink-600">
              R$ {cartTotal.toFixed(2).replace(".", ",")}
            </p>
          </div>

          <Link
            to="/checkout"
            className="w-full md:w-auto bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700 transition flex items-center justify-center gap-2"
          >
            Finalizar Compra <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
}

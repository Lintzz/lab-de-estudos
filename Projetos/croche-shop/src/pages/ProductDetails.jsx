import { useParams, Link } from "react-router-dom";
import { PRODUCTS } from "../data/products";
import { ArrowLeft, ShoppingBag, Truck } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();

  const product = PRODUCTS.find((p) => p.id === parseInt(id));
  const { addToCart } = useCart();

  if (!product) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-2xl font-bold">Produto não encontrado! 😕</h2>
        <Link to="/" className="text-pink-300 hover:underline">
          Voltar para a loja
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link
        to="/"
        className="flex items-center text-gray-600 mb-6 hover:text-pink-300 transition"
      >
        <ArrowLeft size={20} className="mr-2" /> Voltar
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="rounded-xl overflow-hidden shadow-lg bg-white">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-cover md:h-[500px]"
          />
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            {product.name}
          </h1>

          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            {product.description}
            <br />
            <br />
            Este boneco é feito artesanalmente com linha 100% algodão,
            enchimento antialérgico e olhos com trava de segurança. Perfeito
            para presentear!
          </p>

          <div className="flex items-center mb-6">
            <span className="text-3xl font-bold text-pink-600 mr-4">
              R$ {product.price.toFixed(2).replace(".", ",")}
            </span>
            <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
              Em até 3x sem juros
            </span>
          </div>

          <button
            onClick={() => addToCart(product)}
            className="bg-pink-600 text-white py-3 px-6 rounded-full font-bold text-lg 
             hover:bg-pink-500 hover:shadow-xl hover:-translate-y-1 
             active:translate-y-0 active:scale-95
             transition-all duration-300 ease-in-out
             flex items-center gap-2 w-fit mt-4"
          >
            <ShoppingBag size={20} />
            Adicionar ao Carrinho
          </button>

          <div className="mt-6 flex items-center text-gray-500 text-sm">
            <Truck size={18} className="mr-2" />
            Enviamos para todo o Brasil
          </div>
        </div>
      </div>
    </div>
  );
}

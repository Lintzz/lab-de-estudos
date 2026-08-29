import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

export default function ProductCard({ product }) {
  return (
    // MUDANÇA 1: O container principal vira um Link
    <Link
      to={`/produto/${product.id}`}
      className="block bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 group"
    >
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
      />

      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 group-hover:text-pink-600 transition-colors">
          {product.name}
        </h3>

        <p className="text-gray-500 text-sm mt-1 truncate">
          {product.description}
        </p>

        <div className="mt-4 flex justify-between items-center">
          <span className="text-pink-600 font-bold text-xl">
            R$ {product.price.toFixed(2).replace(".", ",")}
          </span>

          {/* MUDANÇA 2: O botão vira apenas um enfeite visual (div), já que o card todo é clicável */}
          <div className="bg-pink-100 text-pink-600 p-2 rounded-full group-hover:bg-pink-600 group-hover:text-white transition">
            <ShoppingBag size={20} />
          </div>
        </div>
      </div>
    </Link>
  );
}

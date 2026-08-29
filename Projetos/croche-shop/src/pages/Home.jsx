import { PRODUCTS } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Home() {
  return (
    <div className="bg-gray-50 min-h-screen pb-10">
      <div className="bg-pink-100 py-12 text-center px-4">
        <h1 className="text-4xl font-bold text-pink-700 mb-2">
          Bem-vindo ao CrochêShop
        </h1>
        <p className="text-gray-600">Bonecos feitos à mão com muito carinho.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 pl-2 border-l-4 border-pink-600">
          Nossos Produtos
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

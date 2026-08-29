import { Facebook, Instagram, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-pink-900 text-pink-100 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        {/* Sobre */}
        <div>
          <h3 className="text-xl font-bold text-white mb-4">CrochêShop</h3>
          <p className="text-sm">
            Trazendo carinho e arte para sua casa através de bonecos feitos à
            mão com muito amor.
          </p>
        </div>

        {/* Links Rápidos */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4">Links Úteis</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/sobre" className="hover:text-white transition-colors">
                Sobre Nós
              </Link>
            </li>
            <li>
              <Link
                to="/politica"
                className="hover:text-white transition-colors"
              >
                Política de Entrega
              </Link>
            </li>
            <li>
              <Link to="/termos" className="hover:text-white transition-colors">
                Termos de Uso
              </Link>
            </li>
          </ul>
        </div>

        {/* Redes Sociais */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4">Siga-nos</h3>
          <div className="flex justify-center md:justify-start space-x-4">
            <a href="#" className="hover:text-white">
              <Instagram />
            </a>
            <a href="#" className="hover:text-white">
              <Facebook />
            </a>
            <a href="#" className="hover:text-white">
              <Twitter />
            </a>
          </div>
        </div>
      </div>

      <div className="text-center text-xs mt-8 pt-8 border-t border-pink-800">
        © 2025 CrochêShop. Todos os direitos reservados.
      </div>
    </footer>
  );
}

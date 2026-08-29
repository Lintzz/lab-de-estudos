import { Link } from "react-router-dom";
import { EstudoDiarioPalavras } from "../components/EstudoDiarioPalavras";

export function EstudoDiarioPalavrasPage() {
  return (
    <div className="w-full max-w-md">
      <Link
        to="/diarias"
        className="mb-4 inline-block text-zinc-400 hover:text-emerald-500"
      >
        &larr; Voltar para Desafios Diários
      </Link>
      <EstudoDiarioPalavras />
    </div>
  );
}

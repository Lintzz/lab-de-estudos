// src/pages/Cadastro.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Cadastro() {
  const navigate = useNavigate();

  // Estado único para todos os campos
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Atualiza o estado conforme digita
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validação simples de senha
    if (formData.password !== formData.confirmPassword) {
      return toast.error("As senhas não coincidem!");
    }

    if (formData.password.length < 6) {
      return toast.error("A senha deve ter pelo menos 6 caracteres.");
    }

    const loadingToast = toast.loading("Criando sua conta...");

    try {
      // ATENÇÃO: URL do Back-end para registro
      const response = await fetch("http://localhost:3000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Erro ao cadastrar.");
      }

      toast.success("Conta criada com sucesso! Faça login.", {
        id: loadingToast,
      });
      navigate("/login");
    } catch (error) {
      toast.error(error.message, { id: loadingToast });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-bold text-center text-pink-600 mb-6">
          Crie sua Conta
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-bold mb-1">
              Nome Completo
            </label>
            <input
              name="name"
              type="text"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-pink-500 outline-none"
              placeholder="Ex: Maria Silva"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-1">Email</label>
            <input
              name="email"
              type="email"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-pink-500 outline-none"
              placeholder="seu@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-1">Senha</label>
            <input
              name="password"
              type="password"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-pink-500 outline-none"
              placeholder="******"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-1">
              Confirmar Senha
            </label>
            <input
              name="confirmPassword"
              type="password"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-pink-500 outline-none"
              placeholder="******"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-pink-600 text-white font-bold py-3 rounded-lg hover:bg-pink-700 transition mt-4"
          >
            Cadastrar
          </button>
        </form>

        <p className="mt-6 text-center text-gray-600">
          Já tem conta?{" "}
          <Link to="/login" className="text-pink-600 font-bold hover:underline">
            Faça Login
          </Link>
        </p>
      </div>
    </div>
  );
}

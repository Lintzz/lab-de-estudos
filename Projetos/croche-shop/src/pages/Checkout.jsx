// src/pages/Checkout.jsx
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // Importe o AuthContext
import toast from "react-hot-toast";
import { CreditCard, QrCode, Search, MapPin } from "lucide-react";

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth(); // Pega o usuário logado (opcional, para enviar ID)
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    cep: "",
    street: "",
    number: "",
    neighborhood: "",
    city: "",
    state: "",
    paymentMethod: "pix",
    cardNumber: "",
    cardName: "",
    cardExpiry: "",
    cardCvv: "",
  });

  const handleCepBlur = async (e) => {
    const cep = e.target.value.replace(/\D/g, "");
    if (cep.length !== 8) return;
    const loadingToast = toast.loading("Buscando endereço...");
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await response.json();
      if (data.erro) {
        toast.error("CEP não encontrado!", { id: loadingToast });
        return;
      }
      setFormData((prev) => ({
        ...prev,
        street: data.logradouro,
        neighborhood: data.bairro,
        city: data.localidade,
        state: data.uf,
      }));
      toast.success("Endereço encontrado!", { id: loadingToast });
      document.getElementById("numberInput").focus();
    } catch (error) {
      toast.error("Erro ao buscar CEP", { id: loadingToast });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // --- AQUI ESTÁ A MUDANÇA PRINCIPAL ---
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      return toast.error("Seu carrinho está vazio!");
    }

    // Validação simples do cartão
    if (formData.paymentMethod === "card") {
      if (formData.cardNumber.length < 13 || formData.cardCvv.length < 3) {
        toast.error("Verifique os dados do cartão!");
        return;
      }
    }

    const loadingToast = toast.loading("Processando pedido...");

    try {
      // Monta o objeto do pedido conforme o "Contrato" com o Back-end
      const orderData = {
        customer: {
          name: formData.name,
          email: user?.email || "visitante@loja.com", // Usa e-mail do usuário logado ou genérico
          id: user?.id, // Se tiver ID do usuário, envia também
        },
        address: {
          cep: formData.cep,
          street: formData.street,
          number: formData.number,
          neighborhood: formData.neighborhood,
          city: formData.city,
          state: formData.state,
        },
        payment: {
          method: formData.paymentMethod,
          // Só envia dados do cartão se for cartão
          cardDetails:
            formData.paymentMethod === "card"
              ? {
                  number: formData.cardNumber, // Nota: Back-end real nunca deve salvar o número completo
                  holder: formData.cardName,
                }
              : null,
        },
        items: cartItems.map((item) => ({
          id: item.id,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
        })),
        total: cartTotal,
      };

      // Envia para o Back-end (ajuste a URL conforme necessário)
      const response = await fetch("http://localhost:3000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Se precisar de token: "Authorization": `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(orderData),
      });

      if (!response.ok) {
        throw new Error("Erro ao processar pedido no servidor.");
      }

      const data = await response.json();

      toast.success(
        `Pedido #${data.orderId || "Confirmado"} realizado com sucesso!`,
        { id: loadingToast }
      );
      clearCart();
      navigate("/"); // Ou navegar para uma página de "Sucesso"
    } catch (error) {
      console.error(error);
      toast.error("Erro ao finalizar compra. Tente novamente.", {
        id: loadingToast,
      });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 flex items-center gap-2">
        <MapPin className="text-pink-600" /> Finalizar Compra
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* ESQUERDA: Formulário */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* ... (Mantenha o restante do JSX do formulário igual ao que você já fez) ... */}
          {/* Vou repetir apenas o início para contexto, mas mantenha seus inputs como estão */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold mb-4 text-gray-800">
              📍 Onde vamos entregar?
            </h2>
            {/* ... Inputs de endereço ... */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-600">
                    CEP
                  </label>
                  <div className="relative">
                    <input
                      name="cep"
                      type="text"
                      maxLength="9"
                      className="w-full border p-2 pl-8 rounded focus:ring-2 focus:ring-pink-500 outline-none"
                      placeholder="00000-000"
                      value={formData.cep}
                      onChange={handleChange}
                      onBlur={handleCepBlur}
                      required
                    />
                    <Search
                      size={16}
                      className="absolute left-2 top-3 text-gray-400"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-600">
                    Estado (UF)
                  </label>
                  <input
                    name="state"
                    readOnly
                    className="w-full bg-gray-100 border p-2 rounded text-gray-500"
                    value={formData.state}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <label className="text-sm font-semibold text-gray-600">
                    Cidade
                  </label>
                  <input
                    name="city"
                    readOnly
                    className="w-full bg-gray-100 border p-2 rounded text-gray-500"
                    value={formData.city}
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-600">
                    Bairro
                  </label>
                  <input
                    name="neighborhood"
                    readOnly
                    className="w-full bg-gray-100 border p-2 rounded text-gray-500"
                    value={formData.neighborhood}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-600">
                  Rua / Logradouro
                </label>
                <input
                  name="street"
                  readOnly
                  className="w-full bg-gray-100 border p-2 rounded text-gray-500"
                  value={formData.street}
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-600">
                    Número
                  </label>
                  <input
                    id="numberInput"
                    name="number"
                    type="text"
                    className="w-full border p-2 rounded focus:ring-2 focus:ring-pink-500 outline-none"
                    required
                    value={formData.number}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-semibold text-gray-600">
                    Nome do Destinatário
                  </label>
                  <input
                    name="name"
                    type="text"
                    className="w-full border p-2 rounded focus:ring-2 focus:ring-pink-500 outline-none"
                    placeholder="Quem vai receber?"
                    required
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Seção 2: Pagamento */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold mb-4 text-gray-800">
              💳 Como você prefere pagar?
            </h2>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <label
                className={`border p-4 rounded-lg cursor-pointer flex flex-col items-center gap-2 transition ${
                  formData.paymentMethod === "pix"
                    ? "border-pink-600 bg-pink-50 text-pink-700"
                    : "hover:bg-gray-50"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="pix"
                  className="hidden"
                  checked={formData.paymentMethod === "pix"}
                  onChange={handleChange}
                />
                <QrCode size={32} />
                <span className="font-bold">PIX</span>
              </label>

              <label
                className={`border p-4 rounded-lg cursor-pointer flex flex-col items-center gap-2 transition ${
                  formData.paymentMethod === "card"
                    ? "border-pink-600 bg-pink-50 text-pink-700"
                    : "hover:bg-gray-50"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  className="hidden"
                  checked={formData.paymentMethod === "card"}
                  onChange={handleChange}
                />
                <CreditCard size={32} />
                <span className="font-bold">Cartão</span>
              </label>
            </div>

            {/* CONDICIONAL: Só mostra campos do cartão se Cartão estiver selecionado */}
            {formData.paymentMethod === "card" && (
              <div className="bg-gray-50 p-4 rounded-lg space-y-3 animate-fade-in">
                <input
                  name="cardNumber"
                  placeholder="Número do Cartão"
                  className="w-full border p-2 rounded bg-white outline-none focus:border-pink-500"
                  maxLength="16"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  required
                />
                <input
                  name="cardName"
                  placeholder="Nome impresso no cartão"
                  className="w-full border p-2 rounded bg-white outline-none focus:border-pink-500"
                  value={formData.cardName}
                  onChange={handleChange}
                  required
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    name="cardExpiry"
                    placeholder="MM/AA"
                    className="w-full border p-2 rounded bg-white outline-none focus:border-pink-500"
                    maxLength="5"
                    value={formData.cardExpiry}
                    onChange={handleChange}
                    required
                  />
                  <input
                    name="cardCvv"
                    placeholder="CVV"
                    className="w-full border p-2 rounded bg-white outline-none focus:border-pink-500"
                    maxLength="3"
                    value={formData.cardCvv}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            )}

            {formData.paymentMethod === "pix" && (
              <div className="bg-green-50 text-green-800 p-4 rounded text-sm text-center">
                Você receberá um QR Code na próxima tela. Aprovação imediata! ⚡
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-pink-600 text-white py-4 rounded-xl font-bold text-xl hover:bg-pink-700 transition shadow-lg transform hover:-translate-y-1"
          >
            Confirmar Pedido - R$ {cartTotal.toFixed(2).replace(".", ",")}
          </button>
        </form>

        {/* DIREITA: Resumo (Sticky) */}
        <div className="h-fit lg:sticky lg:top-24">
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
            <h3 className="text-lg font-bold mb-4 text-gray-700">
              Resumo do Pedido
            </h3>
            <div className="space-y-3 mb-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-3 text-sm">
                  <div className="relative">
                    <img
                      src={item.image}
                      className="w-12 h-12 rounded object-cover"
                    />
                    <span className="absolute -top-1 -right-1 bg-gray-700 text-white w-4 h-4 text-xs rounded-full flex items-center justify-center">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-700">{item.name}</p>
                    <p className="text-gray-500 text-xs">
                      Unit: R$ {item.price.toFixed(2)}
                    </p>
                  </div>
                  <span className="font-bold text-gray-700">
                    R$ {(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>R$ {cartTotal.toFixed(2).replace(".", ",")}</span>
              </div>
              <div className="flex justify-between text-green-600 font-medium">
                <span>Frete</span>
                <span>Grátis</span>
              </div>
              <div className="flex justify-between text-2xl font-bold text-gray-800 mt-4 pt-4 border-t border-dashed border-gray-300">
                <span>Total</span>
                <span>R$ {cartTotal.toFixed(2).replace(".", ",")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

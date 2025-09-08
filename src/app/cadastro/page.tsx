"use client";
import { useState } from "react";

export default function RegisterPage() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!nome || !email || !senha) {
      setMensagem("⚠️ Preencha todos os campos!");
      return;
    }

    // Simulação de cadastro
    setMensagem(`✅ Usuário ${nome} cadastrado com sucesso!`);
    setNome("");
    setEmail("");
    setSenha("");
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-8 w-80"
      >
        <h1 className="text-xl font-bold mb-4 text-center">Cadastro</h1>

        <label className="block mb-2 text-sm">Nome</label>
        <input
          type="text"
          className="w-full p-2 border rounded mb-4"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <label className="block mb-2 text-sm">Email</label>
        <input
          type="email"
          className="w-full p-2 border rounded mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label className="block mb-2 text-sm">Senha</label>
        <input
          type="password"
          className="w-full p-2 border rounded mb-4"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600 transition"
        >
          Cadastrar
        </button>

        {mensagem && (
          <p className="mt-4 text-center text-sm">{mensagem}</p>
        )}
      </form>
    </div>
  );
}

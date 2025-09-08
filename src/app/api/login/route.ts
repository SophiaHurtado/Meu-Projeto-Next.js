import { NextResponse } from "next/server";
import { usuarios } from "../db";

export async function POST(request: Request) {
  try {
    const { email, senha } = await request.json();

    if (!email || !senha) {
      return NextResponse.json(
        { sucesso: false, mensagem: "Informe email e senha." },
        { status: 400 }
      );
    }

    const usuario = usuarios.find(
      (u) => u.email === email && u.senha === senha
    );

    if (!usuario) {
      return NextResponse.json(
        { sucesso: false, mensagem: "Usuário ou senha inválidos." },
        { status: 401 }
      );
    }

    return NextResponse.json({
      sucesso: true,
      mensagem: `Bem-vindo, ${usuario.nome}!`,
    });
  } catch (e) {
    return NextResponse.json(
      { sucesso: false, mensagem: "Erro ao processar login." },
      { status: 500 }
    );
  }
}

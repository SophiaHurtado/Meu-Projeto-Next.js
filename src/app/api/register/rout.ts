import { NextResponse } from "next/server";
import { usuarios } from "../db";

export async function POST(request: Request) {
  try {
    const { nome, email, senha } = await request.json();

    if (!nome || !email || !senha) {
      return NextResponse.json(
        { sucesso: false, mensagem: "Preencha nome, email e senha." },
        { status: 400 }
      );
    }

    const existe = usuarios.find((u) => u.email === email);
    if (existe) {
      return NextResponse.json(
        { sucesso: false, mensagem: "E-mail já cadastrado!" },
        { status: 400 }
      );
    }

    usuarios.push({ nome, email, senha });
    return NextResponse.json({
      sucesso: true,
      mensagem: "Usuário cadastrado com sucesso!",
    });
  } catch (e) {
    return NextResponse.json(
      { sucesso: false, mensagem: "Erro ao processar cadastro." },
      { status: 500 }
    );
  }
}

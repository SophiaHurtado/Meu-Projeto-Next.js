// Banco de dados fake (em memória) — zera quando o servidor reinicia
export type Usuario = {
  nome: string;
  email: string;
  senha: string; // em projeto real: usar hash!
};

export const usuarios: Usuario[] = [];

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Soma — Estudo de caso | Nicolas Querci",
  description: "Case de UX/UI e Product Design da Soma: pesquisa com casais, decisões de produto e interfaces para finanças compartilhadas.",
};

export default function SomaLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}

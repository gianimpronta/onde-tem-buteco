"use client";

import { useEffect } from "react";
import { registrarEvento } from "@/lib/rastreio";

type Props = {
  q?: string;
  cidade?: string;
  bairro?: string;
  n: number;
};

/** Registra a busca/filtro da lista com o número de resultados. */
export function RastreioBusca({ q, cidade, bairro, n }: Readonly<Props>) {
  useEffect(() => {
    if (!q && !cidade && !bairro) return;
    registrarEvento("busca", { q, cidade, bairro, n });
  }, [q, cidade, bairro, n]);

  return null;
}

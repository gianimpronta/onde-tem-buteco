"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { origemExterna, registrarEvento } from "@/lib/rastreio";

/**
 * Conta aberturas e troca de página (inclusive navegação no cliente, que não
 * passa pelo access log como página inteira). A primeira página da visita
 * vira `abriu`, com o domínio de origem e o utm_source, se houver.
 */
export function RastreioPaginas() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const primeira = useRef(true);

  useEffect(() => {
    if (!pathname) return;
    if (primeira.current) {
      primeira.current = false;
      registrarEvento("abriu", {
        p: pathname,
        de: origemExterna(document.referrer, window.location.hostname),
        utm: searchParams.get("utm_source"),
      });
      return;
    }
    registrarEvento("pagina", { p: pathname });
    // Só o caminho conta como "página nova"; filtros viram o evento `busca`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
}

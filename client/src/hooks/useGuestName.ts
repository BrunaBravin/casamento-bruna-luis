/**
 * useGuestName — Extrai o nome do convidado da URL
 * O QR code redirecionará para: /?nome=NomeDoConvidado
 */
import { useMemo } from "react";

export function useGuestName(): string {
  return useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const nome = params.get("nome") || params.get("name") || "Nobre Convidado";
    return decodeURIComponent(nome);
  }, []);
}
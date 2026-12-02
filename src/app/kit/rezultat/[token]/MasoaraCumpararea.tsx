"use client";

import { useEffect } from "react";
import { masoaraCumparareaGhidului } from "@/lib/masurare";

/* Ghidul plătit se încheie aici, după Stripe. */
export function MasoaraCumpararea({ id, valoare }: { id: string; valoare: number }) {
  useEffect(() => {
    masoaraCumparareaGhidului(id, valoare);
  }, [id, valoare]);
  return null;
}

"use client";

import { useEffect } from "react";
import { getUtmParams } from "@/lib/utm";

/** Guarda as UTMs na página em que o visitante chega, tenha ela formulário ou não. */
export default function UtmCapture() {
  useEffect(() => { getUtmParams(); }, []);
  return null;
}

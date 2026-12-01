"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { hasAnswered } from "@/lib/cookieConsent";

// Botão de WhatsApp da Fluo. O código do botão sai da automação F1, no gatilho "Botão WhatsApp".
const BUTTON_TOKEN = "S8ly_r3TpNZu4Gp-8PHmXgXyTjTsz2zq";
const BUTTON_SRC =
  process.env.NEXT_PUBLIC_FLUO_WB_URL || `https://api.fluocrm.com.br/api/wb/${BUTTON_TOKEN}.js`;

const SCRIPT_ID = "fluo-whatsapp-script";
const HOST_ID = "fluo-whatsapp";
const HIDDEN_ROUTES = ["/indicacao-tecnicos"]; // formulário interno dos técnicos
const COOKIE_STYLE_ID = "fluo-whatsapp-cookie";

// O botão se anexa ao <body> sem id. Damos um, para esconder e reposicionar.
function findHost(): HTMLElement | null {
  const known = document.getElementById(HOST_ID);
  if (known) return known;
  for (const el of Array.from(document.body.children) as HTMLElement[]) {
    if (el.shadowRoot?.querySelector(".wb-btn")) {
      el.id = HOST_ID;
      return el;
    }
  }
  return null;
}

// Altura do aviso de cookies, ou 0 se ele não está na tela.
function cookieBannerHeight(): number {
  if (hasAnswered()) return 0;
  const bar = document.querySelector<HTMLElement>(".tni-cookie-bar");
  return bar ? Math.ceil(bar.getBoundingClientRect().height) : 0;
}

function sync(hidden: boolean) {
  const host = findHost();
  if (!host?.shadowRoot) return;
  host.style.display = hidden ? "none" : "";

  // Enquanto o aviso de cookies está na tela, o botão sobe para não ficar atrás dele.
  const height = cookieBannerHeight();
  let style = host.shadowRoot.getElementById(COOKIE_STYLE_ID);
  if (!height) {
    style?.remove();
    return;
  }
  if (!style) {
    style = document.createElement("style");
    style.id = COOKIE_STYLE_ID;
    host.shadowRoot.appendChild(style);
  }
  const css = `.wb-btn{bottom:${height + 16}px!important}.wb-panel{bottom:${height + 88}px!important;max-height:calc(100vh - ${height + 108}px)!important}`;
  if (style.textContent !== css) style.textContent = css;
}

export default function WhatsAppScript() {
  const pathname = usePathname();
  const hidden = HIDDEN_ROUTES.some((r) => pathname?.startsWith(r));

  useEffect(() => {
    if (BUTTON_SRC.includes("COLE_AQUI")) return;
    if (!hidden && !document.getElementById(SCRIPT_ID)) {
      const script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src = BUTTON_SRC;
      script.async = true;
      document.body.appendChild(script);
    }
    sync(hidden);
    // O script carrega depois, e o aviso de cookies pode ser respondido a qualquer momento.
    const timer = window.setInterval(() => sync(hidden), 500);
    return () => window.clearInterval(timer);
  }, [hidden]);

  return null;
}

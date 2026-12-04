"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";

// GA4 da Meu Flat na Praia (propriedade "Site Locação"). Só carrega depois do
// aceite do visitante (LGPD) e nunca na área /admin.
const GA_ID = "G-GEDF4YT5NS";
const KEY = "mfnp-consent";
const EVENT = "mfnp-consent-change";

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

// Se o navegador bloquear o armazenamento, a escolha vale só para esta visita.
let memory: string | null = null;

function read() {
  try {
    return localStorage.getItem(KEY) ?? memory ?? "";
  } catch {
    return memory ?? "";
  }
}

function save(value: "sim" | "nao") {
  memory = value;
  try {
    localStorage.setItem(KEY, value);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

function track(name: string) {
  const w = window as Window & { gtag?: (...args: unknown[]) => void };
  w.gtag?.("event", name, { page_path: window.location.pathname });
}

export default function Analytics() {
  const pathname = usePathname();
  // No servidor não há escolha registrada: "?" evita mostrar o aviso no HTML.
  const consent = useSyncExternalStore(subscribe, read, () => "?");
  const admin = pathname.startsWith("/admin");

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.("a[href]");
      if (link && /wa\.me|whatsapp\.com/.test(link.getAttribute("href") ?? "")) track("clique_whatsapp");
    };
    const onSubmit = (e: Event) => {
      const form = e.target as HTMLFormElement;
      track(form.getAttribute("method") === "get" ? "busca_datas" : "envio_formulario");
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", onSubmit, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("submit", onSubmit, true);
    };
  }, []);

  if (admin) return null;

  if (consent === "sim") {
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
        </Script>
      </>
    );
  }

  if (consent !== "") return null;

  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto flex max-w-xl flex-wrap items-center gap-3 rounded-[14px] border border-border bg-white p-4 text-[14px] text-ink shadow-[0_8px_30px_rgba(0,0,0,0.18)]"
    >
      <p className="min-w-[220px] flex-1">Usamos cookies do Google Analytics para saber como o site é usado.</p>
      <button type="button" onClick={() => save("nao")} className="min-h-11 rounded-full border border-border px-5 font-medium">
        Recusar
      </button>
      <button type="button" onClick={() => save("sim")} className="min-h-11 rounded-full bg-navy px-5 font-medium text-white">
        Aceitar
      </button>
    </div>
  );
}

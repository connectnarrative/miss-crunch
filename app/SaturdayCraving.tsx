"use client";

import { useEffect, useState } from "react";
import type { Lang } from "../lib/content";

const DISMISS_KEY = "miss-crunch-saturday-reminder";
const DISMISS_FOR_MS = 48 * 60 * 60 * 1000;

function cartagenaDay() {
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Bogota",
    weekday: "short",
  }).format(new Date());
  return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(weekday);
}

export default function SaturdayCraving({ lang, page }: { lang: Lang; page: string }) {
  const [open, setOpen] = useState(false);
  const es = lang === "es";
  const day = cartagenaDay();
  const ordersClosed = day === 5 || day === 6;

  useEffect(() => {
    if (page === "specials") return;
    const dismissedAt = Number(localStorage.getItem(DISMISS_KEY) || 0);
    if (Date.now() - dismissedAt < DISMISS_FOR_MS) return;
    const timer = window.setTimeout(() => setOpen(true), 2600);
    return () => window.clearTimeout(timer);
  }, [page]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  function dismiss() {
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
    setOpen(false);
  }

  if (!open) return null;

  const href = `${lang === "en" ? "/en" : ""}/specials`;
  return <aside className="saturday-craving" role="dialog" aria-modal="false" aria-labelledby="saturday-craving-title">
    <button className="saturday-close" type="button" onClick={dismiss} aria-label={es ? "Cerrar recordatorio" : "Close reminder"}>×</button>
    <div className="saturday-photo"><img src="/assets/hallacas-basket.jpg" alt={es ? "Hallacas y pasteles Miss Crunch" : "Miss Crunch hallacas and pasteles"} /><span>{es ? "Tanda del sábado" : "Saturday batch"}</span></div>
    <div className="saturday-copy">
      <p className="saturday-kicker">{ordersClosed ? (es ? "El próximo sábado empieza aquí" : "Next Saturday starts here") : (es ? "¡Ya casi es sábado!" : "Saturday is almost here!")}</p>
      <h2 id="saturday-craving-title">{es ? "Ese saborcito envuelto en hoja." : "That leaf-wrapped flavor."}</h2>
      <p>{ordersClosed ? (es ? "La tanda de hoy ya cerró, pero puedes reservar desde ahora para el próximo sábado." : "Today's batch is closed, but you can reserve now for next Saturday.") : (es ? "Pasteles, hallacas y empanadas árabes hechas por tandas. Reserva con anticipación antes del jueves." : "Pasteles, hallacas and Arabic-style empanadas are made in small batches. Pre-order by Thursday.")}</p>
      <div className="saturday-actions"><a href={href} onClick={dismiss}>{ordersClosed ? (es ? "Reservar la próxima tanda" : "Reserve the next batch") : (es ? "Quiero mi pedido" : "I want my order")}<span>→</span></a><button type="button" onClick={dismiss}>{es ? "Ahora no" : "Not now"}</button></div>
    </div>
  </aside>;
}

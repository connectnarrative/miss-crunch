"use client";

import { useState } from "react";
import { type Lang } from "../lib/content";
import { locateAddress, locateCustomer, type DeliveryLocation } from "../lib/delivery-location";

export default function DeliveryLocationPicker({ lang, value, onChange }: { lang: Lang; value: DeliveryLocation | null; onChange: (value: DeliveryLocation | null) => void }) {
  const [status, setStatus] = useState<"idle" | "loading" | "address" | "error">("idle");
  const [address, setAddress] = useState("");
  const [errorType, setErrorType] = useState<"gps" | "address">("gps");

  async function locate() {
    setStatus("loading");
    try {
      const result = await locateCustomer();
      onChange(result);
      setStatus("idle");
    } catch {
      onChange(null);
      setErrorType("gps");
      setStatus("error");
    }
  }

  async function findAddress() {
    if (!address.trim()) return;
    setStatus("address");
    try {
      const result = await locateAddress(address.trim());
      onChange(result);
      setStatus("idle");
    } catch {
      onChange(null);
      setErrorType("address");
      setStatus("error");
    }
  }

  return <div className={`location-picker ${value ? "located" : ""}`}>
    <div>
      <strong>{lang === "es" ? "Ubicación para el domicilio" : "Delivery location"}</strong>
      <small>{value
        ? `${value.km.toFixed(1)} km · ${value.method === "address" ? (lang === "es" ? "calculado por dirección" : "calculated by address") : (lang === "es" ? "calculado con GPS" : "calculated with GPS")}`
        : (lang === "es" ? "Usa tu ubicación actual o escribe la dirección si el pedido va para otro lugar." : "Use your current location or type the address if the order is going somewhere else.")}</small>
    </div>
    <button type="button" onClick={locate} disabled={status === "loading"}>
      {status === "loading" ? (lang === "es" ? "Calculando…" : "Calculating…") : value ? (lang === "es" ? "Actualizar ubicación" : "Update location") : (lang === "es" ? "Usar mi ubicación" : "Use my location")}
      <span>{value ? "✓" : "⌖"}</span>
    </button>
    <div className="manual-location">
      <label>
        {lang === "es" ? "O calcular con dirección" : "Or calculate with address"}
        <input
          type="text"
          value={address}
          onChange={event => setAddress(event.target.value)}
          onKeyDown={event => {
            if (event.key === "Enter") {
              event.preventDefault();
              findAddress();
            }
          }}
          placeholder={lang === "es" ? "Ej: Hotel, barrio o dirección en Cartagena" : "Ex: hotel, neighborhood or address in Cartagena"}
        />
      </label>
      <button type="button" onClick={findAddress} disabled={status === "address" || !address.trim()}>
        {status === "address" ? (lang === "es" ? "Buscando…" : "Searching…") : (lang === "es" ? "Calcular domicilio" : "Calculate delivery")}
      </button>
    </div>
    {value?.label && <p className="location-note">{lang === "es" ? "Referencia encontrada" : "Matched location"}: {value.label}</p>}
    {status === "error" && <p>{errorType === "address"
      ? (lang === "es" ? "No encontramos esa dirección. Prueba con hotel, barrio, edificio y Cartagena." : "We could not find that address. Try hotel, neighborhood, building and Cartagena.")
      : (lang === "es" ? "No pudimos acceder a tu ubicación. Activa el permiso de ubicación del navegador e inténtalo otra vez." : "We could not access your location. Enable browser location permission and try again.")}</p>}
  </div>;
}

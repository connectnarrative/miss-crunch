"use client";

import { FormEvent, useState } from "react";
import type { Lang } from "../lib/content";
import { products } from "../lib/content";

const prepOptions = { es: ["Air fryer", "Horno", "Fritos", "Otro"], en: ["Air fryer", "Oven", "Deep fried", "Other"] };
const likedOptions = { es: ["Sabor", "Textura", "Presentación", "Facilidad de preparación", "Tamaño de la porción"], en: ["Flavor", "Texture", "Presentation", "Ease of preparation", "Portion size"] };
const hotelAreas = { es: ["Desayuno", "Room service", "Minibar", "Restaurante", "Bar / Piscina", "Eventos", "Coffee breaks", "Banquetes"], en: ["Breakfast", "Room service", "Minibar", "Restaurant", "Bar / Pool", "Events", "Coffee breaks", "Banquets"] };

function ChoiceGroup({ name, options }: { name: string; options: string[] }) {
  return <div className="survey-choices">{options.map(option => <label key={option}><input type="checkbox" name={`${name}[]`} value={option} /><span>{option}</span></label>)}</div>;
}

export default function Survey({ lang }: { lang: Lang }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const es = lang === "es";

  async function submitSurvey(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;
    try {
      const response = await fetch("https://formsubmit.co/ajax/misscrunchctg@gmail.com", { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
      if (!response.ok) throw new Error("Submission failed");
      setStatus("sent");
      form.reset();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") return <section className="survey-success"><img src="/assets/logo-light.png" alt="Miss Crunch" /><span>✓</span><h1>{es ? "¡Gracias por compartir tu experiencia!" : "Thanks for sharing your experience!"}</h1><p>{es ? "Tu encuesta fue enviada a Miss Crunch. Pronto estaremos en contacto contigo." : "Your survey was sent to Miss Crunch. We will be in touch soon."}</p><a className="pill" href={es ? "/" : "/en"}>{es ? "Volver al inicio" : "Back to home"}</a></section>;

  return <>
    <section className="survey-hero"><div><p className="eyebrow">{es ? "Degustación para hoteles" : "Hotel tasting"}</p><h1>{es ? "Cuéntanos cómo te fue." : "Tell us how it went."}</h1><p>{es ? "Tu opinión nos ayuda a preparar la mejor selección para tu hotel." : "Your feedback helps us prepare the best selection for your hotel."}</p></div><img src="/assets/table-feast.jpg" alt={es ? "Productos Miss Crunch servidos" : "Miss Crunch products served"} /></section>
    <section className="survey-shell">
      <div className="survey-intro"><p className="eyebrow">Miss Crunch</p><h2>{es ? "Encuesta de degustación" : "Tasting survey"}</h2><p>{es ? "Toca las opciones que correspondan y escribe los detalles. Toma aproximadamente 3 minutos." : "Tap the options that apply and add your details. It takes about 3 minutes."}</p></div>
      <form className="survey-form" onSubmit={submitSurvey}>
        <input type="hidden" name="_subject" value="Nueva encuesta de degustación Miss Crunch" /><input type="hidden" name="_template" value="table" /><input type="hidden" name="_captcha" value="false" /><input className="survey-trap" type="text" name="_honey" tabIndex={-1} autoComplete="off" />
        <fieldset className="survey-question"><legend><b>01</b>{es ? "¿Cómo te fue con los pasabocas Miss Crunch?" : "How was your experience with the Miss Crunch snacks?"}</legend><div className="survey-choices survey-choices-rating">{(es ? ["Me encantaron", "Me gustaron", "Estuvieron bien", "Hay cosas que podríamos mejorar"] : ["Loved them", "Liked them", "They were good", "There are things we could improve"]).map(option => <label key={option}><input required type="radio" name={es ? "Experiencia general" : "Overall experience"} value={option} /><span>{option}</span></label>)}</div></fieldset>
        <fieldset className="survey-question"><legend><b>02</b>{es ? "Del 1 al 10, ¿cómo calificas la experiencia?" : "From 1 to 10, how would you rate the experience?"}</legend><div className="survey-score">{Array.from({ length: 10 }, (_, i) => i + 1).map(score => <label key={score}><input required type="radio" name={es ? "Calificación" : "Rating"} value={score} /><span>{score}</span></label>)}</div></fieldset>
        <fieldset className="survey-question"><legend><b>03</b>{es ? "¿Cómo preparaste los productos?" : "How did you prepare the products?"}</legend><ChoiceGroup name={es ? "Preparación" : "Preparation"} options={prepOptions[lang]} /></fieldset>
        <fieldset className="survey-question"><legend><b>04</b>{es ? "¿Cuál fue tu producto favorito?" : "Which product was your favorite?"}</legend><select required name={es ? "Producto favorito" : "Favorite product"} defaultValue=""><option value="" disabled>{es ? "Selecciona uno" : "Select one"}</option>{products.map(product => <option value={product.name[lang]} key={product.id}>{product.name[lang]}</option>)}</select></fieldset>
        <fieldset className="survey-question"><legend><b>05</b>{es ? "¿Qué fue lo que más te gustó?" : "What did you like most?"}</legend><ChoiceGroup name={es ? "Lo que más gustó" : "What they liked most"} options={likedOptions[lang]} /></fieldset>
        <label className="survey-question survey-text"><span><b>06</b>{es ? "¿Cuáles otros productos te gustaron?" : "Which other products did you like?"}</span><textarea name={es ? "Otros productos favoritos" : "Other favorite products"} rows={3} /></label>
        <label className="survey-question survey-text"><span><b>07</b>{es ? "¿Hubo algún producto que cambiarías o mejorarías?" : "Was there a product you would change or improve?"}</span><textarea name={es ? "Productos por mejorar" : "Products to improve"} rows={3} /></label>
        <fieldset className="survey-question"><legend><b>08</b>{es ? "¿En qué áreas de tu hotel imaginas ofreciendo Miss Crunch?" : "Where in your hotel could you offer Miss Crunch?"}</legend><ChoiceGroup name={es ? "Áreas del hotel" : "Hotel areas"} options={hotelAreas[lang]} /></fieldset>
        <fieldset className="survey-question"><legend><b>09</b>{es ? "¿Cuáles productos deseas para tu hotel y cuántos necesitarías?" : "Which products would you like for your hotel and how many would you need?"}</legend><div className="survey-products">{products.map(product => <label key={product.id}><img src={product.image} alt="" /><span>{product.name[lang]}<small>{product.units}</small></span><input aria-label={`${product.name[lang]} ${es ? "cantidad" : "quantity"}`} type="number" min="0" name={`${es ? "Cantidad" : "Quantity"} - ${product.name[lang]}`} placeholder="0" /></label>)}</div></fieldset>
        <fieldset className="survey-question"><legend><b>10</b>{es ? "¿Te gustaría recibir una cotización?" : "Would you like to receive a quote?"}</legend><div className="survey-choices survey-choices-rating">{(es ? ["Sí", "Quiero conocer precios primero", "Más adelante"] : ["Yes", "I would like pricing first", "Later"]).map(option => <label key={option}><input required type="radio" name={es ? "Desea cotización" : "Would like a quote"} value={option} /><span>{option}</span></label>)}</div></fieldset>
        <div className="survey-contact"><h3>{es ? "Datos de contacto" : "Contact details"}</h3><label>{es ? "Nombre del hotel" : "Hotel name"}<input required name="Hotel" /></label><label>{es ? "Nombre y cargo" : "Name and role"}<input required name={es ? "Nombre y cargo" : "Name and role"} /></label><label>WhatsApp / {es ? "Teléfono" : "Phone"}<input required name="WhatsApp" inputMode="tel" /></label><label>Email<input required type="email" name="email" /></label></div>
        <label className="survey-question survey-text"><span>{es ? "¿Qué producto pedirías hoy si estuviera disponible?" : "Which product would you order today if it were available?"}</span><input name={es ? "Producto que pediría hoy" : "Product they would order today"} /></label>
        <button className="pill survey-submit" type="submit" disabled={status === "sending"}>{status === "sending" ? (es ? "Enviando..." : "Sending...") : (es ? "Enviar encuesta" : "Send survey")}<span>→</span></button>
        {status === "error" && <p className="survey-error" role="alert">{es ? "No pudimos enviar la encuesta. Revisa tu conexión e inténtalo otra vez." : "We could not send the survey. Check your connection and try again."}</p>}<p className="survey-privacy">{es ? "Tus respuestas se enviarán directamente a Miss Crunch." : "Your answers will be sent directly to Miss Crunch."}</p>
      </form>
    </section>
  </>;
}

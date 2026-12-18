"use client";
import {checkout} from "../lib/checkout"
import {Catalog,useProducts} from "../lib/public-catalog"

import { useEffect, useMemo, useState } from "react";
import { copy, deliveryFee, formatCop, Lang, Product,products as defaults } from "../lib/content";
import CocinaApp, { type CocinaView } from "./CocinaApp";
import Survey from "./Survey";
import SaturdayCraving from "./SaturdayCraving";
import DeliveryLocationPicker from "./DeliveryLocationPicker";
import { customerMapsLink, type DeliveryLocation } from "../lib/delivery-location";

export type Page = "home" | "shop" | "specials" | "cocina" | "cocina-build" | "meals" | "meal" | "proteins" | "villa-planning" | "how-it-works" | "recipes" | "faq" | "brunch" | "about" | "survey" | "contact";
type Localized={lang:Lang,t:(typeof copy)[Lang]}
type CartLine = { id: string; qty: number };

const pagePath: Record<Page, string> = { home: "", shop: "shop", specials: "specials", cocina: "cocina", "cocina-build": "build-box", meals: "meals", meal: "meals", proteins: "proteins", "villa-planning": "villa-meal-planning", "how-it-works": "how-it-works", recipes: "recipes", faq: "faq", brunch: "brunch", about: "about", survey: "survey", contact: "contact" };
const categoryNames = {
  es: { deditos: "Deditos", hojaldre: "Empanadas hojaldre", maiz: "Empanadas maíz", papitas: "Papitas", carimanolas: "Carimañolas", especiales: "Especiales de sábado" },
  en: { deditos: "Deditos", hojaldre: "Puff empanadas", maiz: "Corn empanadas", papitas: "Stuffed potatoes", carimanolas: "Carimañolas", especiales: "Saturday specials" }
};

function route(lang: Lang, page: Page) {
  const base = lang === "en" ? "/en" : "";
  return page === "home" ? (base || "/") : `${base}/${pagePath[page]}`;
}

function isoDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

function cartagenaNow() {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Bogota", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const value = (type: string) => Number(parts.find(part => part.type === type)?.value || 0);
  return new Date(Date.UTC(value("year"), value("month") - 1, value("day"), value("hour"), value("minute")));
}

function minAdvanceDate(hours = 48) {
  const d = cartagenaNow();
  d.setUTCHours(d.getUTCHours() + hours);
  return d.toISOString().slice(0, 16);
}


function saturdayStatus(lang: Lang) {
  const now = cartagenaNow();
  const day = now.getUTCDay();
  const isClosed = day === 5 || day === 6;
  let days = (6 - day + 7) % 7;
  if (days === 0 || isClosed) days += 7;
  const date = new Date(now);
  date.setUTCDate(now.getUTCDate() + days);
  return { closed: isClosed, value: isoDate(date), label: date.toLocaleDateString(lang === "es" ? "es-CO" : "en-US", { timeZone: "UTC", weekday: "long", month: "long", day: "numeric" }) };
}

export default function SiteApp({ lang, page, mealId }: { lang: Lang; page: Page; mealId?: string }) {
  const [catalog,setCatalog]=useState({})
  const [offline,setOffline]=useState(false)
  useEffect(()=>{fetch('/api/orders').then(r=>r.json()).then(data=>setCatalog(Object.fromEntries(data.map((x:{sku:string})=>[x.sku,x])))).catch(()=>setOffline(true))},[])
  const t = copy[lang];
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartLine[]>([]);

  useEffect(() => {
    const stored=localStorage.getItem("miss-crunch-cart")
    queueMicrotask(()=>{try{setCart(JSON.parse(stored||"[]").filter((x:CartLine)=>defaults.some(p=>p.id===x.id)&&Number.isInteger(x.qty)&&x.qty>0))}catch{setCart([])}})
  }, []);
  useEffect(() => { document.documentElement.lang = lang === "es" ? "es-CO" : "en"; }, [lang]);
  useEffect(() => { localStorage.setItem("miss-crunch-cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { document.body.classList.toggle("no-scroll", cartOpen || !!selected || menuOpen); return () => document.body.classList.remove("no-scroll"); }, [cartOpen, selected, menuOpen]);

  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  function add(id: string) {
    setCart(current => current.some(item => item.id === id) ? current.map(item => item.id === id ? { ...item, qty: item.qty + 1 } : item) : [...current, { id, qty: 1 }]);
    setSelected(null); setCartOpen(true);
  }
  function update(id: string, qty: number) { setCart(current => qty < 1 ? current.filter(item => item.id !== id) : current.map(item => item.id === id ? { ...item, qty } : item)); }

  return (
    <Catalog.Provider value={catalog}><main className={`site page-${page}`}>
      <div className="top-note"><span>✦</span>{lang === "es" ? "Entregas en Cartagena · Escríbenos al 324 640 2930" : "Delivery in Cartagena · Message us at 324 640 2930"}<span>✦</span></div>
      <Header lang={lang} page={page} mealId={mealId} t={t} count={count} menuOpen={menuOpen} setMenuOpen={setMenuOpen} openCart={() => setCartOpen(true)} />
      <SaturdayCraving lang={lang} page={page} />
      {page === "home" && <Home lang={lang} t={t} onProduct={setSelected} onAdd={add} />}
      {page === "shop" && <Shop lang={lang} t={t} onProduct={setSelected} onAdd={add} openCart={() => setCartOpen(true)} />}
      {page === "specials" && <Specials lang={lang} t={t} />}
      {page === "cocina" && <CocinaApp lang={lang} view="landing" />}
      {page === "cocina-build" && <CocinaApp lang={lang} view="builder" />}
      {page === "meals" && <CocinaApp lang={lang} view="meals" />}
      {page === "meal" && <CocinaApp lang={lang} view="meal" mealId={mealId} />}
      {page === "proteins" && <CocinaApp lang={lang} view="proteins" />}
      {page === "villa-planning" && <CocinaApp lang={lang} view="villa" />}
      {page === "how-it-works" && <CocinaApp lang={lang} view="how" />}
      {page === "recipes" && <CocinaApp lang={lang} view="recipes" />}
      {page === "faq" && <CocinaApp lang={lang} view="faq" />}
      {page === "brunch" && <Brunch lang={lang} t={t} />}
      {page === "about" && <About lang={lang} t={t} />}
      {page === "survey" && <Survey lang={lang} />}
      {page === "contact" && <Contact lang={lang} t={t} />}
      <Footer lang={lang} t={t} />
      {selected && <ProductModal product={selected} lang={lang} t={t} onClose={() => setSelected(null)} onAdd={() => add(selected.id)} />}
      <CartDrawer lang={lang} t={t} open={cartOpen} close={() => setCartOpen(false)} cart={cart} update={update} />
    {offline&&<p role="alert" style={{position:"fixed",bottom:0,left:0,zIndex:90,background:"white",padding:10}}>{lang==="es"?"Precios de referencia · Catálogo sin conexión":"Reference prices · Catalog offline"}</p>}</main></Catalog.Provider>
  );
}

function Header({ lang, page, mealId, t, count, menuOpen, setMenuOpen, openCart }: Localized & {page:Page,mealId?:string,count:number,menuOpen:boolean,setMenuOpen:(v:boolean)=>void,openCart:()=>void}) {
  const links: [Page, string][] = [["shop", t.nav.shop], ["specials", t.nav.specials], ["cocina", t.nav.cocina], ["brunch", t.nav.brunch], ["survey", lang === "es" ? "Encuesta" : "Survey"]];
  const alternateLang = lang === "es" ? "en" : "es";
  const languageHref = page === "meal" && mealId ? `${alternateLang === "en" ? "/en" : ""}/meals/${mealId}` : route(alternateLang, page);
  return <>
    <header className="site-header">
      <a className="brand" href={route(lang, "home")} aria-label="Miss Crunch home"><img src="/assets/logo-light.png" alt="Miss Crunch" /></a>
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(([p, label]) => <a className={page === p || (p === "cocina" && ["cocina-build", "meals", "meal", "proteins", "villa-planning", "how-it-works", "recipes", "faq"].includes(page)) ? "active" : ""} href={route(lang, p)} key={p}>{label}</a>)}</nav>
      <div className="header-actions">
        <a className="language" href={languageHref} aria-label={lang === "es" ? "View in English" : "Ver en español"}>{lang === "es" ? "EN" : "ES"}</a>
        <button className="bag-button" onClick={openCart} aria-label={`${t.nav.cart}, ${count}`}><span>{t.nav.cart}</span><b>{count}</b></button>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Menu"><i /><i /></button>
      </div>
    </header>
    <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
      <div className="mobile-links"><a href={route(lang, "home")}>{t.nav.home}</a>{links.map(([p, label]) => <a href={route(lang, p)} key={p}>{label}<span>↗</span></a>)}<a href={route(lang, "contact")}>{t.nav.contact}<span>↗</span></a></div>
      <p>@misscrunch.co · 324 640 2930</p>
    </div>
  </>;
}

function Home({ lang, t, onProduct, onAdd }: Localized & {onProduct:(p:Product)=>void,onAdd:(id:string)=>void}) {
  const {products}=useProducts();
  // Preserve the original best-sellers independently of catalogue additions and sorting.
  const heroes = ["dedito-queso", "hojaldre-pollo", "papita-carne", "carimanola-carne"]
    .map(id => products.find(product => product.id === id)!)
    .filter(p=>p?.active);
  return <>
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">{t.home.eyebrow}</p><h1>{t.home.title1}<br /><em>{t.home.title2}</em></h1>
        <p className="hero-lede">{t.home.lede}</p>
        <div className="hero-actions"><a className="pill" href={route(lang, "shop")}>{t.home.cta}<span>→</span></a><a className="text-link" href="#experiences">{t.home.discover}<span>↘</span></a></div>
        <div className="hero-proof"><span className="proof-faces">☺</span><span><strong>Cartagena, {lang === "es" ? "aquí estamos" : "we're here"}.</strong><br />{t.home.sameDay}</span></div>
      </div>
      <div className="hero-visual"><div className="sunburst" /><div className="food-card food-main"><img src="/assets/table-feast.jpg" alt="Miss Crunch fritos" /></div><div className="food-card food-float"><img src="/assets/girl-crunch.jpg" alt="Miss Crunch joy" /></div><span className="scribble scribble-one">¡Ay qué rico!</span><span className="scribble scribble-two">100% {lang === "es" ? "hecho con amor" : "made with love"}</span></div>
    </section>
    <div className="ticker"><span>{lang === "es" ? "Hecho en casa" : "Homemade"}</span><i>✦</i><span>{lang === "es" ? "Dorado perfecto" : "Perfectly golden"}</span><i>✦</i><span>Cartagena delivery</span><i>✦</i><span>{lang === "es" ? "Listo para compartir" : "Made to share"}</span></div>
    <section className="featured section-pad">
      <div className="section-heading"><div><p className="eyebrow">{t.home.start}</p><h2>{t.home.favorites}</h2></div><a className="text-link" href={route(lang, "shop")}>{t.home.viewMenu}<span>→</span></a></div>
      <div className="product-grid">{heroes.map((product: Product) => <ProductCard product={product} lang={lang} key={product.id} onProduct={onProduct} onAdd={onAdd} />)}</div>
    </section>
    <section className="experiences section-pad" id="experiences">
      <div className="experience-intro"><p className="eyebrow">{t.home.extra}</p><h2>{t.home.extraTitle}</h2></div>
      <div className="experience-grid">
        <a href={route(lang, "cocina")} className="experience-card cocina-card"><img src="/assets/cocina-pack.jpg" alt="Miss Crunch Cocina" /><div><small>01</small><h3>Miss Crunch<br />Cocina</h3><p>{lang === "es" ? "Tu villa surtida desde que llegas." : "Your villa stocked before you arrive."}</p><span>↗</span></div></a>
        <a href={route(lang, "brunch")} className="experience-card brunch-card"><video src="/assets/kitchen-cut.mp4" muted autoPlay loop playsInline /><div><small>02</small><h3>Brunch<br />en tu villa</h3><p>{lang === "es" ? "Chef privado o una mesa lista para servir." : "Private chef or a table ready to serve."}</p><span>↗</span></div></a>
        <a href={route(lang, "specials")} className="experience-card special-card"><img src="/assets/hallacas.jpg" alt="Hallacas Miss Crunch" /><div><small>03</small><h3>{lang === "es" ? "Sábados de tradición" : "Saturday tradition"}</h3><p>{lang === "es" ? "Hallacas, pasteles y empanadas árabes. Reserva hasta el jueves." : "Hallacas, pasteles and Arabic-style empanadas. Order by Thursday."}</p><span>↗</span></div></a>
      </div>
    </section>
    <section className="social-bite"><div className="social-video"><video src="/assets/deditos-reel.mp4" muted autoPlay loop playsInline /></div><div className="social-copy"><p className="eyebrow">@misscrunch.co</p><h2>{lang === "es" ? "Mira ese crunch de cerca." : "See that crunch up close."}</h2><p>{lang === "es" ? "Recetas, tandas recién hechas y todo lo que pasa antes de que la bolsa naranja llegue a tu puerta." : "Recipes, fresh batches and everything that happens before the orange bag reaches your door."}</p><a className="pill" href="https://www.instagram.com/misscrunch.co/" target="_blank" rel="noreferrer">Instagram <span>↗</span></a></div></section>
    <section className="story-callout section-pad"><div><p className="eyebrow">{t.home.story}</p><h2>{t.home.storyBody}</h2><a className="text-link" href={route(lang, "about")}>{t.home.storyCta}<span>→</span></a></div><img src="/assets/pack-basket.jpg" alt="Miss Crunch basket" /></section>
  </>;
}

function ProductCard({ product, lang, onProduct, onAdd }: { product: Product; lang: Lang; onProduct: (p: Product) => void; onAdd: (id: string) => void }) {
  return <article className="product-card">
    <button className="image-button" onClick={() => onProduct(product)} aria-label={`${copy[lang].shop.details}: ${product.name[lang]}`}><img src={product.image} alt={product.name[lang]} />{product.badge && <span>{product.badge[lang]}</span>}</button>
    <div className="product-info"><div><button className="title-button" onClick={() => onProduct(product)}><h3>{product.name[lang]}</h3></button><p>{product.units} · {product.category === "especiales" ? (lang === "es" ? "Encargo · entrega sábado" : "Pre-order · Saturday delivery") : copy[lang].shop.frozen}</p></div><strong>{formatCop(product.price)}</strong></div>
    <button className="add-button" onClick={() => onAdd(product.id)} aria-label={`${copy[lang].shop.add} ${product.name[lang]}`}>+</button>
  </article>;
}

function Shop({ lang, t, onProduct, onAdd, openCart }: { lang: Lang; t: (typeof copy)[Lang]; onProduct: (product: Product) => void; onAdd: (id: string) => void; openCart: () => void }) {
  const {products}=useProducts();
  const [category, setCategory] = useState<"all" | Product["category"]>("all");
  const list = products.filter(p=>p.active&&(category==="all"||p.category===category));
  return <>
    <PageHero eyebrow={t.shop.eyebrow} title={t.shop.title} lede={t.shop.lede} image="/assets/pack-basket.jpg" className="shop-hero" />
    <section className="shop-area section-pad">
      <div className="filter-bar" aria-label="Product categories"><button className={category === "all" ? "active" : ""} onClick={() => setCategory("all")}>{t.shop.all}</button>{(Object.entries(categoryNames[lang]) as Array<[Product["category"], string]>).map(([id, label]) => <button className={category === id ? "active" : ""} onClick={() => setCategory(id)} key={id}>{label}</button>)}</div>
      <p className="shop-count">{list.length} {lang === "es" ? "productos" : "products"}</p>
      <div className="product-grid shop-grid">{list.map(product => <ProductCard product={product} lang={lang} key={product.id} onProduct={onProduct} onAdd={onAdd} />)}</div>
      <button className="floating-checkout pill" onClick={openCart}>{t.shop.checkout}<span>→</span></button>
    </section>
  </>;
}

function ProductModal({ product, lang, t, onClose, onAdd }: Localized & {product:Product,onClose:()=>void,onAdd:()=>void}) {
  const [image, setImage] = useState(product.image);
  return <div className="modal-backdrop" role="presentation" onMouseDown={onClose}><section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-title" onMouseDown={e => e.stopPropagation()}>
    <button className="close-button" onClick={onClose} aria-label={t.product.close}>×</button>
    <div className="modal-gallery"><img className={`modal-main-image ${image.includes("/package-") ? "is-package" : ""}`} src={image} alt={product.name[lang]} /><div className="thumbnails">{product.gallery.map((src: string) => <button className={image === src ? "active" : ""} onClick={() => setImage(src)} key={src}><img src={src} alt="" /></button>)}</div></div>
    <div className="modal-copy">{product.badge && <span className="badge">{product.badge[lang]}</span>}<p className="eyebrow">{product.units} · {t.shop.frozen}</p><h2 id="product-title">{product.name[lang]}</h2><p className="modal-subtitle">{product.subtitle[lang]}</p><p className="modal-description">{product.description[lang]}</p><div className="pairing"><span>✦</span><div><strong>{t.product.pair}</strong><p>{product.pairing[lang]}</p></div></div><div className="modal-buy"><strong>{formatCop(product.price)}</strong><button className="pill" onClick={onAdd}>{t.product.add}<span>+</span></button></div></div>
  </section></div>;
}

function PageHero({ eyebrow, title, lede, image, video, className = "" }: {eyebrow:string,title:string,lede:string,image?:string,video?:string,className?:string}) {
  return <section className={`page-hero ${className}`}><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{lede}</p></div><div className="page-hero-media">{video ? <video src={video} autoPlay muted loop playsInline /> : <img src={image} alt="" />}</div></section>;
}

function Specials({ lang, t }: Localized) {
  const {saturdayPrices,rows}=useProducts();
  const status = saturdayStatus(lang);
  const [type, setType] = useState(t.specials.hallaca);
  const [qty, setQty] = useState(1);
  const [location, setLocation] = useState<DeliveryLocation | null>(null);
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "", note: "" });
  const currentPrice = type === t.specials.hallaca ? saturdayPrices.hallacas : type === t.specials.arabes ? saturdayPrices.arabes : saturdayPrices.pasteles;
  const selectedPack = type === t.specials.arabes ? t.specials.arabesPack : t.specials.pack;
  const subtotal = currentPrice * qty; const fee = location ? deliveryFee(location.km) : 0; const total = subtotal + fee;
  const summary = `${lang === "es" ? "RESERVA SÁBADOS MISS CRUNCH" : "MISS CRUNCH SATURDAY RESERVATION"}\n\n${lang === "es" ? "Nombre" : "Name"}: ${customer.name}\nWhatsApp: ${customer.phone}\n${lang === "es" ? "Dirección" : "Address"}: ${customer.address}\n${lang === "es" ? "Ubicación" : "Location"}: ${location ? customerMapsLink(location) : "—"}\n${lang === "es" ? "Indicaciones" : "Directions"}: ${customer.note || "—"}\n\n${type} — ${qty} x ${selectedPack} (${formatCop(currentPrice)} c/u)\n${lang === "es" ? "Entrega" : "Delivery"}: ${status.label}\n${lang === "es" ? "Subtotal" : "Subtotal"}: ${formatCop(subtotal)}\n${lang === "es" ? "Domicilio" : "Delivery fee"}: ${formatCop(fee)}\nTotal: ${formatCop(total)}`;
  return <>
    <PageHero eyebrow={t.specials.eyebrow} title={t.specials.title} lede={t.specials.lede} video="/assets/hallacas-reel.mp4" className="specials-hero" />
    <section className="cutoff-banner"><div><span>48H</span><p><strong>{t.specials.cutoff}</strong><br />{status.closed ? `${t.specials.closed} ${t.specials.next}` : `${lang === "es" ? "Próxima entrega:" : "Next delivery:"} ${status.label}`}</p></div><div className="countdown-stamp">{lang === "es" ? "Hecho por tandas" : "Small-batch made"}</div></section>
    <section className="special-products section-pad"><article><img src="/assets/hallacas-basket.jpg" alt={t.specials.hallaca} /><div><p className="eyebrow">{t.specials.pack}</p><h2>{t.specials.hallaca}</h2><p>{t.specials.hallacaDesc}</p><strong>{formatCop(saturdayPrices.hallacas)}</strong><button className="pill" onClick={() => { setType(t.specials.hallaca); document.getElementById("special-form")?.scrollIntoView(); }}>{t.specials.order}<span>↓</span></button></div></article><article><img src="/assets/hallacas-close.jpg" alt={t.specials.pastel} /><div><p className="eyebrow">{t.specials.pack}</p><h2>{t.specials.pastel}</h2><p>{t.specials.pastelDesc}</p><strong>{formatCop(saturdayPrices.pasteles)}</strong><button className="pill" onClick={() => { setType(t.specials.pastel); document.getElementById("special-form")?.scrollIntoView(); }}>{t.specials.order}<span>↓</span></button></div></article><article><img src="/assets/products/empanadas-arabes-cocidas.webp" alt={t.specials.arabes} /><div><p className="eyebrow">{t.specials.arabesPack}</p><h2>{t.specials.arabes}</h2><p>{t.specials.arabesDesc}</p><strong>{formatCop(saturdayPrices.arabes)}</strong><button className="pill" onClick={() => { setType(t.specials.arabes); document.getElementById("special-form")?.scrollIntoView(); }}>{t.specials.order}<span>↓</span></button></div></article></section>
    <section className="order-module" id="special-form"><div className="module-copy"><p className="eyebrow">{t.specials.formTitle}</p><h2>{status.label}</h2><p>{lang === "es" ? "Las preparamos esa semana especialmente para ti." : "We make your batch especially for you that week."}</p></div><form onSubmit={(e) => { e.preventDefault(); if (location) checkout(summary,lang,{location,note:summary,customer:{...customer,date:status.value},items:[{id:type===t.specials.hallaca?"hallacas":type===t.specials.arabes?"empanadas-arabes":"pasteles",qty}],total}); }}><label>{t.specials.type}<select value={type} onChange={e => setType(e.target.value)}><option>{t.specials.hallaca}</option><option>{t.specials.pastel}</option><option>{t.specials.arabes}</option></select></label><label>{t.specials.qty}<input type="number" min="1" value={qty} onChange={e => setQty(Number(e.target.value))} /></label><label>{lang === "es" ? "Nombre" : "Name"}<input required autoComplete="name" value={customer.name} onChange={e => setCustomer({ ...customer, name: e.target.value })} /></label><label>WhatsApp<input required inputMode="tel" autoComplete="tel" value={customer.phone} onChange={e => setCustomer({ ...customer, phone: e.target.value })} /></label><label>{lang === "es" ? "Dirección en Cartagena" : "Cartagena address"}<input required autoComplete="street-address" value={customer.address} onChange={e => setCustomer({ ...customer, address: e.target.value })} /></label><label className="full-field">{lang === "es" ? "Indicaciones de entrega" : "Delivery directions"}<textarea rows={2} value={customer.note} onChange={e => setCustomer({ ...customer, note: e.target.value })} /></label><div className="full-field"><DeliveryLocationPicker lang={lang} value={location} onChange={setLocation} /></div><div className="module-total"><span>Total</span><strong>{location ? formatCop(total) : formatCop(subtotal)}</strong></div><button className="pill whatsapp-order-button" type="submit" disabled={!location||rows[type===t.specials.hallaca?"hallacas":type===t.specials.arabes?"empanadas-arabes":"pasteles"]?.active===false}>{lang === "es" ? "Enviar pedido por WhatsApp" : "Send order on WhatsApp"}<span>↗</span></button></form></section>
  </>;
}

function Brunch({ lang, t:original }: Localized) {
  const {rows}=useProducts()
  const t={...original,brunch:{...original.brunch,tiers:original.brunch.tiers.map((x,i:number)=>({...x,chef:rows['brunch-'+i+'-chef']?.price??x.chef,delivery:rows['brunch-'+i+'-delivery']?.price??x.delivery}))}}
  const [service, setService] = useState<"chef" | "delivery">("chef"); const [tier, setTier] = useState(1); const [guests, setGuests] = useState(6); const [location, setLocation] = useState<DeliveryLocation | null>(null); const [customer, setCustomer] = useState({ date: "", address: "", name: "", phone: "", message: "" }); const selected = t.brunch.tiers[tier]; const total = selected[service] * Math.max(4, guests);
  const summary = `MISS CRUNCH BRUNCH\n\n${lang === "es" ? "Nombre" : "Name"}: ${customer.name}\nWhatsApp: ${customer.phone}\n${lang === "es" ? "Dirección" : "Address"}: ${customer.address}\n${lang === "es" ? "Ubicación" : "Location"}: ${location ? customerMapsLink(location) : "—"}\n${lang === "es" ? "Fecha y hora" : "Date and time"}: ${customer.date}\n${lang === "es" ? "Notas / alergias" : "Notes / allergies"}: ${customer.message || "—"}\n\n${service === "chef" ? t.brunch.chef : t.brunch.delivery} · ${selected.name}\n${guests} ${lang === "es" ? "personas" : "guests"}\nTotal: ${formatCop(total)}`;
  return <>
    <PageHero eyebrow={t.brunch.eyebrow} title={t.brunch.title} lede={t.brunch.lede} video="/assets/kitchen-fry.mp4" className="brunch-hero" />
    <section className="advance-note"><span>48</span><div><strong>{t.brunch.notice}</strong><p>{lang === "es" ? "Nos da el tiempo justo para comprar, preparar y hacer que la mesa se sienta especial." : "It gives us time to shop, prepare and make the table feel special."}</p></div></section>
    <section className="brunch-builder section-pad"><div className="service-choice"><button className={service === "chef" ? "active" : ""} onClick={() => setService("chef")}><span>01</span><strong>{t.brunch.chef}</strong><small>{t.brunch.chefDesc}</small></button><button className={service === "delivery" ? "active" : ""} onClick={() => setService("delivery")}><span>02</span><strong>{t.brunch.delivery}</strong><small>{t.brunch.deliveryDesc}</small></button></div><div className="section-heading"><div><p className="eyebrow">{t.brunch.menu}</p><h2>{lang === "es" ? "Tres formas de quedarse en la mesa." : "Three reasons to stay at the table."}</h2></div></div><div className="tier-grid">{t.brunch.tiers.map((item, i: number) => <article className={tier === i ? "selected" : ""} key={item.name}><span>0{i + 1}</span><h3>{item.name}</h3><strong>{formatCop(item[service])}</strong><small>{t.brunch.person}</small><p>{item.desc}</p><button onClick={() => { setTier(i); document.getElementById("brunch-form")?.scrollIntoView(); }}>{t.brunch.select}<span>→</span></button></article>)}</div></section>
    <section className="order-module brunch-module" id="brunch-form"><div className="module-copy"><p className="eyebrow">{service === "chef" ? t.brunch.chef : t.brunch.delivery}</p><h2>{selected.name}</h2><p>{selected.desc}</p></div><form onSubmit={(e) => { e.preventDefault(); if (location) checkout(summary,lang,{location,note:summary,customer,items:[{id:"brunch-"+tier+"-"+service,qty:Math.max(4,guests)}],total}); }}><label>{t.brunch.date}<input required type="datetime-local" min={minAdvanceDate()} value={customer.date} onChange={e => setCustomer({ ...customer, date: e.target.value })} /></label><label>{t.brunch.guests}<input type="number" min="4" value={guests} onChange={e => setGuests(Number(e.target.value))} /></label><label>{t.brunch.address}<input required autoComplete="street-address" value={customer.address} onChange={e => setCustomer({ ...customer, address: e.target.value })} /></label><label>{lang === "es" ? "Tu nombre" : "Your name"}<input required autoComplete="name" value={customer.name} onChange={e => setCustomer({ ...customer, name: e.target.value })} /></label><label>WhatsApp<input required inputMode="tel" autoComplete="tel" value={customer.phone} onChange={e => setCustomer({ ...customer, phone: e.target.value })} /></label><label className="full-field">{t.brunch.message}<textarea rows={3} value={customer.message} onChange={e => setCustomer({ ...customer, message: e.target.value })} /></label><div className="full-field"><DeliveryLocationPicker lang={lang} value={location} onChange={setLocation} /></div><div className="module-total"><span>{lang === "es" ? "Total estimado" : "Estimated total"}</span><strong>{formatCop(total)}</strong></div><button className="pill whatsapp-order-button" type="submit" disabled={!location||rows['brunch-'+tier+'-'+service]?.active===false}>{lang === "es" ? "Enviar solicitud por WhatsApp" : "Send request on WhatsApp"}<span>↗</span></button></form></section>
  </>;
}

function About({ lang, t }: Localized) {
  return <><PageHero eyebrow={t.about.eyebrow} title={t.about.title} lede={t.about.p1} image="/assets/girl-crunch.jpg" className="about-hero" /><section className="about-body section-pad"><div className="about-number">01</div><div><p>{t.about.p2}</p><p>{t.about.p3}</p><blockquote>“{lang === "es" ? "Si se va a compartir, tiene que sentirse especial." : "If it is made to share, it should feel special."}”</blockquote></div><div className="about-images"><img src="/assets/pack-deditos-close.jpg" alt="Miss Crunch package" /><img src="/assets/empanadas-sauces.jpg" alt="Miss Crunch food" /></div></section></>;
}

function Contact({ lang, t }: Localized) {
  return <section className="contact-page"><div className="contact-copy"><p className="eyebrow">{t.contact.eyebrow}</p><h1>{t.contact.title}</h1><p>{t.contact.lede}</p><div className="contact-links"><a href="https://wa.me/573246402930" target="_blank" rel="noreferrer"><span>01</span><strong>{t.contact.whatsapp}</strong><small>+57 324 640 2930</small><b>↗</b></a><a href="https://www.instagram.com/misscrunch.co/" target="_blank" rel="noreferrer"><span>02</span><strong>{t.contact.instagram}</strong><small>@misscrunch.co</small><b>↗</b></a><a href="mailto:misscrunchctg@gmail.com"><span>03</span><strong>{t.contact.email}</strong><small>misscrunchctg@gmail.com</small><b>↗</b></a></div><div className="contact-hours"><strong>{t.contact.hours}</strong><p>{t.contact.hoursBody}</p></div></div><div className="contact-image"><img src="/assets/table-feast.jpg" alt="Miss Crunch table" /></div></section>;
}

function CartDrawer({ lang, t, open, close, cart, update }: Localized & {open:boolean,close:()=>void,cart:CartLine[],update:(id:string,qty:number)=>void}) {
  const {products}=useProducts();
  const [location, setLocation] = useState<DeliveryLocation | null>(null);
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "", neighborhood: "", deliveryTime: lang === "es" ? "Lo antes posible" : "As soon as possible", note: "" });
  const lines = cart.map((line: CartLine) => ({ ...line, product: products.find(p => p.id === line.id)! }));
  const hasSaturdaySpecials = lines.some((line) => line.product.category === "especiales");
  const subtotal = lines.reduce((sum: number, line) => sum + line.product.price * line.qty, 0);
  const fee = location ? deliveryFee(location.km) : 0;
  const total = subtotal + fee;
  const summary = `${lang === "es" ? "PEDIDO MISS CRUNCH" : "MISS CRUNCH ORDER"}\n\n${lang === "es" ? "CLIENTE" : "CUSTOMER"}\n${lang === "es" ? "Nombre" : "Name"}: ${customer.name}\nWhatsApp: ${customer.phone}\n${lang === "es" ? "Dirección" : "Address"}: ${customer.address}\n${lang === "es" ? "Barrio / edificio" : "Neighborhood / building"}: ${customer.neighborhood}\n${lang === "es" ? "Entrega" : "Delivery time"}: ${customer.deliveryTime}\n${lang === "es" ? "Ubicación" : "Location"}: ${location ? customerMapsLink(location) : "—"}\n${lang === "es" ? "Distancia" : "Distance"}: ${location ? `${location.km.toFixed(1)} km` : "—"}\n${lang === "es" ? "Indicaciones / alergias" : "Directions / allergies"}: ${customer.note || (lang === "es" ? "Ninguna" : "None")}\n\n${hasSaturdaySpecials ? (lang === "es" ? "IMPORTANTE: Hay especiales por encargo para entrega de sábado; confirmar fecha y disponibilidad.\n\n" : "NOTE: Saturday pre-order specials included; confirm delivery date and availability.\n\n") : ""}${lang === "es" ? "PRODUCTOS" : "ITEMS"}\n${lines.map((line) => `${line.qty}x ${line.product.name[lang]} — ${formatCop(line.product.price * line.qty)}`).join("\n")}\n\n${t.cart.subtotal}: ${formatCop(subtotal)}\n${t.cart.fee}: ${formatCop(fee)}\n${t.cart.total}: ${formatCop(total)}`;
  const updateCustomer = (key: keyof typeof customer, value: string) => setCustomer(current => ({ ...current, [key]: value }));
  return <><div className={`drawer-backdrop ${open ? "open" : ""}`} onClick={close} /><aside className={`cart-drawer ${open ? "open" : ""}`} aria-hidden={!open}><div className="drawer-head"><div><p className="eyebrow">Miss Crunch</p><h2>{t.cart.title}</h2></div><button onClick={close} aria-label="Close">×</button></div>{!lines.length ? <div className="empty-cart"><span>☀</span><p>{t.cart.empty}</p><a className="pill" href={route(lang, "shop")} onClick={close}>{t.cart.emptyCta}<span>→</span></a></div> : <><div className="cart-lines">{lines.map((line) => <article key={line.id}><img src={line.product.image} alt="" /><div><strong>{line.product.name[lang]}</strong><small>{line.product.units}</small><div className="qty"><button onClick={() => update(line.id, line.qty - 1)}>−</button><span>{line.qty}</span><button onClick={() => update(line.id, line.qty + 1)}>+</button></div></div><b>{formatCop(line.product.price * line.qty)}</b></article>)}</div><form className="checkout-form" onSubmit={(e) => { e.preventDefault(); if (location) checkout(summary,lang,{location,note:summary,customer,items:cart,total}); }}><div className="cart-totals">{hasSaturdaySpecials && <p role="note" className="special-cart-note">{lang === "es" ? "Los especiales se preparan por encargo y se entregan el sábado. Confirma la fecha de entrega por WhatsApp antes de pagar." : "Specials are pre-ordered for Saturday delivery. Confirm the date via WhatsApp before payment."}</p>}<p><span>{t.cart.subtotal}</span><strong>{formatCop(subtotal)}</strong></p><DeliveryLocationPicker lang={lang} value={location} onChange={setLocation} /><p><span>{t.cart.fee}</span><strong>{location ? formatCop(fee) : (lang === "es" ? "Calcula tu ubicación" : "Calculate location")}</strong></p><p className="grand-total"><span>{t.cart.total}</span><strong>{location ? formatCop(total) : formatCop(subtotal)}</strong></p></div><div className="checkout-fields"><label>{t.cart.name}<input required autoComplete="name" value={customer.name} onChange={e => updateCustomer("name", e.target.value)} /></label><label>{t.cart.phone}<input required inputMode="tel" autoComplete="tel" value={customer.phone} onChange={e => updateCustomer("phone", e.target.value)} /></label><label>{t.cart.address}<input required autoComplete="street-address" value={customer.address} onChange={e => updateCustomer("address", e.target.value)} /></label><label>{lang === "es" ? "Barrio, hotel o edificio" : "Neighborhood, hotel or building"}<input required value={customer.neighborhood} onChange={e => updateCustomer("neighborhood", e.target.value)} /></label><label>{lang === "es" ? "Hora preferida" : "Preferred time"}<select value={customer.deliveryTime} onChange={e => updateCustomer("deliveryTime", e.target.value)}><option>{lang === "es" ? "Lo antes posible" : "As soon as possible"}</option><option>10:00–12:00</option><option>12:00–14:00</option><option>14:00–16:00</option><option>16:00–18:00</option></select></label><label className="full-field">{t.cart.note}<textarea rows={2} value={customer.note} onChange={e => updateCustomer("note", e.target.value)} /></label></div><p className="payment-note">{location ? (lang === "es" ? "Al tocar el botón se abrirá WhatsApp con el pedido completo listo para enviar." : "Tap the button to open WhatsApp with the complete order ready to send.") : (lang === "es" ? "Usa tu ubicación para calcular automáticamente el domicilio antes de enviar." : "Use your location to calculate delivery automatically before sending.")}</p><button className="pill full-button whatsapp-order-button" type="submit" disabled={!location||lines.some(l=>!l.product.active)}>{lang === "es" ? "Enviar pedido por WhatsApp" : "Send order on WhatsApp"}<span>↗</span></button></form></>}</aside></>;
}

function Footer({ lang, t }: Localized) {
  return <footer><div className="footer-main"><div className="footer-brand"><img src="/assets/logo-light.png" alt="Miss Crunch" /><p>{t.footer.line}</p></div><div><strong>{t.nav.order}</strong><a href={route(lang, "shop")}>{t.nav.shop}</a><a href={route(lang, "specials")}>{t.nav.specials}</a><a href={route(lang, "cocina")}>{t.nav.cocina}</a><a href={route(lang, "brunch")}>{t.nav.brunch}</a></div><div><strong>Miss Crunch</strong><a href={route(lang, "about")}>{t.nav.about}</a><a href={route(lang, "survey")}>{lang === "es" ? "Encuesta" : "Survey"}</a><a href={route(lang, "contact")}>{t.nav.contact}</a><a href="https://www.instagram.com/misscrunch.co/" target="_blank" rel="noreferrer">Instagram</a></div><div className="footer-contact"><strong>{t.footer.delivery}</strong><a href="https://wa.me/573246402930">324 640 2930</a><a href="mailto:misscrunchctg@gmail.com">misscrunchctg@gmail.com</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {t.footer.rights}</span><span>Cartagena, Colombia ☀</span></div></footer>;
}

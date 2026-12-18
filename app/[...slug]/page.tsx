import { Metadata } from "next";
import SiteApp from "../SiteApp";
import type { Page } from "../SiteApp";
import type { Lang } from "../../lib/content";
import { meals } from "../../lib/cocina";

const simplePages: Record<string, Page> = { shop: "shop", specials: "specials", cocina: "cocina", "build-box": "cocina-build", meals: "meals", proteins: "proteins", "villa-meal-planning": "villa-planning", "how-it-works": "how-it-works", recipes: "recipes", faq: "faq", brunch: "brunch", about: "about", survey: "survey", contact: "contact" };

function resolve(slug: string[]) {
  const lang: Lang = slug[0] === "en" ? "en" : "es";
  const parts = lang === "en" ? slug.slice(1) : slug;
  const raw = parts[0] || "home";
  if (raw === "meals" && parts[1]) return { lang, page: "meal" as Page, mealId: parts[1] };
  return { lang, page: simplePages[raw] || "home", mealId: undefined };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const { lang, page, mealId } = resolve(slug);
  const titles: Record<Page, { es: string; en: string }> = {
    home: { es: "Miss Crunch | Fritos a domicilio en Cartagena", en: "Miss Crunch | Fritos Food Delivery in Cartagena" },
    shop: { es: "Menú de fritos a domicilio en Cartagena | Miss Crunch", en: "Cartagena Fritos Delivery Menu | Miss Crunch" },
    specials: { es: "Hallacas y pasteles en Cartagena | Miss Crunch", en: "Hallacas & Pasteles in Cartagena | Miss Crunch" },
    cocina: { es: "Meal kits para villas en Cartagena | Miss Crunch Cocina", en: "Cartagena Villa Meal Kits | Miss Crunch Cocina" },
    "cocina-build": { es: "Arma tu caja de comida en Cartagena | Miss Crunch Cocina", en: "Build a Cartagena Meal Kit | Miss Crunch Cocina" },
    meals: { es: "12 comidas listas para cocinar | Miss Crunch Cocina", en: "12 Ready-to-Cook Meals | Miss Crunch Cocina" },
    meal: { es: "Meal kit en Cartagena | Miss Crunch Cocina", en: "Cartagena Meal Kit | Miss Crunch Cocina" },
    proteins: { es: "Proteínas marinadas en Cartagena | Miss Crunch Cocina", en: "Marinated Proteins in Cartagena | Miss Crunch Cocina" },
    "villa-planning": { es: "Plan de comidas para villas en Cartagena | Miss Crunch Cocina", en: "Cartagena Villa Meal Planning | Miss Crunch Cocina" },
    "how-it-works": { es: "Cómo funciona Miss Crunch Cocina", en: "How Miss Crunch Cocina Works" },
    recipes: { es: "Mis recetas | Miss Crunch Cocina", en: "My Recipes | Miss Crunch Cocina" },
    faq: { es: "Preguntas frecuentes | Miss Crunch Cocina", en: "FAQ | Miss Crunch Cocina" },
    brunch: { es: "Chef de brunch privado en Cartagena | Miss Crunch", en: "Private Brunch Chef in Cartagena | Miss Crunch" },
    about: { es: "Nuestra historia | Miss Crunch Cartagena", en: "Our Story | Miss Crunch Cartagena" },
    survey: { es: "Encuesta de degustación | Miss Crunch Cartagena", en: "Tasting Survey | Miss Crunch Cartagena" },
    contact: { es: "Contacto y pedidos | Miss Crunch Cartagena", en: "Contact & Orders | Miss Crunch Cartagena" }
  };
  const meal = mealId ? meals.find(item => item.id === mealId) : undefined;
  const title = meal ? `${meal.name[lang]} | Miss Crunch Cocina Cartagena` : titles[page][lang];
  const routePath = meal ? `/meals/${meal.id}` : ({ home: "", shop: "/shop", specials: "/specials", cocina: "/cocina", "cocina-build": "/build-box", meals: "/meals", meal: "/meals", proteins: "/proteins", "villa-planning": "/villa-meal-planning", "how-it-works": "/how-it-works", recipes: "/recipes", faq: "/faq", brunch: "/brunch", about: "/about", survey: "/survey", contact: "/contact" } as Record<Page, string>)[page];
  return { title, description: lang === "es" ? "Meal kits, proteínas marinadas y planeación de comidas para casas y villas en Cartagena." : "Meal kits, marinated proteins and villa meal planning delivered across Cartagena.", alternates: { canonical: lang === "es" ? (routePath || "/") : `/en${routePath}`, languages: { "es-CO": routePath || "/", en: `/en${routePath}` } } };
}

export default async function RoutedPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const { lang, page, mealId } = resolve(slug);
  return <SiteApp lang={lang} page={page} mealId={mealId} />;
}

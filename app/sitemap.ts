import type { MetadataRoute } from "next";
import { meals } from "../lib/cocina";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://misscrunch.vercel.app";
  const paths = ["", "/shop", "/specials", "/cocina", "/build-box", "/meals", "/proteins", "/villa-meal-planning", "/how-it-works", "/recipes", "/faq", "/brunch", "/about", "/contact"];
  const bilingual = paths.flatMap(route => [route, `/en${route}`]);
  const mealPaths = meals.flatMap(meal => [`/meals/${meal.id}`, `/en/meals/${meal.id}`]);
  return [...bilingual, ...mealPaths].map((route, index) => ({ url: `${base}${route}`, changeFrequency: index < 8 ? "weekly" : "monthly", priority: route === "" ? 1 : route.includes("meals") || route.includes("shop") ? .9 : .7 }));
}

import type { Lang } from "./content";

export type CocinaMode = "home" | "villa";
export type MealCategory = "chicken" | "beef" | "pork" | "vegetarian" | "brunch";
export type Meal = {
  id: string;
  index: number;
  name: Record<Lang, string>;
  description: Record<Lang, string>;
  category: MealCategory;
  tags: string[];
  protein: Record<Lang, string>;
  time: number;
  difficulty: Record<Lang, string>;
  equipment: Record<Lang, string[]>;
  allergens: Record<Lang, string[]>;
  spice: number;
  image: string;
  included: Record<Lang, string[]>;
};

const bi = (es: string, en: string) => ({ es, en });
const list = (es: string[], en: string[]) => ({ es, en });

export const defaultPricing = {childRatio:60};

export const meals: Meal[] = [
  {
    id: "shawarma-chicken-bowl", index: 1, name: bi("Bowl de Pollo Shawarma", "Shawarma Chicken Bowl"),
    description: bi("Pollo shawarma jugoso con arroz, ensalada fresca, cebolla encurtida, crunch de plátano y Shawarma Blanco.", "Juicy shawarma chicken with rice, fresh salad, pickled onions, plantain crunch and creamy Shawarma Blanco."),
    category: "chicken", tags: ["no-oven", "under-40"], protein: bi("Pollo", "Chicken"), time: 38, difficulty: bi("Fácil", "Easy"), equipment: list(["Estufa", "Sartén"], ["Stove", "Pan"]), allergens: list(["Lácteos", "Ajonjolí"], ["Dairy", "Sesame"]), spice: 1, image: "/assets/cocina/meal-01-shawarma.jpg",
    included: list(["700–800 g de pollo marinado", "Arroz o quinoa", "Pepino, tomate y hojas verdes", "Cebolla encurtida", "Platanitos, limones y Shawarma Blanco"], ["700–800 g marinated chicken", "Rice or quinoa", "Cucumber, tomato and greens", "Pickled onions", "Plantain chips, limes and Shawarma Blanco"]),
  },
  {
    id: "shish-tawook-grill", index: 2, name: bi("Pollo Shish Tawook a la Parrilla", "Shish Tawook Cartagena Grill Box"),
    description: bi("Pollo de ajo y limón con arroz sazonado, vegetales a la parrilla, arepitas y Crema Bahía.", "Garlic-lemon chicken with seasoned rice, grilled vegetables, mini arepas and coastal Crema Bahía."),
    category: "chicken", tags: ["grill"], protein: bi("Pollo", "Chicken"), time: 40, difficulty: bi("Fácil", "Easy"), equipment: list(["Parrilla o sartén", "Estufa"], ["Grill or pan", "Stove"]), allergens: list(["Lácteos", "Gluten opcional"], ["Dairy", "Optional gluten"]), spice: 1, image: "/assets/cocina/meal-02-tawook.jpg",
    included: list(["800 g de pollo ajo-limón", "Arroz sazonado", "Pimentones y cebolla", "Pita o mini arepas", "Ensalada de pepino, Crema Bahía y limón"], ["800 g garlic-lemon chicken", "Seasoned rice", "Peppers and onions", "Pita or mini arepas", "Cucumber salad, Crema Bahía and lime"]),
  },
  {
    id: "ajo-naranja-wings", index: 3, name: bi("Alitas Ajo Naranja con Patacones", "Ajo Naranja Wings & Patacones"),
    description: bi("Alitas crujientes de ajo y naranja con patacones, ensalada cítrica y salsa insignia Ajo Naranja Costeño.", "Crispy citrus-garlic wings with patacones, citrus slaw and flagship Ajo Naranja Costeño."),
    category: "chicken", tags: ["shareable"], protein: bi("Pollo", "Chicken"), time: 45, difficulty: bi("Fácil", "Easy"), equipment: list(["Air fryer u horno", "Sartén"], ["Air fryer or oven", "Pan"]), allergens: list(["Ninguno principal"], ["No major allergens"]), spice: 2, image: "/assets/cocina/meal-03-wings.jpg",
    included: list(["1,5–1,8 kg de alitas", "Mezcla para crocancia", "Plátano verde o patacones", "Ensalada de repollo cítrica", "Ajo Naranja, cilantro y limón"], ["1.5–1.8 kg chicken wings", "Crisping mix", "Green plantains or patacones", "Citrus cabbage slaw", "Ajo Naranja, cilantro and lime"]),
  },
  {
    id: "creamy-chicken-pan-pockets", index: 4, name: bi("Bolsillos de Pollo Cremoso", "Creamy Herb Chicken PAN Pockets"),
    description: bi("Bolsillos crujientes de maíz rellenos de pollo cremoso con hierbas, ensalada fresca y dos salsas.", "Crispy corn pockets filled with creamy herb chicken, fresh salad and two dipping sauces."),
    category: "chicken", tags: ["under-30", "no-oven"], protein: bi("Pollo", "Chicken"), time: 25, difficulty: bi("Muy fácil", "Very easy"), equipment: list(["Air fryer o sartén"], ["Air fryer or pan"]), allergens: list(["Lácteos"], ["Dairy"]), spice: 1, image: "/assets/cocina/meal-04-pockets.jpg",
    included: list(["12 bolsillos sin cocinar", "Ensalada mixta", "Vinagreta cítrica", "Ajo Naranja", "Shawarma Blanco o Crema Bahía"], ["12 uncooked pockets", "Mixed salad", "Citrus vinaigrette", "Ajo Naranja", "Shawarma Blanco or Crema Bahía"]),
  },
  {
    id: "steak-chorizo-tacos", index: 5, name: bi("Noche de Tacos de Carne y Chorizo", "Chimichurri Steak & Chorizo Taco Night"),
    description: bi("Carne de parrilla y chorizo colombiano con tortillas, cebolla asada, queso costeño y Chimichurri.", "Grilled steak and Colombian chorizo with tortillas, grilled onions, queso costeño and Chimichurri."),
    category: "beef", tags: ["grill", "group"], protein: bi("Res + chorizo", "Beef + chorizo"), time: 45, difficulty: bi("Media", "Medium"), equipment: list(["Parrilla o sartén"], ["Grill or pan"]), allergens: list(["Lácteos"], ["Dairy"]), spice: 2, image: "/assets/cocina/meal-05-tacos.jpg",
    included: list(["700–800 g de carne marinada", "400–500 g de chorizo", "Tortillas de maíz", "Queso, cebollas y cilantro", "Limón y Chimichurri"], ["700–800 g marinated steak", "400–500 g chorizo", "Corn tortillas", "Cheese, onions and cilantro", "Lime and Chimichurri"]),
  },
  {
    id: "chimichurri-steak-dinner", index: 6, name: bi("Cena de Punta de Anca con Chimichurri", "Chimichurri Steak Parrilla Dinner"),
    description: bi("Punta de anca marinada con papa o yuca crocante, vegetales asados, ensalada de aguacate y hierbas frescas.", "Chimichurri steak with crispy potato or yuca, grilled vegetables, avocado salad and fresh herbs."),
    category: "beef", tags: ["grill", "premium"], protein: bi("Res premium", "Premium beef"), time: 55, difficulty: bi("Media", "Medium"), equipment: list(["Parrilla", "Horno o air fryer"], ["Grill", "Oven or air fryer"]), allergens: list(["Ninguno principal"], ["No major allergens"]), spice: 1, image: "/assets/cocina/meal-06-steak.jpg",
    included: list(["900 g de carne premium", "Papa baby o yuca", "Vegetales de parrilla", "Ensalada de aguacate", "Chimichurri separado, sal y limón"], ["900 g premium steak", "Baby potato or yuca", "Grill vegetables", "Avocado salad", "Separated Chimichurri, salt and lime"]),
  },
  {
    id: "cochinita-pibil-tacos", index: 7, name: bi("Tacos de Cochinita Pibil", "Pressure Cooker Cochinita Pibil Tacos"),
    description: bi("Cerdo desmechado en achiote y cítricos con cebolla encurtida, tortillas, cilantro, limón y Ajo Naranja.", "Achiote-citrus pulled pork with pickled onions, tortillas, cilantro, lime and Ajo Naranja."),
    category: "pork", tags: ["pressure-cooker", "group"], protein: bi("Cerdo", "Pork"), time: 95, difficulty: bi("Media", "Medium"), equipment: list(["Olla a presión o convencional"], ["Pressure or conventional pot"]), allergens: list(["Ninguno principal"], ["No major allergens"]), spice: 2, image: "/assets/cocina/meal-07-cochinita.jpg",
    included: list(["1,1–1,2 kg de cerdo marinado", "Cebolla, laurel y caldo medido", "Tortillas de maíz", "Cebolla encurtida y cilantro", "Limón y Ajo Naranja"], ["1.1–1.2 kg marinated pork", "Onion, bay and measured stock", "Corn tortillas", "Pickled onion and cilantro", "Lime and Ajo Naranja"]),
  },
  {
    id: "ajo-naranja-pork", index: 8, name: bi("Cerdo Ajo Naranja con Arroz con Coco", "Ajo Naranja Pork with Coconut Rice"),
    description: bi("Cerdo cítrico con arroz con coco cartagenero, ensalada de piña y repollo y vegetales dorados.", "Citrus-garlic pork with Cartagena coconut rice, pineapple slaw and charred vegetables."),
    category: "pork", tags: ["under-45", "no-oven"], protein: bi("Cerdo", "Pork"), time: 42, difficulty: bi("Fácil", "Easy"), equipment: list(["Estufa", "Sartén o parrilla"], ["Stove", "Pan or grill"]), allergens: list(["Coco"], ["Coconut"]), spice: 1, image: "/assets/cocina/meal-08-pork.jpg",
    included: list(["850–900 g de cerdo marinado", "Kit de arroz con coco", "Ensalada de piña y repollo", "Vegetales de temporada", "Ajo Naranja fresco, limón y hierbas"], ["850–900 g marinated pork", "Coconut rice kit", "Pineapple slaw", "Seasonal vegetables", "Fresh Ajo Naranja, lime and herbs"]),
  },
  {
    id: "plantain-nacho-feast", index: 9, name: bi("Nachos Cartageneros de Plátano", "Cartagena Plantain Nacho Feast"),
    description: bi("Platanitos o mini patacones con carne, chorizo, queso, aguacate, pico de gallo y las tres salsas.", "Plantain chips or mini patacones layered with steak, chorizo, cheese, avocado, pico and all three sauces."),
    category: "beef", tags: ["shareable", "party"], protein: bi("Res + chorizo", "Beef + chorizo"), time: 42, difficulty: bi("Fácil", "Easy"), equipment: list(["Parrilla o sartén", "Horno"], ["Grill or pan", "Oven"]), allergens: list(["Lácteos"], ["Dairy"]), spice: 2, image: "/assets/cocina/meal-09-nachos.jpg",
    included: list(["Platanitos o patacones", "500 g de carne marinada", "300 g de chorizo", "Dos quesos, pico, aguacate y cebolla", "Ajo Naranja, Shawarma Blanco y Chimichurri"], ["Plantain chips or patacones", "500 g marinated steak", "300 g chorizo", "Two cheeses, pico, avocado and onion", "Ajo Naranja, Shawarma Blanco and Chimichurri"]),
  },
  {
    id: "chicken-waffles", index: 10, name: bi("Pollo Crocante con Waffles", "Miss Crunch Chicken & Waffles"),
    description: bi("Pollo crocante, waffles, mantequilla cítrica de maple, fruta tropical y Ajo Naranja opcional.", "Crunchy chicken, waffles, citrus-maple butter, tropical fruit and optional Ajo Naranja."),
    category: "brunch", tags: ["brunch", "visual-hero"], protein: bi("Pollo", "Chicken"), time: 40, difficulty: bi("Media", "Medium"), equipment: list(["Air fryer, horno o sartén", "Tostadora o waflera"], ["Air fryer, oven or pan", "Toaster or waffle iron"]), allergens: list(["Gluten", "Huevo", "Lácteos"], ["Gluten", "Egg", "Dairy"]), spice: 1, image: "/assets/cocina/meal-10-waffles.jpg",
    included: list(["600–700 g de pollo sazonado", "Empanizado numerado", "Waffles o mezcla", "Mantequilla, miel/maple y cítricos", "Fruta y salsas opcionales"], ["600–700 g seasoned chicken", "Numbered coating", "Waffles or batter", "Butter, syrup/honey and citrus", "Fruit and optional sauces"]),
  },
  {
    id: "colombian-breakfast", index: 11, name: bi("Desayuno Colombiano Deluxe", "Colombian Breakfast Deluxe"),
    description: bi("Arepas, huevos, chorizo o carne desmechada, hogao, aguacate, queso costeño y fruta tropical.", "Arepas, eggs, chorizo or shredded beef, hogao, avocado, queso costeño and tropical fruit."),
    category: "brunch", tags: ["brunch", "local", "no-oven"], protein: bi("Chorizo o res", "Chorizo or beef"), time: 35, difficulty: bi("Fácil", "Easy"), equipment: list(["Estufa", "Sartén"], ["Stove", "Pan"]), allergens: list(["Huevo", "Lácteos"], ["Egg", "Dairy"]), spice: 1, image: "/assets/cocina/meal-11-breakfast.jpg",
    included: list(["Arepas", "6–8 huevos", "Chorizo o carne desmechada", "Kit de hogao, aguacate y queso", "Fruta tropical y salsa"], ["Arepas", "6–8 eggs", "Chorizo or shredded beef", "Hogao kit, avocado and cheese", "Tropical fruit and sauce"]),
  },
  {
    id: "vegan-chicitos-bowl", index: 12, name: bi("Bowl Caribeño de Chicitos Veganos", "Vegan Chicitos Caribbean Bowl"),
    description: bi("Bocados de papa con champiñón y lenteja, arroz con coco, ensalada fresca, cebolla encurtida y salsa vegana.", "Crispy potato bites with mushroom and lentil, coconut rice, fresh salad, pickled onion and vegan sauce."),
    category: "vegetarian", tags: ["vegan", "inclusive"], protein: bi("Vegano", "Vegan"), time: 38, difficulty: bi("Fácil", "Easy"), equipment: list(["Air fryer o sartén", "Estufa"], ["Air fryer or pan", "Stove"]), allergens: list(["Coco", "Hongos"], ["Coconut", "Mushrooms"]), spice: 1, image: "/assets/cocina/meal-12-vegan.jpg",
    included: list(["16–20 Chicitos sin cocinar", "Kit de arroz con coco", "Ensalada de pepino y tomate", "Cebolla encurtida y platanitos", "Chimichurri/Ajo Naranja vegano y limón"], ["16–20 uncooked Chicitos", "Coconut rice kit", "Cucumber-tomato salad", "Pickled onion and plantain chips", "Vegan Chimichurri/Ajo Naranja and lime"]),
  }
];

export const proteins = [
  { id: "shawarma-chicken", name: bi("Pollo Shawarma", "Shawarma Chicken"), marinade: "Shawarma Blanco", priceKg: 39000, servesKg: 5, method: bi("Sartén o parrilla", "Pan or grill"), image: "/assets/cocina/protein-shawarma.jpg" },
  { id: "shish-tawook", name: bi("Pollo Shish Tawook", "Shish Tawook Chicken"), marinade: "Ajo · limón · especias", priceKg: 40000, servesKg: 5, method: bi("Parrilla", "Grill"), image: "/assets/cocina/protein-tawook.jpg" },
  { id: "ajo-wings", name: bi("Alitas Ajo Naranja", "Ajo Naranja Wings"), marinade: "Ajo Naranja Costeño", priceKg: 31000, servesKg: 3, method: bi("Air fryer u horno", "Air fryer or oven"), image: "/assets/cocina/protein-wings.jpg" },
  { id: "chimichurri-steak", name: bi("Carne Chimichurri", "Chimichurri Steak"), marinade: "Chimichurri", priceKg: 82000, servesKg: 5, method: bi("Parrilla o sartén", "Grill or pan"), image: "/assets/cocina/protein-steak.jpg" },
  { id: "parrilla-pack", name: bi("Pack Carne + Chorizo", "Steak & Chorizo Parrilla Pack"), marinade: "Chimichurri", priceKg: 74000, servesKg: 5, method: bi("Parrilla", "Grill"), image: "/assets/cocina/protein-parrilla.jpg" },
  { id: "cochinita", name: bi("Cerdo Cochinita Pibil", "Cochinita Pibil Pork"), marinade: "Achiote · cítricos", priceKg: 41000, servesKg: 5, method: bi("Olla a presión", "Pressure cooker"), image: "/assets/cocina/protein-cochinita.jpg" },
  { id: "ajo-pork", name: bi("Cerdo Ajo Naranja", "Ajo Naranja Pork"), marinade: "Ajo Naranja Costeño", priceKg: 43000, servesKg: 5, method: bi("Sartén o parrilla", "Pan or grill"), image: "/assets/cocina/protein-pork.jpg" }
];

import rates from "./rates.json";
export function calculateMeal(meal:Meal,adults:number,children:number,mode:CocinaMode,pricing=defaultPricing){
 const total=(rates as Record<string,Record<string,number[]>>)[meal.id][adults][children]
 return {total,perPerson:Math.round(total/(adults+children*pricing.childRatio/100))}
}
export function fromPrice(meal:Meal){return calculateMeal(meal,4,0,"home").perPerson}

export type Lang = "es" | "en";
export type Product = {
  id: string;
  category: "deditos" | "hojaldre" | "maiz" | "papitas" | "carimanolas" | "especiales";
  name: { es: string; en: string };
  subtitle: { es: string; en: string };
  description: { es: string; en: string };
  price: number;
  units: string;
  image: string;
  gallery: string[];
  pairing: { es: string; en: string };
  badge?: { es: string; en: string };
};

const n = (es: string, en: string) => ({ es, en });

// Shared Saturday pricing: the Shop and Saturday reservations must always agree.
export const saturdayPrices = { hallacas: 70000, pasteles: 85000, arabes: 35000 } as const;

export const products: Product[] = [
  {
    id: "hallacas", category: "especiales", name: n("Hallacas", "Hallacas"),
    subtitle: n("Tradición envuelta en hoja", "Leaf-wrapped tradition"),
    description: n("Hallacas artesanales de masa suave y relleno generoso, envueltas en hoja. Pedido por tanda para entrega los sábados; reserva hasta el jueves.", "Handmade hallacas with soft masa and a generous filling, wrapped in leaves. Saturday batches by pre-order; reserve by Thursday."),
    price: saturdayPrices.hallacas, units: "10 und", image: "/assets/hallacas-basket.jpg",
    gallery: ["/assets/hallacas-basket.jpg", "/assets/hallacas-close.jpg", "/assets/hallacas.jpg"],
    pairing: n("Acompáñalas con nuestros pasteles de sábado.", "Pair with our Saturday pasteles."),
    badge: n("Solo por encargo", "Pre-order only")
  },
  {
    id: "empanadas-arabes", category: "especiales", name: n("Empanadas Árabes", "Arabic-style empanadas"),
    subtitle: n("Hechas a mano, perfectas para compartir", "Handcrafted and made for sharing"),
    description: n("Empanadas artesanales de inspiración árabe, con masa delicada y relleno sazonado. Disponibles por pedido anticipado para las tandas de sábado.", "Handcrafted Arabic-style empanadas with tender pastry and a seasoned filling. Available by pre-order for Saturday batches."),
    price: saturdayPrices.arabes, units: "1 paquete", image: "/assets/products/empanadas-arabes-cocidas.webp",
    gallery: ["/assets/products/empanadas-arabes-cocidas.webp", "/assets/products/empanadas-arabes-empaque.webp", "/assets/products/empanadas-arabes-crudas-bandeja.webp", "/assets/products/empanadas-arabes-crudas-detalle.webp", "/assets/products/empanadas-arabes-crudas-variedad.webp"],
    pairing: n("Pide también hallacas para compartir en familia.", "Add hallacas for a family-style spread."),
    badge: n("Nuevas · por encargo", "New · pre-order")
  },
  {
    id: "dedito-queso", category: "deditos", name: n("Deditos de queso", "Cheese deditos"),
    subtitle: n("El clásico que nunca alcanza", "The classic that always disappears"),
    description: n("Masa suave, centro generoso de queso y ese dorado que suena antes del primer bocado. Llegan congelados y listos para freír.", "Soft pastry, a generous cheese center, and a golden crust you can hear before the first bite. Delivered frozen and ready to fry."),
    price: 32000, units: "20 und", image: "/assets/products/package-deditos-bocadillo.jpg", gallery: ["/assets/products/package-deditos-bocadillo.jpg", "/assets/products/deditos-queso-cooked.jpg", "/assets/deditos-fried.jpg"],
    pairing: n("Súmale salsa de ajo y una tanda de empanadas de pollo.", "Add garlic sauce and a batch of chicken empanadas."), badge: n("Más pedido", "Most ordered")
  },
  {
    id: "dedito-bocadillo", category: "deditos", name: n("Deditos de queso + bocadillo", "Cheese + guava deditos"),
    subtitle: n("Dulce, salado y peligrosamente repetible", "Sweet, salty and dangerously repeatable"),
    description: n("Queso derretido y bocadillo de guayaba dentro de nuestra masa casera. El punto exacto entre postre y pasaboca.", "Melted cheese and guava paste inside our homemade pastry. Exactly halfway between dessert and snack."),
    price: 32000, units: "20 und", image: "/assets/products/package-deditos-bocadillo.jpg", gallery: ["/assets/products/package-deditos-bocadillo.jpg", "/assets/deditos-bocadillo.jpg", "/assets/cocina-pack-alt.jpg"],
    pairing: n("Pruébalos con café frío o una limonada de coco.", "Try them with cold coffee or coconut lemonade."), badge: n("Dulce + salado", "Sweet + salty")
  },
  {
    id: "hojaldre-pollo", category: "hojaldre", name: n("Empanadas de hojaldre · pollo", "Puff-pastry empanadas · chicken"),
    subtitle: n("Capas crocantes, relleno jugoso", "Flaky layers, juicy filling"),
    description: n("Hojaldre ligero por fuera, pollo sazonado en casa por dentro. Una bandeja fácil para reuniones, visitas o antojos serios.", "Light puff pastry outside, home-seasoned chicken inside. An easy tray for gatherings, guests or serious cravings."),
    price: 34000, units: "15 und", image: "/assets/products/package-empanadas-hojaldre-real.png", gallery: ["/assets/products/package-empanadas-hojaldre-real.png", "/assets/products/hojaldre-cooked.jpg", "/assets/products/hojaldre-cooked-close.jpg"],
    pairing: n("Combina con deditos de queso y salsa picante de la casa.", "Pair with cheese deditos and house hot sauce.")
  },
  {
    id: "hojaldre-carne", category: "hojaldre", name: n("Empanadas de hojaldre · carne", "Puff-pastry empanadas · beef"),
    subtitle: n("La bandeja que abre la conversación", "The tray that starts the conversation"),
    description: n("Carne bien sazonada envuelta en un hojaldre liviano y crujiente. Hechas para servir calientes y compartir sin ceremonia.", "Well-seasoned beef wrapped in light, crisp puff pastry. Made to serve hot and share without ceremony."),
    price: 34000, units: "15 und", image: "/assets/products/package-empanadas-hojaldre-real.png", gallery: ["/assets/products/package-empanadas-hojaldre-real.png", "/assets/products/hojaldre-cooked-close.jpg", "/assets/products/hojaldre-cooked.jpg"],
    pairing: n("Pide también papitas rellenas para una mesa bien costeña.", "Add stuffed potatoes for a properly coastal spread.")
  },
  {
    id: "hojaldre-hawaiana", category: "hojaldre", name: n("Empanadas de hojaldre · hawaiana", "Puff-pastry empanadas · Hawaiian"),
    subtitle: n("Jamón, queso y un toque tropical", "Ham, cheese and a tropical touch"),
    description: n("Una combinación familiar envuelta en hojaldre dorado. Cremosa, suave y perfecta para los que siempre buscan algo distinto.", "A familiar combination wrapped in golden puff pastry. Creamy, soft and perfect for anyone after something different."),
    price: 34000, units: "15 und", image: "/assets/products/package-empanadas-hojaldre-real.png", gallery: ["/assets/products/package-empanadas-hojaldre-real.png", "/assets/products/hojaldre-cooked.jpg", "/assets/products/hojaldre-cooked-close.jpg"],
    pairing: n("Queda perfecta junto a los deditos con bocadillo.", "Perfect beside our cheese and guava deditos.")
  },
  {
    id: "hojaldre-maiz", category: "hojaldre", name: n("Empanadas de hojaldre · queso y maíz", "Puff-pastry empanadas · cheese & corn"),
    subtitle: n("Cremosas por dentro", "Creamy on the inside"),
    description: n("Queso y maíz dulce en hojaldre crocante. Una opción sin carne que no se siente como compromiso.", "Cheese and sweet corn in crisp puff pastry. A meat-free option that never feels like a compromise."),
    price: 34000, units: "15 und", image: "/assets/products/package-empanadas-hojaldre-real.png", gallery: ["/assets/products/package-empanadas-hojaldre-real.png", "/assets/products/hojaldre-cooked-close.jpg", "/assets/products/hojaldre-cooked.jpg"],
    pairing: n("Añade una salsa de ajo y limonada natural.", "Add garlic sauce and fresh lemonade.")
  },
  {
    id: "hojaldre-espinaca", category: "hojaldre", name: n("Empanadas de hojaldre · queso y espinaca", "Puff-pastry empanadas · cheese & spinach"),
    subtitle: n("El lado verde del crunch", "The greener side of crunch"),
    description: n("Relleno cremoso de queso y espinaca, envuelto en capas de hojaldre. Delicadas, doradas y muy fáciles de querer.", "Creamy cheese and spinach wrapped in flaky pastry. Delicate, golden and very easy to love."),
    price: 34000, units: "15 und", image: "/assets/products/package-empanadas-hojaldre-real.png", gallery: ["/assets/products/package-empanadas-hojaldre-real.png", "/assets/products/hojaldre-cooked.jpg", "/assets/products/hojaldre-cooked-close.jpg"],
    pairing: n("Mézclalas con las de queso y maíz para una bandeja vegetariana.", "Mix with cheese and corn for a vegetarian tray.")
  },
  {
    id: "maiz-pollo", category: "maiz", name: n("Empanadas de maíz · pollo", "Corn empanadas · chicken"),
    subtitle: n("Costeñas de corazón", "Coastal at heart"),
    description: n("Masa de maíz con buen crunch y pollo casero. Ese sabor de fritos cartageneros que siempre encuentra espacio en la mesa.", "Crunchy corn dough and homestyle chicken. The flavor of Cartagena fritos that always finds room at the table."),
    price: 32000, units: "15 und", image: "/assets/products/package-empanadas-maiz.jpg", gallery: ["/assets/products/package-empanadas-maiz.jpg", "/assets/products/empanadas-maiz-package-close.jpg", "/assets/products/maiz-cooked.jpg", "/assets/table-feast.jpg"],
    pairing: n("Pide dos sabores y arma tu propia ruta de fritos.", "Order two flavors and build your own fritos flight."), badge: n("Sabor costeño", "Coastal favorite")
  },
  {
    id: "maiz-carne", category: "maiz", name: n("Empanadas de maíz · carne", "Corn empanadas · beef"),
    subtitle: n("La de toda la vida, bien hecha", "The forever favorite, done right"),
    description: n("Masa de maíz dorada con carne sazonada. Sin complicaciones: solo una empanada muy buena pidiendo salsa.", "Golden corn dough with seasoned beef. No complications: just a very good empanada asking for sauce."),
    price: 32000, units: "15 und", image: "/assets/products/package-empanadas-maiz.jpg", gallery: ["/assets/products/package-empanadas-maiz.jpg", "/assets/products/empanadas-maiz-package-close.jpg", "/assets/products/maiz-cooked.jpg", "/assets/table-feast.jpg"],
    pairing: n("Acompaña con carimañolas y suero costeño.", "Pair with carimañolas and coastal sour cream.")
  },
  {
    id: "maiz-queso", category: "maiz", name: n("Empanadas de maíz · queso", "Corn empanadas · cheese"),
    subtitle: n("Crocante afuera, suave adentro", "Crisp outside, soft inside"),
    description: n("Masa de maíz y centro de queso. Simple, reconfortante y lista para ganar fans de todas las edades.", "Corn dough with a cheese center. Simple, comforting and ready to win fans of every age."),
    price: 32000, units: "15 und", image: "/assets/products/package-empanadas-maiz.jpg", gallery: ["/assets/products/package-empanadas-maiz.jpg", "/assets/products/empanadas-maiz-package-close.jpg", "/assets/products/maiz-cooked.jpg", "/assets/table-feast.jpg"],
    pairing: n("Sírvelas con ají suave y jugo de corozo.", "Serve with mild ají and corozo juice.")
  },
  {
    id: "papita-carne", category: "papitas", name: n("Papitas rellenas de carne", "Beef stuffed potatoes"),
    subtitle: n("Doradas, suaves y muy rellenas", "Golden, soft and generously filled"),
    description: n("Papa suave alrededor de un centro de carne sazonada, con una capa exterior que queda perfectamente dorada.", "Soft potato around a seasoned beef center with an exterior that fries perfectly golden."),
    price: 32000, units: "15 und", image: "/assets/products/package-papitas-carne.jpg", gallery: ["/assets/products/package-papitas-carne.jpg", "/assets/products/papitas-package-close.jpg", "/assets/products/papitas-trays.jpg", "/assets/products/papitas-tray-side.jpg", "/assets/products/papitas-close-up.jpg", "/assets/products/papitas-cooked.jpg", "/assets/products/papitas-filling-close.jpg", "/assets/products/papitas-cut-open.jpg"],
    pairing: n("Suma empanadas de maíz y ya tienes una mesa completa.", "Add corn empanadas and your table is complete."), badge: n("Bien rellenas", "Generously filled")
  },
  {
    id: "carimanola-carne", category: "carimanolas", name: n("Carimañolas de carne", "Beef carimañolas"),
    subtitle: n("Yuca, carne y Cartagena", "Cassava, beef and Cartagena"),
    description: n("Masa suave de yuca con centro de carne y exterior dorado. Un clásico costeño, hecho con el toque de Miss Crunch.", "Soft cassava dough with a beef center and golden shell. A coastal classic with the Miss Crunch touch."),
    price: 34500, units: "15 und", image: "/assets/products/package-carimanolas-carne.jpg", gallery: ["/assets/products/package-carimanolas-carne.jpg", "/assets/table-feast.jpg"],
    pairing: n("Sírvelas con suero costeño y ají de la casa.", "Serve with coastal sour cream and house ají."), badge: n("Hero costeño", "Coastal hero")
  }
];

export const formatCop = (value: number) => `$${new Intl.NumberFormat("es-CO").format(value)}`;
export const deliveryFee = (km: number) => 7000 + (km > 2.5 ? Math.ceil((km - 2.5) / 1.8) * 2430 : 0);

export const copy = {
  es: {
    nav: { home: "Inicio", shop: "Menú", specials: "Sábados", cocina: "Cocina", brunch: "Brunch", about: "Nosotros", contact: "Contacto", order: "Pedir", cart: "Mi bolsa" },
    home: { eyebrow: "Hechos en Cartagena · entregados con amor", title1: "Antojos que", title2: "hacen crunch.", lede: "Fritos costeños hechos en casa, listos para tu mesa, tu villa o ese sábado que merece algo especial.", cta: "Quiero pedir", discover: "Descubrir experiencias", sameDay: "Delivery el mismo día en Cartagena.", start: "Empieza por aquí", favorites: "Los que desaparecen primero.", viewMenu: "Ver menú completo", extra: "Más que un pedido.", extraTitle: "Una cocina lista, un brunch privado o un sábado que sabe a tradición.", story: "Nacimos alrededor de una mesa", storyBody: "Miss Crunch convierte recetas familiares y antojos cartageneros en momentos que llegan listos para compartir. Sin poses. Solo comida bien hecha, dorada y con mucho corazón.", storyCta: "Conoce la historia" },
    shop: { eyebrow: "Menú Miss Crunch · también por encargo", title: "Arma tu próxima tanda de fritos.", lede: "Elige tus favoritos congelados y nuestros especiales para reservar con anticipación. El crunch llega a tu mesa.", all: "Todo", add: "Agregar", details: "Ver detalles", frozen: "Congelado · listo para freír", checkout: "Finalizar pedido" },
    product: { whatsInside: "Lo que vas a amar", pair: "La combinación Miss Crunch", add: "Agregar a la bolsa", continue: "Seguir mirando", units: "unidades", close: "Cerrar" },
    cart: { title: "Tu bolsa", empty: "Todavía no hay crunch aquí.", emptyCta: "Explorar el menú", subtotal: "Subtotal", distance: "Distancia estimada desde Miss Crunch", fee: "Domicilio", total: "Total estimado", name: "Tu nombre", phone: "WhatsApp", address: "Dirección en Cartagena", email: "Email", note: "Indicaciones o alergias", confirm: "Generar confirmación", confirmed: "Tu pedido está listo para enviar", confirmedBody: "Envíalo por WhatsApp para confirmar disponibilidad y recibe una copia por email.", whatsapp: "Enviar por WhatsApp", emailSend: "Enviar copia por email", payment: "El pago se coordina con Miss Crunch después de confirmar el pedido.", remove: "Quitar" },
    specials: { eyebrow: "Tradición de fin de semana", title: "El sábado sabe mejor envuelto en hoja.", lede: "Hallacas, pasteles y empanadas árabes por encargo. Pide hasta el jueves y recíbelos el sábado.", cutoff: "Pedidos cierran el jueves", pack: "Paquete de 10", price: "$70.000", arabes: "Empanadas Árabes", arabesDesc: "Empanadas artesanales de inspiración árabe, hechas por encargo y listas para compartir.", arabesPack: "Por paquete", order: "Reservar para el sábado", closed: "La tanda de este sábado ya cerró.", next: "Puedes reservar para el próximo sábado.", hallaca: "Hallacas", hallacaDesc: "Masa suave, relleno generoso y ese aroma de hoja que anuncia comida hecha con paciencia.", pastel: "Pasteles", pastelDesc: "Arroz sazonado, carne y tradición costeña reunidos en una bandeja para compartir.", formTitle: "Reserva tu tanda", date: "Sábado de entrega", type: "Especial", qty: "Paquetes", send: "Preparar reserva" },
    cocina: { eyebrow: "Miss Crunch Cocina", title: "Llegas a la villa. La cocina ya te estaba esperando.", lede: "Welcome boxes, desayunos y almuerzos listos para grupos que quieren disfrutar Cartagena sin empezar el día haciendo mercado.", choose: "Elige cómo quieres vivirla", perPerson: "por persona", perDay: "por día", select: "Elegir paquete", checkout: "Configura tu Cocina", guests: "Personas", nights: "Días", arrival: "Fecha de llegada", address: "Villa o apartamento", send: "Preparar mi Cocina", packages: [
      { name: "Caja Bienvenida", price: 95000, unit: "hasta 6 personas", desc: "Tres de cada favorito: deditos de queso, deditos con bocadillo, empanada de pollo, empanada de carne y papita rellena. Quince bocados y salsas para empezar bien." },
      { name: "Desayuno Resuelto", price: 65000, unit: "por persona / día", desc: "Fruta, huevos, arepas, queso costeño, jugo, café y una selección Miss Crunch lista para preparar. Mínimo 4 personas." },
      { name: "Cocina Completa", price: 110000, unit: "por persona / día", desc: "Desayuno, almuerzo casero, snacks Miss Crunch, bebidas y cocina organizada por día. Mínimo 4 personas y 2 días." }
    ]},
    brunch: { eyebrow: "Miss Crunch Brunch", title: "Tu villa. Nuestra cocina. Una mañana que nadie quiere terminar.", lede: "Elige chef privado o delivery, selecciona tu menú y nosotros ponemos el brunch donde está tu gente.", notice: "Reserva con mínimo 48 horas", chef: "Chef privado", delivery: "Brunch delivery", chefDesc: "Llegamos, cocinamos y dejamos la cocina en orden.", deliveryDesc: "Todo preparado y presentado para servir.", menu: "Escoge tu experiencia", person: "por persona", select: "Elegir", details: "Incluye", date: "Fecha y hora", guests: "Personas", address: "Villa o apartamento", message: "Notas, alergias o celebración", send: "Solicitar brunch", tiers: [
      { name: "Despierta", chef: 95000, delivery: 75000, desc: "Huevos al gusto, arepa con queso, fruta tropical, deditos, café y jugo natural." },
      { name: "Sin Afán", chef: 125000, delivery: 99000, desc: "Todo lo anterior, más mini empanadas, calentado costeño, pancakes y limonada de coco." },
      { name: "La Mañana Entera", chef: 160000, delivery: 129000, desc: "Mesa completa con huevos benedictinos costeños, estación de fritos, frutas, pancakes, café, jugos y mocktails." }
    ]},
    about: { eyebrow: "La historia detrás del crunch", title: "Comida que se siente como llegar a casa.", p1: "Miss Crunch nació en Cartagena con una idea sencilla: que las recetas de casa pudieran acompañar los momentos que importan, incluso cuando el día va rápido.", p2: "Hacemos cada tanda pensando en la mesa donde va a terminar: una familia resolviendo la cena, amigos llegando a una villa, un brunch que se alarga o un sábado que pide hallaca.", p3: "Por eso todo tiene que verse dorado, sentirse generoso y saber a algo que alguien preparó con cariño." },
    contact: { eyebrow: "Hablemos", title: "¿Qué se te antojó?", lede: "Pedidos, villas, brunch o una pregunta rápida. Escríbenos y lo resolvemos contigo.", whatsapp: "WhatsApp", instagram: "Instagram", email: "Email", hours: "Entregas en Cartagena", hoursBody: "Menú regular: entrega el mismo día según disponibilidad. Brunch: 48 horas. Especiales de sábado: cierre el jueves." },
    footer: { line: "Hecho en Cartagena para mesas que saben compartir.", delivery: "Delivery en Cartagena", rights: "Miss Crunch. Todos los derechos reservados." }
  },
  en: {
    nav: { home: "Home", shop: "Menu", specials: "Saturdays", cocina: "Cocina", brunch: "Brunch", about: "About", contact: "Contact", order: "Order", cart: "My bag" },
    home: { eyebrow: "Made in Cartagena · delivered with love", title1: "Cravings that", title2: "go crunch.", lede: "Homemade coastal fritos, ready for your table, your villa, or the kind of Saturday that deserves something special.", cta: "Start an order", discover: "Explore experiences", sameDay: "Same-day delivery in Cartagena.", start: "Start here", favorites: "The ones that disappear first.", viewMenu: "See the full menu", extra: "More than an order.", extraTitle: "A ready kitchen, a private brunch, or a Saturday that tastes like tradition.", story: "We started around a table", storyBody: "Miss Crunch turns family recipes and Cartagena cravings into moments that arrive ready to share. No posturing. Just lovingly made food with a proper golden crunch.", storyCta: "Read our story" },
    shop: { eyebrow: "Miss Crunch menu · pre-orders too", title: "Build your next fritos spread.", lede: "Pick your favorite frozen snacks and reserve Saturday specials in advance.", all: "All", add: "Add", details: "View details", frozen: "Frozen · ready to fry", checkout: "Checkout" },
    product: { whatsInside: "What you'll love", pair: "The Miss Crunch pairing", add: "Add to bag", continue: "Keep browsing", units: "units", close: "Close" },
    cart: { title: "Your bag", empty: "No crunch here yet.", emptyCta: "Explore the menu", subtotal: "Subtotal", distance: "Estimated distance from Miss Crunch", fee: "Delivery", total: "Estimated total", name: "Your name", phone: "WhatsApp", address: "Cartagena address", email: "Email", note: "Directions or allergies", confirm: "Create confirmation", confirmed: "Your order is ready to send", confirmedBody: "Send it on WhatsApp to confirm availability and email yourself a copy.", whatsapp: "Send on WhatsApp", emailSend: "Email a copy", payment: "Payment is coordinated with Miss Crunch after your order is confirmed.", remove: "Remove" },
    specials: { eyebrow: "Weekend tradition", title: "Saturday tastes better wrapped in a leaf.", lede: "Hallacas, pasteles and Arabic-style empanadas by pre-order. Order by Thursday for Saturday delivery.", cutoff: "Orders close Thursday", pack: "Pack of 10", price: "$70.000", arabes: "Arabic-style empanadas", arabesDesc: "Handcrafted Arabic-style empanadas, made to order and perfect for sharing.", arabesPack: "Per pack", order: "Reserve for Saturday", closed: "This Saturday's batch is closed.", next: "You can reserve for next Saturday.", hallaca: "Hallacas", hallacaDesc: "Soft masa, generous filling and that leaf-wrapped aroma that announces food made with patience.", pastel: "Pasteles", pastelDesc: "Seasoned rice, meat and coastal tradition gathered in a tray made for sharing.", formTitle: "Reserve your batch", date: "Delivery Saturday", type: "Special", qty: "Packs", send: "Prepare reservation" },
    cocina: { eyebrow: "Miss Crunch Cocina", title: "You arrive at the villa. The kitchen was already waiting.", lede: "Welcome boxes, breakfasts and lunches ready for groups who want to enjoy Cartagena without starting the day at the grocery store.", choose: "Choose your setup", perPerson: "per person", perDay: "per day", select: "Choose package", checkout: "Configure your Cocina", guests: "Guests", nights: "Days", arrival: "Arrival date", address: "Villa or apartment", send: "Prepare my Cocina", packages: [
      { name: "Welcome Box", price: 95000, unit: "up to 6 guests", desc: "Three of each favorite: cheese deditos, cheese-guava deditos, chicken empanadas, beef empanadas and stuffed potatoes. Fifteen bites plus sauces." },
      { name: "Breakfast Solved", price: 65000, unit: "per person / day", desc: "Fruit, eggs, arepas, coastal cheese, juice, coffee and a Miss Crunch selection ready to prepare. Four-person minimum." },
      { name: "Complete Kitchen", price: 110000, unit: "per person / day", desc: "Breakfast, homestyle lunch, Miss Crunch snacks, drinks and a kitchen organized by day. Four-person, two-day minimum." }
    ]},
    brunch: { eyebrow: "Miss Crunch Brunch", title: "Your villa. Our kitchen. A morning nobody wants to end.", lede: "Choose a private chef or delivery, select your menu, and we'll bring brunch to your people.", notice: "Book at least 48 hours ahead", chef: "Private chef", delivery: "Brunch delivery", chefDesc: "We arrive, cook and leave the kitchen tidy.", deliveryDesc: "Everything prepared and presented, ready to serve.", menu: "Choose your experience", person: "per person", select: "Choose", details: "Includes", date: "Date and time", guests: "Guests", address: "Villa or apartment", message: "Notes, allergies or celebration", send: "Request brunch", tiers: [
      { name: "Wake Up", chef: 95000, delivery: 75000, desc: "Eggs your way, cheese arepa, tropical fruit, deditos, coffee and fresh juice." },
      { name: "No Rush", chef: 125000, delivery: 99000, desc: "Everything above, plus mini empanadas, coastal calentado, pancakes and coconut lemonade." },
      { name: "The Whole Morning", chef: 160000, delivery: 129000, desc: "A complete table with coastal eggs Benedict, fritos station, fruit, pancakes, coffee, juices and mocktails." }
    ]},
    about: { eyebrow: "The story behind the crunch", title: "Food that feels like coming home.", p1: "Miss Crunch began in Cartagena with a simple idea: let homemade recipes join the moments that matter, even when the day is moving fast.", p2: "We make every batch with its final table in mind: a family solving dinner, friends arriving at a villa, a brunch that stretches on, or a Saturday asking for hallaca.", p3: "That is why everything has to look golden, feel generous and taste like someone made it with care." },
    contact: { eyebrow: "Let's talk", title: "What are you craving?", lede: "Orders, villas, brunch or a quick question. Message us and we'll solve it with you.", whatsapp: "WhatsApp", instagram: "Instagram", email: "Email", hours: "Delivery in Cartagena", hoursBody: "Regular menu: same-day according to availability. Brunch: 48 hours. Saturday specials: Thursday cutoff." },
    footer: { line: "Made in Cartagena for tables that know how to share.", delivery: "Delivery in Cartagena", rights: "Miss Crunch. All rights reserved." }
  }
};

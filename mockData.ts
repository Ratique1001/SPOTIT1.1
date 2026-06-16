export type Product = {
  id: string;
  name: string;
  brand: string;
  price: string;
  image: string;
  subtitle?: string;
};

export type StoreComparison = {
  id: string;
  name: string;
  price: string;
  availability: string;
  distance: string;
};

export const detectedProduct = {
  name: "Camisa de lino relajada",
  brand: "Massimo Dutti",
  color: "Beige claro",
  style: "Casual",
  matchScore: "8.7/10",
  similarity: "92%",
  status: "Muy similar",
  priceRange: "$39 - $149 USD",
  image:
    "https://images.unsplash.com/photo-1554568218-0f1715e72254?auto=format&fit=crop&w=1000&q=80",
};

export const storeComparisons: StoreComparison[] = [
  {
    id: "1",
    name: "Massimo Dutti",
    price: "$89 USD",
    availability: "Disponible en Colombia",
    distance: "1.2 km",
  },
  {
    id: "2",
    name: "ZARA",
    price: "$39 USD",
    availability: "Disponible en Colombia",
    distance: "2.8 km",
  },
  {
    id: "3",
    name: "Ralph Lauren",
    price: "$149 USD",
    availability: "Disponible en Colombia",
    distance: "3.6 km",
  },
];

export const similarProducts: Product[] = [
  {
    id: "sim-1",
    name: "Lino Essential Shirt",
    brand: "COS",
    price: "$99 USD",
    subtitle: "Corte relajado",
    image:
      "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "sim-2",
    name: "Soft Tailored Jacket",
    brand: "Mango",
    price: "$119 USD",
    subtitle: "Neutral edit",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "sim-3",
    name: "Summer Linen Blend",
    brand: "ARKET",
    price: "$89 USD",
    subtitle: "Premium algodón-lino",
    image:
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1200&q=80",
  },
];

export const trendProducts: Product[] = [
  {
    id: "tr-1",
    name: "Lino & Neutral",
    brand: "Edit Curado",
    price: "Colección",
    subtitle: "Piezas limpias para verano",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "tr-2",
    name: "Old Money",
    brand: "Luxury Basics",
    price: "Colección",
    subtitle: "Texturas premium",
    image:
      "https://images.unsplash.com/photo-1467043198406-dc953a3defa5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "tr-3",
    name: "Minimalismo",
    brand: "Core Wardrobe",
    price: "Colección",
    subtitle: "Menos ruido, más estilo",
    image:
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1200&q=80",
  },
];

export const discoverFeed: Product[] = [
  {
    id: "df-1",
    name: "Stone Overshirt",
    brand: "Lemaire",
    price: "$220 USD",
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "df-2",
    name: "Leather Tote",
    brand: "Toteme",
    price: "$320 USD",
    image:
      "https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "df-3",
    name: "Cloud Runner",
    brand: "On",
    price: "$160 USD",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "df-4",
    name: "Soft Lounge Chair",
    brand: "Normann",
    price: "$890 USD",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80",
  },
];

export const profileFavorites: Product[] = [
  {
    id: "pf-1",
    name: "Camisa lino beige",
    brand: "Massimo Dutti",
    price: "$89 USD",
    image:
      "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "pf-2",
    name: "Sneakers blancas",
    brand: "New Balance",
    price: "$110 USD",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "pf-3",
    name: "Sofá modular",
    brand: "Hay",
    price: "$990 USD",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80",
  },
];

export const categories = [
  "Ropa",
  "Zapatos",
  "Bolsos",
  "Gafas",
  "Accesorios",
] as const;

export const recentSearches = [
  "Camisa lino beige",
  "Chaqueta beige",
  "Zapatillas blancas",
] as const;

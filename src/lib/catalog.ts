export type ProductCategory = "Home & Living" | "Tech" | "Accessories" | "Wellness";

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  compareAt?: number;
  rating: number;
  reviewCount: number;
  image: string;
  alt: string;
  badge?: string;
  description: string;
  details: string[];
  rank: number;
};

export const categories: { name: ProductCategory; image: string; alt: string }[] = [
  {
    name: "Home & Living",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
    alt: "Warm neutral living room with natural wood details",
  },
  {
    name: "Tech",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    alt: "Over-ear headphones on a warm neutral background",
  },
  {
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    alt: "Everyday backpack ready for a weekend away",
  },
  {
    name: "Wellness",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80",
    alt: "Thoughtful skincare bottles arranged in soft light",
  },
];

export const products: Product[] = [
  {
    id: "linen-throw",
    name: "Everyday Linen Throw",
    category: "Home & Living",
    price: 68,
    compareAt: 82,
    rating: 4.9,
    reviewCount: 128,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=82",
    alt: "Softly layered neutral textiles in a bright, welcoming living room",
    badge: "Bestseller",
    description: "A light, breathable layer for slow mornings, cool evenings, and every comfortable moment in between.",
    details: ["Relaxed cotton-linen weave", "Naturally softens with every wash", "Made for the sofa, bed, or favorite chair"],
    rank: 1,
  },
  {
    id: "studio-headphones",
    name: "Studio Wireless Headphones",
    category: "Tech",
    price: 119,
    rating: 4.8,
    reviewCount: 86,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=82",
    alt: "Warm brown wireless headphones photographed on a clean background",
    badge: "Staff pick",
    description: "Comfortable, clear-sounding headphones that make a commute, a focus session, or an album feel special.",
    details: ["Soft over-ear cushions", "Easy wireless pairing", "Up to 30 hours of listening"],
    rank: 2,
  },
  {
    id: "arc-table-lamp",
    name: "Arc Table Lamp",
    category: "Home & Living",
    price: 84,
    rating: 4.7,
    reviewCount: 64,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=82",
    alt: "Sculptural table lamp adding a warm glow to a bedside table",
    description: "A sculptural little light that brings a softer glow to a bedside table, reading nook, or work corner.",
    details: ["Warm, diffused ambient light", "Compact footprint for smaller spaces", "Simple inline switch"],
    rank: 3,
  },
  {
    id: "weekender-pack",
    name: "The Weekender Pack",
    category: "Accessories",
    price: 92,
    rating: 4.9,
    reviewCount: 73,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=82",
    alt: "Olive green everyday backpack with a practical, minimal shape",
    badge: "Ready to go",
    description: "A comfortable carry-all for short trips, long days, and all the in-between plans.",
    details: ["Roomy main compartment", "Padded laptop sleeve", "Adjustable cushioned straps"],
    rank: 4,
  },
  {
    id: "daily-serum-set",
    name: "Daily Ritual Serum Set",
    category: "Wellness",
    price: 54,
    rating: 4.8,
    reviewCount: 102,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=82",
    alt: "Minimal skincare bottles displayed in a gentle, sunlit setting",
    description: "A simple, soothing pair to make a few quiet minutes for yourself feel like a ritual.",
    details: ["Two-step morning and evening set", "Lightweight, easy-to-layer textures", "Gentle everyday care"],
    rank: 5,
  },
  {
    id: "everyday-watch",
    name: "Everyday Analog Watch",
    category: "Accessories",
    price: 78,
    compareAt: 96,
    rating: 4.6,
    reviewCount: 48,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=82",
    alt: "Minimal wristwatch with a clean face and soft neutral strap",
    description: "A timeless, easy-to-wear watch that keeps the day moving without asking for attention.",
    details: ["Clean, easy-to-read dial", "Comfortable adjustable strap", "Water resistant for everyday wear"],
    rank: 6,
  },
  {
    id: "pour-over-set",
    name: "Slow Morning Pour-Over Set",
    category: "Home & Living",
    price: 46,
    rating: 4.9,
    reviewCount: 57,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=82",
    alt: "A carefully prepared cup of coffee on a calm morning",
    description: "A small invitation to take your time with a fresh cup and a quieter start to the day.",
    details: ["Ceramic dripper and matching cup", "Reusable stainless filter", "Thoughtful gift-ready box"],
    rank: 7,
  },
  {
    id: "glow-diffuser",
    name: "Soft Glow Diffuser",
    category: "Wellness",
    price: 62,
    rating: 4.7,
    reviewCount: 39,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=82",
    alt: "A softly lit home fragrance bottle in a calm neutral room",
    description: "A quiet finishing touch for winding down, setting the mood, or making a room feel more like home.",
    details: ["Gentle, even fragrance diffusion", "Low-profile ceramic finish", "Easy-to-use controls"],
    rank: 8,
  },
];

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(price);
}

export function getProduct(productId: string) {
  return products.find((product) => product.id === productId);
}
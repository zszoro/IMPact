import type { Product } from "@/types";

const photos = {
  tee: "/images/impact/category-clothing.png",
  tee2: "/images/impact/category-clothing.png",
  hoodie: "/images/impact/category-clothing.png",
  pants: "/images/impact/category-clothing.png",
  street: "/images/impact/hero-skate.png",
  shoe: "/images/impact/category-footwear.png",
  shoe2: "/images/impact/category-footwear.png",
  shoe3: "/images/impact/category-footwear.png",
  cap: "/images/impact/category-accessories.png",
  editorial: "/images/impact/category-accessories.png",
};

const base = (id: number, name: string, brand: string, category: string, price: number, image: string, extra: Partial<Product> = {}): Product => ({
  id: String(id), slug: name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  name, brand, category, price, images: [image, photos.street], colors: ["Preto", "Off-white"], sizes: category === "Tênis" ? ["37", "38", "39", "40", "41", "42"] : ["P", "M", "G", "GG"],
  stock: 12, rating: 4.8, sold: 30 + id * 7, tags: [category, brand, "streetwear"], sku: `IMP-${String(id).padStart(4, "0")}`,
  description: "Peça demonstrativa de curadoria urbana, criada para validar a experiência da loja IMPACT. Substitua pelos dados e fotos oficiais antes da publicação.", ...extra,
});

export const products: Product[] = [
  base(1, "Camiseta Heavy Logo", "Chronic", "Camisetas", 14990, photos.tee, { oldPrice: 18990, featured: true }),
  base(2, "Moletom Core Oversized", "Baw Clothing", "Moletons", 32990, photos.hoodie, { isNew: true }),
  base(3, "Calça Cargo District", "Approve", "Calças", 28990, photos.pants, { featured: true }),
  base(4, "Camiseta Chaos Type", "Brutal Kill", "Camisetas", 15990, photos.tee2, { isNew: true }),
  base(5, "Bermuda Utility Black", "Prison", "Bermudas", 21990, photos.street, { oldPrice: 25990 }),
  base(6, "Tênis Flat Core", "Hocks", "Tênis", 39990, photos.shoe, { featured: true }),
  base(7, "Tênis Imigrante Essencial", "ÖUS", "Tênis", 42990, photos.shoe3, { isNew: true }),
  base(8, "Tênis Combat Street", "QIX", "Tênis", 34990, photos.shoe2, { oldPrice: 41990 }),
  base(9, "Tênis Coil Demo", "Tesla Footwear", "Tênis", 37990, photos.shoe, { featured: true }),
  base(10, "Tênis Old School Demo", "Vans", "Tênis", 44990, photos.shoe3),
  base(11, "Boné 9Fifty Essential", "New Era", "Bonés", 22990, photos.cap, { featured: true }),
  base(12, "Tênis Manual Demo", "DC Shoes", "Tênis", 45990, photos.shoe2, { isNew: true }),
  base(13, "Camiseta Script Washed", "Chronic", "Camisetas", 16990, photos.tee2),
  base(14, "Moletom Future Box", "Approve", "Moletons", 29990, photos.hoodie, { oldPrice: 36990 }),
  base(15, "Calça Carpenter Raw", "Prison", "Calças", 27990, photos.pants, { isNew: true }),
  base(16, "Bermuda Skate Canvas", "Hocks", "Bermudas", 19990, photos.street),
  base(17, "Boné Five Panel Core", "QIX", "Bonés", 14990, photos.cap, { oldPrice: 18990 }),
  base(18, "Shoulder Bag Utility", "Baw Clothing", "Acessórios", 17990, photos.editorial, { featured: true }),
  base(19, "Cinto Webbing Street", "Brutal Kill", "Acessórios", 9990, photos.street),
  base(20, "Meia Crew Pack 3", "Vans", "Acessórios", 8990, photos.editorial, { isNew: true }),
];

export const categories = ["Camisetas", "Moletons", "Calças", "Bermudas", "Tênis", "Bonés", "Acessórios"];
export const brands = ["Chronic", "Baw Clothing", "Approve", "Brutal Kill", "Prison", "Hocks", "ÖUS", "QIX", "Tesla Footwear", "Vans", "New Era", "DC Shoes"];

export const money = (cents: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);

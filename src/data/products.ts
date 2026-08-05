import type { Product } from "@/types";

const base = (id: number, name: string, brand: string, category: string, price: number, image: string, extra: Partial<Product> = {}): Product => ({
  id: String(id), slug: name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  name, brand, category, price, images: [image], colors: ["Preto", "Branco"], sizes: category === "Tênis" ? ["37", "38", "39", "40", "41", "42"] : ["P", "M", "G", "GG"],
  stock: 12, rating: 4.8, sold: 30 + id * 7, tags: [category, brand, "streetwear"], sku: `IMP-${String(id).padStart(4, "0")}`,
  description: "Peça demonstrativa de curadoria urbana, criada para validar a experiência da loja IMPACT. Substitua pelos dados e fotos oficiais antes da publicação.", ...extra,
});

export const products: Product[] = [
  base(1, "Camiseta Heavy Logo", "Chronic", "Camisetas", 14990, "/images/products/product-01.png", { oldPrice: 18990, featured: true }),
  base(2, "Moletom Core Oversized", "Baw Clothing", "Moletons", 32990, "/images/products/product-02.png", { isNew: true }),
  base(3, "Calça Cargo District", "Approve", "Calças", 28990, "/images/products/product-03.png", { featured: true }),
  base(4, "Camiseta Chaos Type", "Brutal Kill", "Camisetas", 15990, "/images/products/product-04.png", { isNew: true }),
  base(5, "Bermuda Utility Black", "Prison", "Bermudas", 21990, "/images/products/product-05.png", { oldPrice: 25990 }),
  base(6, "Tênis Flat Core", "Hocks", "Tênis", 34990, "/images/products/product-06.png", { oldPrice: 39990, featured: true }),
  base(7, "Tênis Imigrante Essencial", "ÖUS", "Tênis", 42990, "/images/products/product-07.png", { isNew: true }),
  base(8, "Tênis Combat Street", "QIX", "Tênis", 34990, "/images/products/product-08.png", { oldPrice: 41990 }),
  base(9, "Tênis Coil Demo", "Tesla Footwear", "Tênis", 37990, "/images/products/product-09.png", { featured: true }),
  base(10, "Tênis Old School Demo", "Vans", "Tênis", 44990, "/images/products/product-10.png"),
  base(11, "Boné 9Fifty Essential", "New Era", "Bonés", 18990, "/images/products/product-11.png", { oldPrice: 22990, featured: true }),
  base(12, "Tênis Manual Demo", "DC Shoes", "Tênis", 45990, "/images/products/product-12.png", { isNew: true }),
  base(13, "Camiseta Script Washed", "Chronic", "Camisetas", 16990, "/images/products/product-13.png"),
  base(14, "Moletom Future Box", "Approve", "Moletons", 29990, "/images/products/product-14.png", { oldPrice: 36990 }),
  base(15, "Calça Carpenter Raw", "Prison", "Calças", 27990, "/images/products/product-15.png", { isNew: true }),
  base(16, "Bermuda Skate Canvas", "Hocks", "Bermudas", 19990, "/images/products/product-16.png"),
  base(17, "Boné Five Panel Core", "QIX", "Bonés", 14990, "/images/products/product-17.png", { oldPrice: 18990 }),
  base(18, "Shoulder Bag Utility", "Baw Clothing", "Acessórios", 14990, "/images/products/product-18.png", { oldPrice: 17990, featured: true }),
  base(19, "Cinto Webbing Street", "Brutal Kill", "Acessórios", 9990, "/images/products/product-19.png"),
  base(20, "Meia Crew Pack 3", "Vans", "Acessórios", 8990, "/images/products/product-20.png", { isNew: true }),
];

export const categories = ["Camisetas", "Moletons", "Calças", "Bermudas", "Tênis", "Bonés", "Acessórios"];
export const brands = ["Chronic", "Baw Clothing", "Approve", "Brutal Kill", "Prison", "Hocks", "ÖUS", "QIX", "Tesla Footwear", "Vans", "New Era", "DC Shoes"];

export const money = (cents: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  oldPrice?: number;
  images: string[];
  colors: string[];
  sizes: string[];
  stock: number;
  rating: number;
  sold: number;
  isNew?: boolean;
  featured?: boolean;
  tags: string[];
  sku: string;
  description: string;
};

export type CartItem = {
  productId: string;
  size: string;
  color: string;
  quantity: number;
};

export type Order = {
  id: string;
  createdAt: string;
  total: number;
  status: "aguardando pagamento" | "pagamento aprovado" | "preparando pedido" | "enviado" | "entregue" | "cancelado";
  items: CartItem[];
};

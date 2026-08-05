"use client";

import Link from "next/link";
import { Package } from "lucide-react";
import { money } from "@/data/products";
import { useShop } from "@/store/shop-store";

export function AccountOrders() {
  const { orders } = useShop();
  if (!orders.length) return <div className="empty"><Package/><h3>Nenhum pedido por aqui.</h3><p>Quando você concluir uma compra, o pedido aparecerá aqui.</p><Link className="button dark" href="/loja">COMEÇAR A COMPRAR</Link></div>;
  return <div className="orders">{orders.map((order) => <article key={order.id}><Package/><div><span>{order.id}</span><h3>{order.items.length} itens · {new Date(order.createdAt).toLocaleDateString("pt-BR")}</h3></div><b>{order.status}</b><strong>{money(order.total)}</strong></article>)}</div>;
}

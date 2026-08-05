"use client";
import Link from "next/link";
import { Package } from "lucide-react";
import { money } from "@/data/products";
import { useShop } from "@/store/shop-store";
export default function AccountPage(){const{orders}=useShop();return <div className="standard-page account-page"><div className="page-hero"><span className="eyebrow">MINHA IMPACT</span><h1>SEUS PEDIDOS</h1><p>Pedidos demonstrativos salvos apenas neste dispositivo.</p></div>{orders.length?<div className="orders">{orders.map(o=><article key={o.id}><Package/><div><span>{o.id}</span><h3>{o.items.length} itens · {new Date(o.createdAt).toLocaleDateString("pt-BR")}</h3></div><b>{o.status}</b><strong>{money(o.total)}</strong></article>)}</div>:<div className="empty"><Package/><h3>Nenhum pedido por aqui.</h3><p>Quando você concluir o checkout demo, o pedido aparecerá aqui.</p><Link className="button dark" href="/loja">COMEÇAR A COMPRAR</Link></div>}</div>}

"use client";
import Link from "next/link";
import { Heart } from "lucide-react";
import { products } from "@/data/products";
import { ProductGrid } from "@/components/product/product-grid";
import { useShop } from "@/store/shop-store";
export default function FavoritesPage(){const {favorites}=useShop();const items=products.filter(p=>favorites.includes(p.id));return <div className="standard-page"><div className="page-hero"><span className="eyebrow">SUA SELEÇÃO</span><h1>FAVORITOS</h1><p>Salvos neste dispositivo enquanto você navega como visitante.</p></div>{items.length?<ProductGrid items={items}/>:<div className="empty"><Heart/><h3>Você ainda não salvou nenhum produto.</h3><p>Use o coração nos produtos para montar sua seleção.</p><Link className="button dark" href="/loja">EXPLORAR PRODUTOS</Link></div>}</div>;}

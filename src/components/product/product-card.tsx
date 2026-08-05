"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, Plus, X } from "lucide-react";
import { useState } from "react";
import { money } from "@/data/products";
import { useShop } from "@/store/shop-store";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  const shop = useShop(); const [quick, setQuick] = useState(false);
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
  return <>
    <article className="product-card">
      <div className="product-media"><Link href={`/produto/${product.slug}`}><Image src={product.images[0]} alt={product.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 25vw"/></Link>
        <div className="badges">{product.isNew && <span>NOVO</span>}{product.featured && <span>MAIS VENDIDO</span>}{discount > 0 && <span className="sale">-{discount}%</span>}</div>
        <button className={`favorite ${shop.favorites.includes(product.id) ? "active" : ""}`} onClick={() => shop.toggleFavorite(product.id)} aria-label="Favoritar produto"><Heart/></button>
        <div className="card-actions"><button onClick={() => setQuick(true)}><Eye/> VISUALIZAR</button><button onClick={() => shop.addToCart(product)}><Plus/> ADICIONAR</button></div>
      </div>
      <div className="product-info"><div><span>{product.category} · {product.brand}</span><small>★ {product.rating.toFixed(1)}</small></div><Link href={`/produto/${product.slug}`}>{product.name}</Link><div className="prices"><strong>{money(product.price)}</strong>{product.oldPrice && <del>{money(product.oldPrice)}</del>}</div><small>ou 6x de {money(Math.round(product.price / 6))} sem juros</small></div>
    </article>
    {quick && <QuickView product={product} close={() => setQuick(false)}/>} 
  </>;
}

function QuickView({ product, close }: { product: Product; close: () => void }) {
  const shop = useShop(); const [size, setSize] = useState(product.sizes[0]); const [color, setColor] = useState(product.colors[0]);
  return <div className="overlay quick-overlay" onMouseDown={(e) => e.currentTarget === e.target && close()}><div className="quick-view" role="dialog" aria-modal="true" aria-label={`Visualização rápida de ${product.name}`}><button className="close-button" onClick={close} aria-label="Fechar"><X/></button><div className="quick-image"><Image src={product.images[0]} alt={product.name} fill sizes="50vw"/></div><div className="quick-copy"><span className="eyebrow">{product.brand}</span><h2>{product.name}</h2><p className="rating">★★★★★ <span>{product.rating} / 5</span></p><h3>{money(product.price)}</h3><p>{product.description}</p><label>TAMANHO</label><div className="option-row">{product.sizes.map((item) => <button className={size === item ? "selected" : ""} onClick={() => setSize(item)} key={item}>{item}</button>)}</div><label>COR</label><div className="option-row">{product.colors.map((item) => <button className={color === item ? "selected" : ""} onClick={() => setColor(item)} key={item}>{item}</button>)}</div><button className="button accent" onClick={() => { shop.addToCart(product, { size, color }); close(); }}>ADICIONAR AO CARRINHO <Plus/></button></div></div></div>;
}

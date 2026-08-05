"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Heart, Minus, Plus, Ruler, ShieldCheck, Truck } from "lucide-react";
import { useState } from "react";
import { money } from "@/data/products";
import { useShop } from "@/store/shop-store";
import type { Product } from "@/types";

export function ProductDetail({ product }: { product: Product }) {
  const shop = useShop(); const [size,setSize]=useState(""); const [color,setColor]=useState(product.colors[0]); const [quantity,setQuantity]=useState(1); const [error,setError]=useState(""); const [activeImage,setActiveImage]=useState(0);
  const add = () => { if(!size){setError("Selecione um tamanho para continuar.");return;} setError("");shop.addToCart(product,{size,color,quantity}); };
  return <div className="product-page"><div className="breadcrumbs"><Link href="/">Início</Link> / <Link href={`/categoria/${slug(product.category)}`}>{product.category}</Link> / {product.name}</div><div className="product-layout">
    <div className="product-gallery"><div className="thumbnails">{product.images.map((image,index)=><button className={activeImage===index?"active":""} key={image} onClick={()=>setActiveImage(index)}><Image src={image} alt={`${product.name}, vista ${index+1}`} fill sizes="90px"/></button>)}</div><div className="main-product-image"><Image src={product.images[activeImage]} alt={product.name} fill priority sizes="(max-width: 800px) 100vw, 55vw"/></div></div>
    <div className="product-buy"><span className="eyebrow">{product.brand} · {product.sku}</span><h1>{product.name}</h1><div className="product-rating">★★★★★ <span>{product.rating} (avaliações demonstrativas)</span></div><div className="product-price"><strong>{money(product.price)}</strong>{product.oldPrice&&<del>{money(product.oldPrice)}</del>}</div><p className="pix-price">{money(Math.round(product.price*.95))} no PIX <b>5% OFF</b></p><p className="installments">ou 10x de {money(Math.round(product.price/10))} sem juros</p>
      <div className="buy-options"><div className="option-title"><label>TAMANHO</label><button><Ruler/> GUIA DE TAMANHOS</button></div><div className="option-row">{product.sizes.map(item=><button className={size===item?"selected":""} onClick={()=>{setSize(item);setError("");}} key={item}>{item}</button>)}</div>{error&&<p className="field-error">{error}</p>}<label>COR: <b>{color}</b></label><div className="option-row">{product.colors.map(item=><button className={color===item?"selected":""} onClick={()=>setColor(item)} key={item}>{item}</button>)}</div></div>
      <div className="purchase-row"><div className="quantity large"><button onClick={()=>setQuantity(Math.max(1,quantity-1))}><Minus/></button><span>{quantity}</span><button onClick={()=>setQuantity(Math.min(product.stock,quantity+1))}><Plus/></button></div><button className="button accent" onClick={add}>ADICIONAR AO CARRINHO</button><button className={`favorite-line ${shop.favorites.includes(product.id)?"active":""}`} onClick={()=>shop.toggleFavorite(product.id)} aria-label="Favoritar"><Heart/></button></div><button className="button dark buy-now" onClick={add}>COMPRAR AGORA</button>
      <div className="trust-row"><div><Truck/><span><b>Entrega para todo Brasil</b>Calcule no checkout</span></div><div><ShieldCheck/><span><b>Compra segura</b>Ambiente protegido</span></div></div>
      <details open><summary>DESCRIÇÃO <ChevronDown/></summary><p>{product.description}</p></details><details><summary>DETALHES E COMPOSIÇÃO <ChevronDown/></summary><p>Dados demonstrativos. Cadastre composição, modelagem e origem reais no painel administrativo.</p></details><details><summary>CUIDADOS E ENTREGA <ChevronDown/></summary><p>Siga as instruções da etiqueta oficial. Os prazos exibidos na demonstração não representam cotação de transportadora.</p></details>
    </div></div></div>;
}
function slug(value:string){return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-");}

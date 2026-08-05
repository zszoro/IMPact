import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { ProductGrid } from "@/components/product/product-grid";
import { products } from "@/data/products";

const departments = [
  { index: "01", name: "ROUPAS", description: "Camisetas, moletons, calças e bermudas", href: "/categoria/roupas", image: "/images/impact/category-clothing.png", count: products.filter((p) => ["Camisetas","Moletons","Calças","Bermudas"].includes(p.category)).length },
  { index: "02", name: "TÊNIS", description: "Modelos para andar e viver a rua", href: "/categoria/tenis", image: "/images/impact/category-footwear.png", count: products.filter((p) => p.category === "Tênis").length },
  { index: "03", name: "ACESSÓRIOS", description: "Bonés, bags e essenciais do corre", href: "/categoria/acessorios", image: "/images/impact/category-accessories.png", count: products.filter((p) => ["Bonés","Acessórios"].includes(p.category)).length },
];

export default function Home() {
  const featured = products.filter((p) => p.featured).slice(0,4);
  const sale = products.filter((p) => p.oldPrice).slice(0,4);
  return <>
    <section className="hero">
      <Image src="/images/impact/hero-skate.png" alt="Skatista usando streetwear preto em praça de concreto" fill priority sizes="100vw"/>
      <div className="hero-shade"/><div className="hero-index">DROP / 026</div>
      <div className="hero-copy"><span className="eyebrow light-text">IMPACT STREETWEAR · SKATE CULTURE</span><h1>RUA É<br/><i>MOVIMENTO.</i></h1><p>Curadoria direta para quem anda de skate, vive a cidade e veste atitude. Sem fantasia. Sem peça perdida.</p><div className="hero-buttons"><Link className="button light-button" href="/loja">VER TODO O CATÁLOGO <ArrowRight/></Link><Link className="button ghost-light" href="/loja?novos=1">NOVOS DROPS</Link></div></div>
      <div className="hero-scroll">ESCOLHA SUA CATEGORIA <ArrowDownRight/></div>
    </section>

    <section className="mono-marquee" aria-label="Benefícios da loja"><div>SALE ATÉ 30% OFF <span>✦</span> FRETE GRÁTIS ACIMA DE R$ 399 <span>✦</span> 5% OFF NO PIX <span>✦</span> CUPOM IMPACT10 <span>✦</span></div></section>

    <section className="shop-intro"><div><span className="eyebrow">COMPRE POR CATEGORIA</span><h2>ESCOLHA.<br/><i>VISTA. ANDE.</i></h2></div><p>Três caminhos simples para encontrar sua próxima peça.</p></section>
    <section className="department-grid">{departments.map((department) => <Link href={department.href} className="department-card" key={department.name}><div className="department-image"><Image src={department.image} alt={department.name} fill sizes="(max-width: 800px) 100vw, 33vw"/></div><div className="department-meta"><span>{department.index} / {String(department.count).padStart(2,"0")} PRODUTOS</span><h3>{department.name}</h3><p>{department.description}</p><b>EXPLORAR <ArrowRight/></b></div></Link>)}</section>

    <ProductSection index="01" kicker="CURADORIA DA SEMANA" title="DESTAQUES" href="/loja" items={featured}/>

    <section className="sale-editorial"><div className="sale-poster"><span>02 / PROMOÇÕES</span><b>SALE</b><p>ATÉ <strong>30%</strong> OFF</p></div><div className="sale-copy"><span className="eyebrow">PREÇO BAIXO / ATITUDE ALTA</span><h2>O DROP QUE<br/>CABE NO <i>BOLSO.</i></h2><p>Peças selecionadas com desconto real, preço anterior visível e mais 10% na primeira compra com o cupom abaixo.</p><div className="coupon-stamp"><small>USE O CUPOM</small><strong>IMPACT10</strong></div><Link className="button dark" href="/loja?ofertas=1">VER TODAS AS OFERTAS <ArrowRight/></Link></div></section>
    <ProductSection index="03" kicker="ÚLTIMAS UNIDADES" title="SALE AGORA" href="/loja?ofertas=1" items={sale} tone="dark"/>
    <section className="newsletter"><div><span className="eyebrow">IMPACT LIST</span><h2>ENTRE NO <i>MOVIMENTO.</i></h2><p>Drops, collabs e acesso antecipado. Sem spam.</p></div><form><label className="sr-only" htmlFor="newsletter">Seu e-mail</label><input id="newsletter" type="email" placeholder="SEU MELHOR E-MAIL" required/><button type="submit" aria-label="Cadastrar e-mail"><ArrowRight/></button></form></section>
  </>;
}

function ProductSection({ index, kicker, title, href, items, tone = "light" }: { index:string;kicker:string;title:string;href:string;items:typeof products;tone?:"light"|"dark" }) { return <section className={`home-product-section ${tone}`}><div className="section-head"><div><span className="eyebrow">{index} / {kicker}</span><h2>{title}</h2></div><Link href={href}>VER CATEGORIA <ArrowRight/></Link></div><div className="section-pad"><ProductGrid items={items}/></div></section>; }

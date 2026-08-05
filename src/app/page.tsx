import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { ProductGrid } from "@/components/product/product-grid";
import { brands, products } from "@/data/products";

const departments = [
  { index: "01", name: "ROUPAS", description: "Camisetas, moletons, calças e bermudas", href: "/categoria/roupas", image: "/images/impact/category-clothing.png", count: products.filter((p) => ["Camisetas","Moletons","Calças","Bermudas"].includes(p.category)).length },
  { index: "02", name: "TÊNIS", description: "Modelos para andar e viver a rua", href: "/categoria/tenis", image: "/images/impact/category-footwear.png", count: products.filter((p) => p.category === "Tênis").length },
  { index: "03", name: "ACESSÓRIOS", description: "Bonés, bags e essenciais do corre", href: "/categoria/acessorios", image: "/images/impact/category-accessories.png", count: products.filter((p) => ["Bonés","Acessórios"].includes(p.category)).length },
];

export default function Home() {
  const clothing = products.filter((p) => ["Camisetas","Moletons","Calças","Bermudas"].includes(p.category)).slice(0,4);
  const footwear = products.filter((p) => p.category === "Tênis").slice(0,4);
  const accessories = products.filter((p) => ["Bonés","Acessórios"].includes(p.category)).slice(0,4);
  return <>
    <section className="hero">
      <Image src="/images/impact/hero-skate.png" alt="Skatista usando streetwear preto em praça de concreto" fill priority sizes="100vw"/>
      <div className="hero-shade"/><div className="hero-index">DROP / 026</div>
      <div className="hero-copy"><span className="eyebrow light-text">IMPACT STREETWEAR · SKATE CULTURE</span><h1>RUA É<br/><i>MOVIMENTO.</i></h1><p>Curadoria direta para quem anda de skate, vive a cidade e veste atitude. Sem fantasia. Sem peça perdida.</p><div className="hero-buttons"><Link className="button light-button" href="/loja">VER TODO O CATÁLOGO <ArrowRight/></Link><Link className="button ghost-light" href="/loja?novos=1">NOVOS DROPS</Link></div></div>
      <div className="hero-scroll">ESCOLHA SUA CATEGORIA <ArrowDownRight/></div>
    </section>

    <section className="shop-intro"><div><span className="eyebrow">COMPRE POR CATEGORIA</span><h2>O QUE VOCÊ<br/>PROCURA <i>HOJE?</i></h2></div><p>Organizamos a loja em três departamentos principais. Entre direto na seleção certa e use os filtros para refinar por marca, tamanho e preço.</p></section>
    <section className="department-grid">{departments.map((department) => <Link href={department.href} className="department-card" key={department.name}><div className="department-image"><Image src={department.image} alt={department.name} fill sizes="(max-width: 800px) 100vw, 33vw"/></div><div className="department-meta"><span>{department.index} / {String(department.count).padStart(2,"0")} PRODUTOS</span><h3>{department.name}</h3><p>{department.description}</p><b>EXPLORAR <ArrowRight/></b></div></Link>)}</section>

    <ProductSection index="01" kicker="VISTA A RUA" title="ROUPAS" href="/categoria/roupas" items={clothing}/>
    <ProductSection index="02" kicker="PÉS NO CONCRETO" title="TÊNIS DE SKATE" href="/categoria/tenis" items={footwear} tone="dark"/>
    <ProductSection index="03" kicker="FECHE O KIT" title="ACESSÓRIOS" href="/categoria/acessorios" items={accessories}/>

    <section className="campaign clean-campaign"><Image src="/images/impact/hero-skate.png" alt="Skatista em campanha editorial IMPACT" fill sizes="100vw"/><div className="campaign-card"><span>IMPACT / MANIFESTO</span><h2>SEM POSE.<br/>SÓ <i>ATITUDE.</i></h2><Link className="button dark" href="/sobre">CONHEÇA A IMPACT <ArrowRight/></Link></div></section>

    <section className="brands" id="marcas"><div className="brand-head"><span className="eyebrow">04 / MARCAS DA CURADORIA</span><p>Encontre sua marca sem misturar o rolê.</p></div><div>{brands.map((brand) => <Link href={`/marca/${slug(brand)}`} key={brand}>{brand}</Link>)}</div></section>
    <section className="newsletter"><div><span className="eyebrow">IMPACT LIST</span><h2>ENTRE NO <i>MOVIMENTO.</i></h2><p>Drops, collabs e acesso antecipado. Sem spam.</p></div><form><label className="sr-only" htmlFor="newsletter">Seu e-mail</label><input id="newsletter" type="email" placeholder="SEU MELHOR E-MAIL" required/><button type="submit" aria-label="Cadastrar e-mail"><ArrowRight/></button></form></section>
  </>;
}

function ProductSection({ index, kicker, title, href, items, tone = "light" }: { index:string;kicker:string;title:string;href:string;items:typeof products;tone?:"light"|"dark" }) { return <section className={`home-product-section ${tone}`}><div className="section-head"><div><span className="eyebrow">{index} / {kicker}</span><h2>{title}</h2></div><Link href={href}>VER CATEGORIA <ArrowRight/></Link></div><div className="section-pad"><ProductGrid items={items}/></div></section>; }
function slug(value:string) { return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g,"-"); }

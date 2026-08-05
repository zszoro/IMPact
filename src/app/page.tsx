import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, MoveRight } from "lucide-react";
import { ProductGrid } from "@/components/product/product-grid";
import { brands, categories, products } from "@/data/products";

const categoryImages = [
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85",
];

export default function Home() {
  return <>
    <section className="hero">
      <Image src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=2000&q=90" alt="Editorial demonstrativo de moda urbana" fill priority sizes="100vw"/>
      <div className="hero-shade"/><div className="hero-index">DROP / 026</div>
      <div className="hero-copy"><span className="eyebrow light-text">NOVA COLEÇÃO · STREET ESSENTIALS</span><h1>IMPACT<br/><i>YOUR</i> STYLE.</h1><p>Peças que atravessam a cidade. Curadoria streetwear e skate para construir o seu próprio movimento.</p><div className="hero-buttons"><Link className="button light-button" href="/loja">COMPRAR AGORA <ArrowRight/></Link><Link className="button ghost-light" href="/loja?novos=1">VER LANÇAMENTOS</Link></div></div>
      <div className="hero-scroll">ROLE PARA DESCOBRIR <ArrowDownRight/></div>
    </section>

    <section className="manifest"><span>01 / CATEGORIAS</span><p>DA RUA<br/>PARA <em>O SEU CORPO.</em></p></section>
    <section className="category-grid">{categories.map((category,index) => <Link href={`/categoria/${slug(category)}`} className={`category-card c${index+1}`} key={category}><Image src={categoryImages[index]} alt={category} fill sizes="(max-width: 700px) 100vw, 33vw"/><div/><span>{String(index+1).padStart(2,"0")}</span><h3>{category.toUpperCase()}</h3><MoveRight/></Link>)}</section>

    <SectionHead index="02" kicker="CURADORIA DA RUA" title="MAIS VENDIDOS" href="/loja?ordem=mais-vendidos"/>
    <section className="section-pad"><ProductGrid items={[...products].sort((a,b) => b.sold-a.sold).slice(0,4)}/></section>

    <section className="campaign"><Image src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1800&q=90" alt="Campanha urbana demonstrativa" fill sizes="100vw"/><div className="campaign-card"><span>DROP 02 / 26</span><h2>NÃO SIGA<br/>A RUA.<br/><i>CRIE A SUA.</i></h2><Link className="button dark" href="/loja?novos=1">DESCOBRIR O DROP <ArrowRight/></Link></div></section>

    <SectionHead index="03" kicker="ACABOU DE CHEGAR" title="NOVOS DROPS" href="/loja?novos=1"/>
    <section className="section-pad"><ProductGrid items={products.filter((p) => p.isNew).slice(0,4)}/></section>

    <section className="sale-banner"><span>ATÉ 40% OFF</span><h2>IMPACT <i>SALE</i></h2><p>Seleção limitada. Quando acaba, acabou.</p><Link className="button light-button" href="/loja?ofertas=1">VER TODAS AS OFERTAS <ArrowRight/></Link></section>

    <section className="brands" id="marcas"><span className="eyebrow">04 / MARCAS DA CURADORIA</span><div>{brands.map((brand) => <Link href={`/marca/${slug(brand)}`} key={brand}>{brand}</Link>)}</div></section>

    <section className="newsletter"><div><span className="eyebrow">IMPACT LIST</span><h2>ENTRE NO <i>MOVIMENTO.</i></h2><p>Drops, collabs e acesso antecipado. Sem spam.</p></div><form><label className="sr-only" htmlFor="newsletter">Seu e-mail</label><input id="newsletter" type="email" placeholder="SEU MELHOR E-MAIL" required/><button type="submit" aria-label="Cadastrar e-mail"><ArrowRight/></button></form></section>
  </>;
}

function SectionHead({ index, kicker, title, href }: { index:string;kicker:string;title:string;href:string }) { return <div className="section-head"><div><span className="eyebrow">{index} / {kicker}</span><h2>{title}</h2></div><Link href={href}>VER TODOS <ArrowRight/></Link></div>; }
function slug(value:string) { return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g,"-"); }

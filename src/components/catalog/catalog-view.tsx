"use client";

import { useMemo, useState } from "react";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { brands, categories, products } from "@/data/products";
import { ProductGrid } from "@/components/product/product-grid";

export function CatalogView({ initialCategory, initialBrand }: { initialCategory?: string; initialBrand?: string }) {
  const params = useSearchParams();
  const [category, setCategory] = useState(""); const [brand, setBrand] = useState(initialBrand || "");
  const [onlyStock, setOnlyStock] = useState(false); const [sort, setSort] = useState(params.get("ordem") || "relevancia"); const [limit, setLimit] = useState(12); const [filterOpen, setFilterOpen] = useState(false);
  const offers = params.get("ofertas") === "1"; const news = params.get("novos") === "1";
  const scopedCategories = useMemo(() => initialCategory === "Roupas" ? ["Camisetas","Moletons","Calças","Bermudas"] : initialCategory === "Acessórios" ? ["Bonés","Acessórios"] : initialCategory ? [initialCategory] : categories, [initialCategory]);
  const items = useMemo(() => {
    const filtered = products.filter((p) => scopedCategories.includes(p.category) && (!category || slug(p.category) === slug(category)) && (!brand || slug(p.brand) === slug(brand)) && (!onlyStock || p.stock > 0) && (!offers || p.oldPrice) && (!news || p.isNew));
    const sorted = [...filtered].sort((a,b) => sort === "menor" ? a.price-b.price : sort === "maior" ? b.price-a.price : sort === "recentes" ? Number(b.isNew)-Number(a.isNew) : b.sold-a.sold);
    return sorted.sort((a, b) => a.id === "20" ? 1 : b.id === "20" ? -1 : 0);
  }, [category,brand,onlyStock,offers,news,sort,scopedCategories]);
  const clear = () => { setCategory("");setBrand("");setOnlyStock(false); };
  return <div className="catalog-page"><div className="page-hero"><span className="eyebrow">CURADORIA IMPACT</span><h1>{initialCategory || initialBrand || (offers ? "SALE" : news ? "NOVOS DROPS" : "LOJA")}</h1><p>Produtos demonstrativos organizados por departamento. Refine a seleção por tipo, marca e disponibilidade.</p><nav className="catalog-shortcuts" aria-label="Departamentos"><Link className={initialCategory === "Roupas" ? "active" : ""} href="/categoria/roupas">ROUPAS</Link><Link className={initialCategory === "Tênis" ? "active" : ""} href="/categoria/tenis">TÊNIS</Link><Link className={initialCategory === "Acessórios" ? "active" : ""} href="/categoria/acessorios">ACESSÓRIOS</Link><Link href="/loja">VER TUDO</Link></nav></div>
    <div className="catalog-toolbar"><span>{items.length} PRODUTOS</span><button className="filter-trigger" onClick={() => setFilterOpen(!filterOpen)}><SlidersHorizontal/> FILTROS</button><label>ORDENAR POR <select value={sort} onChange={(e) => setSort(e.target.value)}><option value="relevancia">Mais vendidos</option><option value="recentes">Mais recentes</option><option value="menor">Menor preço</option><option value="maior">Maior preço</option></select><ChevronDown/></label></div>
    <div className={`catalog-layout ${filterOpen ? "filters-open" : ""}`}><aside className="filters"><button className="filter-close" onClick={() => setFilterOpen(false)}><X/> FECHAR</button><Filter title="CATEGORIA" items={scopedCategories} value={category} setValue={setCategory}/><Filter title="MARCA" items={brands} value={brand} setValue={setBrand}/><div className="filter-group"><strong>DISPONIBILIDADE</strong><label className="check"><input type="checkbox" checked={onlyStock} onChange={(e) => setOnlyStock(e.target.checked)}/> Somente em estoque</label></div><button className="clear-filters" onClick={clear}>LIMPAR FILTROS</button></aside>
      <div className="catalog-results">{items.length ? <><ProductGrid items={items.slice(0,limit)}/>{limit < items.length && <button className="button dark load-more" onClick={() => setLimit((n) => n+8)}>CARREGAR MAIS</button>}</> : <div className="empty"><h3>Nenhum produto encontrado.</h3><p>Remova alguns filtros para ver mais itens da curadoria.</p><button className="button dark" onClick={clear}>LIMPAR FILTROS</button></div>}</div></div>
  </div>;
}

function Filter({ title, items, value, setValue }:{title:string;items:string[];value:string;setValue:(value:string)=>void}) { return <div className="filter-group"><strong>{title}</strong>{items.map((item) => <label className="check" key={item}><input type="checkbox" checked={value===item} onChange={() => setValue(value===item ? "" : item)}/>{item}</label>)}</div>; }
function slug(value:string){return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-");}

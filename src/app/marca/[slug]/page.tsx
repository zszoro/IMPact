import { Suspense } from "react";
import { brands } from "@/data/products";
import { CatalogView } from "@/components/catalog/catalog-view";

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const brand = brands.find((item) => normalize(item) === slug); return <Suspense fallback={<div className="loading-page">Carregando…</div>}><CatalogView initialBrand={brand || slug}/></Suspense>; }
function normalize(value:string){return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-");}

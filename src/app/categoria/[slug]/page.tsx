import { Suspense } from "react";
import { categories } from "@/data/products";
import { CatalogView } from "@/components/catalog/catalog-view";

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const category = categories.find((item) => normalize(item) === slug); return <Suspense fallback={<div className="loading-page">Carregando…</div>}><CatalogView initialCategory={category || slug}/></Suspense>; }
function normalize(value:string){return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-");}

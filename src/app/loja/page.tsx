import { Suspense } from "react";
import { CatalogView } from "@/components/catalog/catalog-view";

export default function StorePage() { return <Suspense fallback={<div className="loading-page">Carregando catálogo…</div>}><CatalogView/></Suspense>; }

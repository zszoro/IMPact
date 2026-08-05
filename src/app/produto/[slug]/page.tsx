import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product/product-detail";
import { ProductGrid } from "@/components/product/product-grid";
import { products } from "@/data/products";

export function generateStaticParams(){ return products.map((product)=>({slug:product.slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const product=products.find((p)=>p.slug===slug);return {title:product?.name||"Produto",description:product?.description};}
export default async function ProductPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const product=products.find((p)=>p.slug===slug);if(!product)notFound();const related=products.filter((p)=>p.category===product.category&&p.id!==product.id).slice(0,4);return <><ProductDetail product={product}/><div className="section-head compact-head"><div><span className="eyebrow">VOCÊ TAMBÉM PODE CURTIR</span><h2>MESMA VIBE</h2></div></div><section className="section-pad"><ProductGrid items={related}/></section></>;}

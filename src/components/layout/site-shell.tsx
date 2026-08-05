"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Show, UserButton } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, User, X, Minus, Plus, Trash2, ArrowRight, MessageCircle } from "lucide-react";
import { products, money } from "@/data/products";
import { useShop } from "@/store/shop-store";

const nav = [
  ["Novidades", "/loja?novos=1"], ["Roupas", "/categoria/roupas"], ["Tênis", "/categoria/tenis"],
  ["Acessórios", "/categoria/acessorios"], ["Marcas", "/#marcas"], ["Sale", "/loja?ofertas=1"],
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const shop = useShop();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  useEffect(() => { const onScroll = () => setCompact(window.scrollY > 36); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll); }, []);
  useEffect(() => { const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") { shop.setCartOpen(false); shop.setSearchOpen(false); setMobileOpen(false); } }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, [shop]);
  if (pathname.startsWith("/sign-in") || pathname.startsWith("/sign-up")) return <main className="auth-only">{children}</main>;
  return <>
    <div className="demo-bar">CATÁLOGO DEMONSTRATIVO — produtos, estoque, frete e pagamento ainda não representam operação real</div>
    <div className="ticker"><div>FRETE GRÁTIS ACIMA DE R$ 399&nbsp;&nbsp;•&nbsp;&nbsp; ATÉ 10X SEM JUROS&nbsp;&nbsp;•&nbsp;&nbsp; 5% OFF NO PIX&nbsp;&nbsp;•&nbsp;&nbsp; TROCA FÁCIL EM 30 DIAS&nbsp;&nbsp;•&nbsp;&nbsp; FRETE GRÁTIS ACIMA DE R$ 399</div></div>
    <header className={`site-header ${compact ? "is-compact" : ""}`}>
      <button className="icon-button mobile-only" onClick={() => setMobileOpen(true)} aria-label="Abrir menu"><Menu /></button>
      <Link href="/" className="logo" aria-label="Impact, início">IMPACT<span>.</span></Link>
      <nav className="desktop-nav" aria-label="Navegação principal">{nav.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}</nav>
      <div className="header-actions">
        <button className="icon-button" onClick={() => shop.setSearchOpen(true)} aria-label="Pesquisar"><Search /></button>
        <Show when="signed-out"><Link className="icon-button desktop-icon" href="/sign-in" aria-label="Entrar na minha conta"><User /></Link></Show>
        <Show when="signed-in"><div className="header-user desktop-icon"><UserButton/></div></Show>
        <Link className="icon-button desktop-icon" href="/favoritos" aria-label="Favoritos"><Heart /></Link>
        <button className="icon-button bag-button" onClick={() => shop.setCartOpen(true)} aria-label={`Carrinho com ${shop.cartCount} itens`}><ShoppingBag />{shop.cartCount > 0 && <b>{shop.cartCount}</b>}</button>
      </div>
    </header>
    <main>{children}</main>
    <Footer />
    {mobileOpen && <div className="overlay" onMouseDown={(e) => e.currentTarget === e.target && setMobileOpen(false)}><aside className="mobile-menu"><button className="close-button" onClick={() => setMobileOpen(false)} aria-label="Fechar menu"><X /></button><div className="logo">IMPACT<span>.</span></div><Show when="signed-out"><Link href="/sign-in" onClick={() => setMobileOpen(false)}>ENTRAR <ArrowRight/></Link></Show><Show when="signed-in"><Link href="/conta" onClick={() => setMobileOpen(false)}>MINHA CONTA <ArrowRight/></Link></Show>{nav.map(([label, href]) => <Link key={label} href={href} onClick={() => setMobileOpen(false)}>{label}<ArrowRight /></Link>)}</aside></div>}
    {shop.cartOpen && <CartDrawer />}
    {shop.searchOpen && <SearchPanel />}
    {shop.toast && <div className="toast" role="status">{shop.toast.message}</div>}
  </>;
}

function CartDrawer() {
  const shop = useShop();
  return <div className="overlay" onMouseDown={(e) => e.currentTarget === e.target && shop.setCartOpen(false)}>
    <aside className="drawer" role="dialog" aria-modal="true" aria-label="Seu carrinho">
      <div className="drawer-head"><div><span className="eyebrow">SEU CARRINHO</span><h2>{shop.cartCount} {shop.cartCount === 1 ? "ITEM" : "ITENS"}</h2></div><button className="close-button" onClick={() => shop.setCartOpen(false)} aria-label="Fechar carrinho"><X /></button></div>
      <div className="drawer-body">{shop.cart.length === 0 ? <div className="empty"><ShoppingBag size={42}/><h3>Seu carrinho está vazio.</h3><p>Seu próximo drop favorito pode estar a um clique.</p><Link className="button dark" href="/loja" onClick={() => shop.setCartOpen(false)}>EXPLORAR PRODUTOS</Link></div> : shop.cart.map((item, index) => { const product = products.find((p) => p.id === item.productId)!; return <article className="cart-item" key={`${item.productId}-${item.size}-${item.color}`}><Image src={product.images[0]} alt={product.name} width={110} height={130}/><div><span>{product.brand}</span><h3>{product.name}</h3><small>{item.color} / {item.size}</small><strong>{money(product.price * item.quantity)}</strong><div className="quantity"><button onClick={() => shop.updateQuantity(index, item.quantity - 1)} aria-label="Diminuir"><Minus/></button><span>{item.quantity}</span><button onClick={() => shop.updateQuantity(index, item.quantity + 1)} aria-label="Aumentar"><Plus/></button><button className="trash" onClick={() => shop.removeFromCart(index)} aria-label="Remover"><Trash2/></button></div></div></article>; })}</div>
      {shop.cart.length > 0 && <div className="drawer-summary"><div><span>Subtotal</span><strong>{money(shop.subtotal)}</strong></div><small>Frete e descontos calculados no checkout.</small><Link className="button accent" href="/checkout" onClick={() => shop.setCartOpen(false)}>IR PARA CHECKOUT <ArrowRight/></Link><button className="text-button" onClick={() => shop.setCartOpen(false)}>Continuar comprando</button></div>}
    </aside>
  </div>;
}

function SearchPanel() {
  const shop = useShop(); const [query, setQuery] = useState(""); const [debounced, setDebounced] = useState("");
  useEffect(() => { const timer = setTimeout(() => setDebounced(query), 250); return () => clearTimeout(timer); }, [query]);
  const normalized = debounced.toLowerCase(); const results = normalized.length < 2 ? [] : products.filter((p) => [p.name,p.brand,p.category,p.sku,...p.tags].join(" ").toLowerCase().includes(normalized)).slice(0,6);
  return <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Pesquisa de produtos"><div className="search-box"><div className="search-input"><Search/><input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Busque por produto, marca, categoria ou SKU" aria-label="Digite sua pesquisa"/><button onClick={() => shop.setSearchOpen(false)} aria-label="Fechar pesquisa"><X/></button></div>
    <div className="search-content">{debounced.length < 2 ? <div><span className="eyebrow">BUSCAS POPULARES</span><div className="chips">{["Chronic","Camiseta","Vans","Tênis","Moletom"].map((item) => <button onClick={() => setQuery(item)} key={item}>{item}</button>)}</div></div> : results.length ? <><span className="eyebrow">{results.length} RESULTADOS</span><div className="search-results">{results.map((p) => <Link href={`/produto/${p.slug}`} onClick={() => shop.setSearchOpen(false)} key={p.id}><Image src={p.images[0]} alt={p.name} width={76} height={92}/><div><small>{p.brand} • {p.stock ? "Em estoque" : "Indisponível"}</small><h3>{p.name}</h3><strong>{money(p.price)}</strong>{p.oldPrice && <del>{money(p.oldPrice)}</del>}</div><ArrowRight/></Link>)}</div></> : <div className="empty"><Search/><h3>Não encontramos produtos para sua busca.</h3><p>Tente “camiseta”, “tênis” ou uma das marcas da curadoria.</p></div>}</div></div></div>;
}

function Footer() { return <footer><div className="footer-top"><div><div className="logo light">IMPACT<span>.</span></div><p>Streetwear & skate para quem não passa despercebido.</p><div className="social"><MessageCircle/><span>@impactstreetwear</span></div></div><FooterCol title="INSTITUCIONAL" links={[["Sobre a Impact","/sobre"],["Contato","/contato"],["FAQ","/faq"]]}/><FooterCol title="ATENDIMENTO" links={[["Central de ajuda","/ajuda"],["Trocas e devoluções","/trocas"],["Entrega","/entrega"]]}/><FooterCol title="CATEGORIAS" links={[["Camisetas","/categoria/camisetas"],["Moletons","/categoria/moletons"],["Calças","/categoria/calcas"],["Tênis","/categoria/tenis"],["Acessórios","/categoria/acessorios"]]}/></div><div className="footer-bottom"><span>© 2026 IMPACT — projeto demonstrativo.</span><span>Privacidade · Termos · Trocas</span></div></footer>; }
function FooterCol({ title, links }: { title:string; links:string[][] }) { return <div className="footer-col"><strong>{title}</strong>{links.map(([label,href]) => <Link href={href} key={label}>{label}</Link>)}</div>; }

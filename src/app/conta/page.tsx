import { UserButton } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";
import { AccountOrders } from "@/components/account/account-orders";

export default async function AccountPage() {
  const user = await currentUser();
  const name = user?.firstName || user?.username || "skatista";
  const email = user?.primaryEmailAddress?.emailAddress;
  return <div className="standard-page account-page">
    <div className="page-hero account-hero"><div><span className="eyebrow">MINHA IMPACT</span><h1>OLÁ, {name.toUpperCase()}.</h1><p>{email} · Sua conta e seus pedidos estão protegidos.</p></div><div className="account-avatar"><UserButton showName appearance={{ variables: { colorPrimary: "#080808" } }}/><small>CLIQUE PARA GERENCIAR OU SAIR</small></div></div>
    <section className="account-orders-head"><span className="eyebrow">HISTÓRICO</span><h2>SEUS PEDIDOS</h2></section>
    <AccountOrders/>
  </div>;
}

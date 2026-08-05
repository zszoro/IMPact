import Link from "next/link";
import { ArrowLeft, Heart, PackageCheck, ShieldCheck } from "lucide-react";

export const authAppearance = {
  variables: {
    colorPrimary: "#9dff00",
    colorBackground: "#111111",
    colorText: "#ffffff",
    colorTextSecondary: "#9b9b9b",
    colorInputBackground: "#191919",
    colorInputText: "#ffffff",
    colorRing: "rgba(157, 255, 0, .45)",
    borderRadius: "10px",
    fontFamily: "var(--font-body), sans-serif",
  },
  options: {
    socialButtonsVariant: "blockButton" as const,
    socialButtonsPlacement: "bottom" as const,
  },
  elements: {
    rootBox: "impact-clerk-root",
    cardBox: "impact-clerk-box",
    card: "impact-clerk-card",
    headerTitle: "impact-clerk-title",
    headerSubtitle: "impact-clerk-subtitle",
    formButtonPrimary: "impact-clerk-button",
    formFieldInput: "impact-clerk-input",
    footer: "impact-clerk-footer",
  },
};

export function AuthLayout({ children, mode }: { children: React.ReactNode; mode: "entrar" | "cadastro" }) {
  return <div className="auth-screen">
    <div className="auth-slime" aria-hidden="true"><i/><i/><i/><i/><i/><b/></div>
    <Link className="auth-back" href="/"><ArrowLeft/> VOLTAR À LOJA</Link>
    <section className="auth-stage">
      <div className="auth-brand-panel">
        <Link href="/" className="auth-logo">IMPACT<span>.</span></Link>
        <div className="auth-pitch">
          <span className="eyebrow">MINHA IMPACT / ACESSO</span>
          <h1>SEU CORRE.<br/><i>NO MESMO LUGAR.</i></h1>
          <p>Entre para acompanhar seus pedidos e manter sua experiência na IMPACT protegida.</p>
          <ul>
            <li><PackageCheck/><span><b>Pedidos organizados</b><small>Acompanhe tudo em um só lugar.</small></span></li>
            <li><Heart/><span><b>Favoritos sempre à mão</b><small>Continue sua curadoria quando quiser.</small></span></li>
            <li><ShieldCheck/><span><b>Conta protegida</b><small>Sessões seguras e recuperação de acesso.</small></span></li>
          </ul>
        </div>
        <small>IMPACT · STREETWEAR & SKATE</small>
      </div>
      <div className="auth-form-panel">
        <div className="auth-mode"><span>{mode === "entrar" ? "BEM-VINDO DE VOLTA" : "FAÇA PARTE DO MOVIMENTO"}</span><b>{mode === "entrar" ? "ENTRAR" : "CADASTRO"}</b></div>
        {children}
      </div>
    </section>
  </div>;
}

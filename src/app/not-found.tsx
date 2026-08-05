import Link from "next/link";
export default function NotFound(){return <div className="error-page"><span>404</span><h1>ESSA RUA NÃO EXISTE.</h1><p>O caminho mudou ou o produto saiu de cena.</p><Link className="button accent" href="/loja">VOLTAR PARA A LOJA</Link></div>;}

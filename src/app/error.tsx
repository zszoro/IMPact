"use client";
export default function ErrorPage({reset}:{reset:()=>void}){return <div className="error-page"><span>ERRO DE REDE</span><h1>ALGO SAIU DA LINHA.</h1><p>Não foi possível concluir esta ação.</p><button className="button accent" onClick={reset}>TENTAR NOVAMENTE</button></div>}

import Link from "next/link";
import { notFound } from "next/navigation";
const content:Record<string,{title:string;body:string}>={
  contato:{title:"FALE COM A IMPACT",body:"Canal demonstrativo. Cadastre telefone, WhatsApp, e-mail e horário reais antes da publicação."},
  faq:{title:"PERGUNTAS FREQUENTES",body:"Organize aqui dúvidas reais sobre produtos, tamanhos, pagamentos e pedidos."},
  ajuda:{title:"CENTRAL DE AJUDA",body:"Esta estrutura está pronta para receber artigos de atendimento e acompanhamento de solicitações."},
  trocas:{title:"TROCAS E DEVOLUÇÕES",body:"Insira a política oficial, os prazos legais e o procedimento operacional da IMPACT antes de vender."},
  entrega:{title:"ENTREGAS",body:"Os cálculos atuais são demonstrativos. Configure transportadora, origem e regras de frete para exibir prazos reais."},
};
export default async function InfoPage({params}:{params:Promise<{page:string}>}){const{page}=await params;const item=content[page];if(!item)notFound();return <div className="error-page info-page"><span>IMPACT / INFO</span><h1>{item.title}</h1><p>{item.body}</p><Link className="button accent" href="/">VOLTAR AO INÍCIO</Link></div>}

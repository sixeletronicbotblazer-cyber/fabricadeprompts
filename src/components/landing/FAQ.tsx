"use client";

import { FadeIn } from "./FadeIn";

const faqItems = [
  {
    q: "Qual a diferença entre o Básico e o Completo?",
    a: "O Básico inclui 200 prompts selecionados com formatos essenciais. O Completo tem mais de 500 prompts, todos os formatos, videoaulas práticas, atualizações semanais e acesso vitalício. Ambos são pagamento único.",
  },
  {
    q: "O que está incluído nas videoaulas?",
    a: "As videoaulas do plano Completo ensinam como criar vídeos com IA usando os prompts da biblioteca. São aulas práticas que mostram o passo a passo, do comando ao vídeo pronto.",
  },
  {
    q: "Como funcionam as atualizações semanais?",
    a: "O plano Completo recebe novos prompts toda semana — os mais bombados, compartilhados e virais do momento. O Básico não inclui essas atualizações.",
  },
  {
    q: "Posso acessar no celular?",
    a: "Sim. A biblioteca abre pelo navegador do celular, tablet ou computador, em qualquer plano.",
  },
  {
    q: "O acesso é vitalício?",
    a: "O plano Completo oferece acesso vitalício à biblioteca completa. O Básico concede acesso aos prompts incluídos no plano, também sem mensalidade.",
  },
  {
    q: "Como funciona a garantia de 7 dias?",
    a: "Se dentro de 7 dias você sentir que a biblioteca não é para você, devolvemos seu dinheiro. Sem burocracia. Aplica-se a ambos os planos.",
  },
  {
    q: "Como recebo após a compra?",
    a: "Você recebe as instruções pelo fluxo de entrega configurado no checkout, incluindo o link de acesso à biblioteca conforme o plano escolhido.",
  },
];

export function FAQ() {
  return (
    <section className="py-10 md:py-14">
      <div className="max-w-[690px] mx-auto px-6">
        <h3 className="text-center font-[family-name:var(--font-space-grotesk)] text-[26px] font-bold mb-4">
          Perguntas frequentes
        </h3>
        {faqItems.map((item, i) => (
          <details key={i} className="bg-[#131418] border border-[#25262c] rounded-[9px] px-4 py-3.5 my-2 group">
            <summary className="cursor-pointer text-[13px] font-extrabold list-none flex items-center justify-between">
              {item.q}
              <span className="text-[#A7A7B1] ml-2 transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="text-xs text-[#a0a1ac] leading-relaxed mt-2">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

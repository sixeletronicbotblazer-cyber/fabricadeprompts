"use client";

import { FadeIn } from "./FadeIn";

export function FinalCTA() {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById("planos");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="py-10 md:py-14">
      <div className="max-w-[630px] mx-auto px-6 text-center">
        <FadeIn>
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-[clamp(30px,4vw,43px)] leading-[1.15] tracking-[-0.055em] mb-3">
            Comece agora.{" "}
            <span className="text-[#FA2D62]">Sem travar na ideia.</span>
          </h2>
          <p className="text-[#A7A7B1] text-sm leading-relaxed mb-5">
            Do essencial ao completo. Escolha o plano que faz sentido para você.
          </p>
          <a
            href="#planos"
            onClick={handleClick}
            className="inline-flex items-center justify-center gap-3 bg-[#FA2D62] text-white px-7 py-4 rounded-[10px] text-[13px] font-black shadow-[0_15px_32px_rgba(250,45,98,0.18)] hover:translate-y-[-2px] hover:brightness-110 transition-all duration-200 cta-glow"
          >
            VER OS PLANOS →
          </a>
        </FadeIn>
      </div>
    </section>
  );
}

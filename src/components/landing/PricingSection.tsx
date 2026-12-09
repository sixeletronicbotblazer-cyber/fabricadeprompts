"use client";

import { useState, useCallback } from "react";
import { FadeIn } from "./FadeIn";
import {
  BookOpen, Eye, RefreshCw, Zap, Video, Shield, Smartphone, Check,
} from "lucide-react";

/* ─── Checkout URLs (Perfect Pay) ─── */
const CHECKOUT_COMPLETO_2990 = "https://checkout.perfectpay.com.br/pay/PPU38CQFSJG";
const CHECKOUT_BASICO_1790 = "https://go.perfectpay.com.br/PPU38CQFSJE";
const CHECKOUT_UPGRADE_2490 = "https://checkout.perfectpay.com.br/pay/PPU38CQFSJH";

/* ─── Benefits ─── */
const completoBenefits = [
  { icon: BookOpen, text: "Mais de 500 prompts organizados" },
  { icon: Eye, text: "Pré-visualizações e referências" },
  { icon: Zap, text: "Todos os formatos de vídeo" },
  { icon: Video, text: "Videoaulas práticas para criar com IA" },
  { icon: RefreshCw, text: "Atualizações semanais" },
  { icon: Shield, text: "Acesso vitalício à biblioteca completa" },
  { icon: Smartphone, text: "Garantia de 7 dias" },
];

const basicoBenefits = [
  "200 prompts selecionados",
  "Pré-visualização dos exemplos",
  "Formatos essenciais",
  "Acesso pelo celular, tablet e computador",
];

/* ─── Upgrade Popup ─── */
function UpgradePopup({
  open,
  onClose,
  onAccept,
  onDecline,
}: {
  open: boolean;
  onClose: () => void;
  onAccept: () => void;
  onDecline: () => void;
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Oferta especial de upgrade"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-[460px] bg-gradient-to-br from-[#16121a] to-[#0d0d10] border border-[#6b273b] rounded-[20px] px-6 py-7 shadow-[0_0_80px_rgba(250,45,98,0.12)] max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-[#7e7d87] hover:text-white text-lg transition-colors"
          aria-label="Fechar"
        >
          ✕
        </button>

        {/* Selo */}
        <span className="inline-block bg-[#FA2D62]/15 text-[#FA2D62] text-[10px] font-black tracking-[0.08em] rounded-full px-3 py-1.5 border border-[#FA2D62]/30 uppercase">
          Oferta especial para você
        </span>

        {/* Headline */}
        <h3 className="font-[family-name:var(--font-space-grotesk)] text-[clamp(22px,3vw,28px)] leading-[1.15] tracking-[-0.04em] mt-4 mb-2 font-bold">
          Antes de ficar só com o Básico...
        </h3>
        <p className="text-[#A7A7B1] text-[13px] leading-relaxed mb-4">
          Por apenas <strong className="text-white">R$7 a mais</strong>, você pode levar a Fábrica de Prompts COMPLETA, com acesso vitalício e sem mensalidades.
        </p>

        {/* Comparison */}
        <div className="grid grid-cols-2 gap-2.5 mb-5">
          <div className="bg-[#1a1a1e] border border-[#27272E] rounded-[12px] p-3.5 text-center">
            <p className="text-[10px] text-[#7e7d87] font-bold uppercase tracking-wider mb-1">Básico</p>
            <p className="text-xs text-[#b0b0b8]">200 prompts</p>
            <p className="text-white font-black text-lg mt-1">R$17,90</p>
          </div>
          <div className="bg-[#1c1118] border border-[#6b273b] rounded-[12px] p-3.5 text-center shadow-[0_0_20px_rgba(250,45,98,0.08)]">
            <p className="text-[10px] text-[#FA2D62] font-bold uppercase tracking-wider mb-1">Upgrade Completo</p>
            <p className="text-xs text-[#d4d4dc]">500+ prompts + videoaulas + atualizações</p>
          </div>
        </div>

        {/* Price highlight */}
        <div className="text-center mb-4">
          <p className="text-[10px] text-[#7e7d87] uppercase tracking-wider font-bold mb-1">
            Seu acesso completo com condição especial
          </p>
          <p className="text-[#85858f] text-sm line-through">R$29,90</p>
          <p className="text-[clamp(42px,7vw,58px)] font-black tracking-[-0.075em] leading-[1.13] mt-1 mb-1">
            <small className="text-[0.32em] align-middle tracking-[-0.02em]">R$</small>24,90
          </p>
          <p className="text-[#34e3b4] text-xs font-bold">Economize R$5 em relação ao valor normal do Completo</p>
        </div>

        {/* Benefits */}
        <div className="space-y-2 text-left max-w-[340px] mx-auto mb-5">
          {[
            "Biblioteca completa com mais de 500 prompts",
            "Todos os formatos disponíveis",
            "Videoaulas práticas",
            "Atualizações semanais",
            "Acesso vitalício",
            "Pagamento único",
          ].map((t) => (
            <div key={t} className="flex items-start gap-2">
              <Check className="size-3.5 text-[#34e3b4] mt-0.5 flex-shrink-0" />
              <span className="text-[12px] text-[#d4d4dc] leading-snug">{t}</span>
            </div>
          ))}
        </div>

        {/* CTA Principal */}
        <button
          onClick={onAccept}
          className="w-full inline-flex items-center justify-center gap-2 bg-[#FA2D62] text-white px-6 py-3.5 rounded-[10px] text-[13px] font-black shadow-[0_15px_32px_rgba(250,45,98,0.18)] hover:translate-y-[-2px] hover:brightness-110 transition-all duration-200 cta-glow"
        >
          SIM! QUERO O COMPLETO POR R$24,90 →
        </button>
        <p className="text-[11px] text-[#7e7d87] text-center mt-2">
          Uma única compra. Sem mensalidades.
        </p>

        {/* Secondary option */}
        <button
          onClick={onDecline}
          className="w-full mt-4 text-center text-[12px] text-[#85858f] hover:text-[#b0b0b8] underline underline-offset-2 transition-colors py-2"
        >
          Não, prefiro continuar com o Básico de R$17,90
        </button>
      </div>
    </div>
  );
}

/* ─── Pricing Section ─── */
export function PricingSection() {
  const [popupOpen, setPopupOpen] = useState(false);
  const [declinedUpgrade, setDeclinedUpgrade] = useState(false);

  /* Completo R$29,90 */
  const handleCompleto = useCallback(() => {
    if (typeof window.fbq === "function") fbq("track", "InitiateCheckout", { content_name: "Completo_2990", currency: "BRL", value: 29.9 });
    window.location.href = CHECKOUT_COMPLETO_2990;
  }, []);

  /* Básico — opens popup */
  const handleBasico = useCallback(() => {
    if (typeof window.fbq === "function") fbq("track", "ViewContent", { content_name: "UpgradePopup_Opened" });
    setPopupOpen(true);
  }, []);

  /* Accept upgrade R$24,90 */
  const handleAcceptUpgrade = useCallback(() => {
    if (typeof window.fbq === "function") fbq("track", "InitiateCheckout", { content_name: "Upgrade_2490", currency: "BRL", value: 24.9 });
    window.location.href = CHECKOUT_UPGRADE_2490;
  }, []);

  /* Decline upgrade — go to Básico checkout */
  const handleDeclineUpgrade = useCallback(() => {
    setDeclinedUpgrade(true);
    setPopupOpen(false);
    if (typeof window.fbq === "function") fbq("track", "InitiateCheckout", { content_name: "Basico_1790", currency: "BRL", value: 17.9 });
    window.location.href = CHECKOUT_BASICO_1790;
  }, []);

  /* Close popup (X / Escape / backdrop) */
  const handleClosePopup = useCallback(() => {
    setPopupOpen(false);
  }, []);

  return (
    <>
      <section id="planos" className="py-16 md:py-20 bg-[#060607]">
        <div className="max-w-[860px] mx-auto px-6">
          {/* Header */}
          <FadeIn>
            <div className="text-center mb-10">
              <span className="inline-flex items-center border border-[#3c1c27] bg-[#160e12] text-[#FA2D62] text-[10px] font-black tracking-[0.15em] uppercase px-3.5 py-2 rounded-[40px]">
                Escolha seu acesso
              </span>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-[clamp(30px,4vw,43px)] leading-[1.15] tracking-[-0.055em] mt-4 mb-2">
                Escolha seu acesso.<br />
                <span className="text-[#FA2D62]">Comece a criar sem travar.</span>
              </h2>
              <p className="text-[#A7A7B1] text-sm leading-relaxed max-w-[520px] mx-auto">
                Comece com o essencial ou tenha a biblioteca completa para usar quando quiser. Pagamento único nos dois planos.
              </p>
            </div>
          </FadeIn>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-5 items-start">
            {/* ─── COMPLETO VITALÍCIO ─── */}
            <FadeIn delay={0.08}>
              <div className="bg-gradient-to-br from-[#1c1118] to-[#100f13] border border-[#6b273b] rounded-[20px] px-6 py-7 shadow-[0_0_65px_rgba(237,36,93,0.07)] md:order-1 order-1">
                {/* Badges */}
                <div className="flex flex-wrap gap-2 justify-center">
                  <span className="inline-block bg-[#FA2D62] text-[10px] font-black tracking-[0.08em] rounded-full px-3.5 py-1.5 uppercase text-white">
                    Mais vantajoso
                  </span>
                  <span className="inline-block bg-[#ec2d5b]/20 text-[#FA2D62] text-[10px] font-black tracking-[0.08em] rounded-full px-3.5 py-1.5 border border-[#FA2D62]/30">
                    Acesso vitalício
                  </span>
                </div>

                <h3 className="mt-5 mb-1 font-[family-name:var(--font-space-grotesk)] text-[22px] font-bold text-center">
                  PromptVault Completo — Acesso Vitalício
                </h3>

                {/* Price */}
                <div className="text-center mt-3">
                  <p className="text-[clamp(52px,7vw,76px)] font-black tracking-[-0.075em] leading-[1.13] mb-1.5">
                    <small className="text-[0.32em] align-middle tracking-[-0.02em]">R$</small>29,90
                  </p>
                  <p className="text-[#afb0bb] text-xs">Pagamento único • Sem mensalidades</p>
                </div>

                {/* Benefits */}
                <div className="mt-5 space-y-2.5 text-left max-w-[360px] mx-auto">
                  {completoBenefits.map((b, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <div className="mt-0.5 flex-shrink-0">
                        <b.icon className="size-3.5 text-[#34e3b4]" />
                      </div>
                      <span className="text-[12px] text-[#d4d4dc] leading-snug">{b.text}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <button
                  onClick={handleCompleto}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#FA2D62] text-white px-7 py-4 rounded-[10px] text-[13px] font-black shadow-[0_15px_32px_rgba(250,45,98,0.18)] hover:translate-y-[-2px] hover:brightness-110 transition-all duration-200 mt-6 cta-glow"
                >
                  QUERO O COMPLETO VITALÍCIO →
                </button>
                <p className="text-[11px] text-[#7e7d87] text-center mt-2">
                  Após o pagamento, você recebe instruções para acessar a biblioteca.
                </p>
              </div>
            </FadeIn>

            {/* ─── BÁSICO ─── */}
            <FadeIn delay={0.15}>
              <div className="bg-[#141519] border border-[#2a2a32] rounded-[20px] px-6 py-7 md:order-2 order-2">
                {/* Badge */}
                <span className="inline-block bg-[#27272E] text-[#A7A7B1] text-[10px] font-bold tracking-[0.08em] rounded-full px-3.5 py-1.5 uppercase">
                  Essencial
                </span>

                <h3 className="mt-4 mb-1 font-[family-name:var(--font-space-grotesk)] text-[20px] font-bold text-center">
                  PromptVault Básico
                </h3>

                {/* Price */}
                <div className="text-center mt-3">
                  <p className="text-[clamp(40px,6vw,56px)] font-black tracking-[-0.075em] leading-[1.13] mb-1.5">
                    <small className="text-[0.32em] align-middle tracking-[-0.02em]">R$</small>17,90
                  </p>
                  <p className="text-[#afb0bb] text-xs">Pagamento único • Acesso aos essenciais</p>
                </div>

                {/* Benefits */}
                <div className="mt-5 space-y-2.5 text-left max-w-[300px] mx-auto">
                  {basicoBenefits.map((b) => (
                    <div key={b} className="flex items-start gap-2.5">
                      <Check className="size-3.5 text-[#A7A7B1] mt-0.5 flex-shrink-0" />
                      <span className="text-[12px] text-[#b0b0b8] leading-snug">{b}</span>
                    </div>
                  ))}
                  {/* Exclusions */}
                  <div className="border-t border-[#27272E] pt-2.5 mt-2.5 space-y-1.5">
                    <p className="text-[11px] text-[#6e6e78]">✗ Sem os 500+ prompts do Completo</p>
                    <p className="text-[11px] text-[#6e6e78]">✗ Sem atualizações semanais</p>
                    <p className="text-[11px] text-[#6e6e78]">✗ Sem videoaulas exclusivas</p>
                  </div>
                </div>

                {/* CTA */}
                <button
                  onClick={handleBasico}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#27272E] hover:bg-[#35353d] text-white px-7 py-3.5 rounded-[10px] text-[12px] font-black transition-all duration-200 mt-6 border border-[#3a3a42]"
                >
                  QUERO COMEÇAR PELO BÁSICO →
                </button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Upgrade Popup */}
      <UpgradePopup
        open={popupOpen}
        onClose={handleClosePopup}
        onAccept={handleAcceptUpgrade}
        onDecline={handleDeclineUpgrade}
      />
    </>
  );
}

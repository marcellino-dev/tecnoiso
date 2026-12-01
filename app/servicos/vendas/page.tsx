"use client";

import { useRef } from "react";
import {
  ArrowLeft, CheckCircle2, MapPin, Phone, Mail, Clock, Users, Wrench, Star,
  TrendingUp, MessageCircle, Mic, AtSign, PhoneCall, UserCheck, RefreshCw,
  Zap, Heart, Instagram, Linkedin, ShoppingBag,
} from "lucide-react";
import Link from "next/link";
import DeveloperSignature from "@/components/DeveloperSignature";
import QuoteForm from "@/components/QuoteForm";
/* ─── Constants ─────────────────────────────────────────────────────── */

/* ─── Styles ─────────────────────────────────────────────────────────── */
const raj: React.CSSProperties = {
  fontFamily: "var(--font-rajdhani, 'Rajdhani', sans-serif)",
  fontWeight: 700,
};

/* ─── Data ───────────────────────────────────────────────────────────── */
const heroBullets = [
  "Atendimento consultivo em todo território nacional",
  "Visita técnica do gerente para entender o seu processo",
  "Instrumentos das melhores marcas nacionais e internacionais",
  "Carteira exclusiva: cada cliente tem seu representante dedicado",
];

const nossJeitoItems = [
  {
    icon: Users,
    title: "Time especializado",
    desc: "Profissionais com vivência técnica em metrologia e calibração — não apenas vendedores, mas consultores.",
  },
  {
    icon: Wrench,
    title: "Visita técnica do gerente",
    desc: "Nosso gerente técnico vai até o cliente para entender o processo e propor soluções práticas de uso diário.",
  },
  {
    icon: Star,
    title: "Valor agregado justo",
    desc: "Indicamos o instrumento certo para a sua aplicação — nada de venda excessiva ou equipamento subdimensionado.",
  },
];

const carteiraItems = [
  {
    icon: UserCheck,
    title: "Representante dedicado",
    desc: "Cada cliente tem um ponto focal único — sem perder histórico, sem repetir explicações.",
  },
  {
    icon: Heart,
    title: "Proximidade real",
    desc: "Relacionamento contínuo: você sempre fala com quem já conhece o seu parque de instrumentos.",
  },
  {
    icon: Zap,
    title: "Agilidade no retorno",
    desc: "Cotações, dúvidas técnicas e follow-up de pedidos com tempo de resposta reduzido.",
  },
  {
    icon: TrendingUp,
    title: "Recomendações sob medida",
    desc: "Sugestões alinhadas ao seu segmento e às particularidades dos seus processos.",
  },
];

const canaisItems = [
  {
    icon: MessageCircle,
    label: "WhatsApp mensagem",
    desc: "Resposta rápida para dúvidas, follow-up e acompanhamento de pedidos.",
    value: "whatsapp-texto",
  },
  {
    icon: Mic,
    label: "WhatsApp voz",
    desc: "Explique sua necessidade por áudio — nosso consultor retorna rapidamente.",
    value: "whatsapp-voz",
  },
  {
    icon: AtSign,
    label: "E-mail",
    desc: "Cotações formais, propostas técnicas e documentação registrada.",
    value: "email",
  },
  {
    icon: PhoneCall,
    label: "Ligação telefônica",
    desc: "Atendimento direto com nosso time comercial em horário comercial.",
    value: "ligacao",
  },
];

const contactItems = [
  { icon: MapPin, text: "R. Dona Emma, 1541 - Floresta\nJoinville - SC, 89211-493" },
  { icon: Phone,  text: "(47) 3438-3175" },
  { icon: Mail,   text: "contato@tecnoiso.com" },
  { icon: Clock,  text: "Segunda à Sexta\n07:42 às 17:30" },
];

const socialLinks = [
  { href: "https://www.instagram.com/leorosajr/",                     icon: Instagram, label: "Instagram" },
  { href: "https://br.linkedin.com/in/leonardo-rosa-junior-8b68264b", icon: Linkedin,  label: "LinkedIn" },
];

const services = ["Calibração", "Certificação", "Manutenção", "Treinamentos"];

/* ─── Hero ───────────────────────────────────────────────────────────── */
function HeroSection({ onCtaClick, onSaibaMaisClick }: { onCtaClick: () => void; onSaibaMaisClick: () => void }) {
  return (
    <section style={{ position: "relative", background: "#0D0D0D", overflow: "hidden" }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url('/banner/banner-vendas.png')",
        backgroundSize: "cover", backgroundPosition: "center",
        filter: "blur(2px)", transform: "scale(1.03)", opacity: 0.38,
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(135deg, rgba(10,10,10,0.88) 50%, rgba(242,34,32,0.07) 100%)",
      }} />
      {/* Back link */}
      <div style={{ position: "relative", maxWidth: 900, margin: "0 auto", padding: "20px 24px 0" }}>
        <Link href="/servicos" style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          color: "#A0A0A0", fontSize: 13, textDecoration: "none",
        }}>
          <ArrowLeft style={{ width: 14, height: 14 }} /> Voltar para serviços
        </Link>
      </div>
      <div style={{ position: "relative", maxWidth: 900, margin: "0 auto", padding: "48px 24px 72px" }}>
        {/* Badge */}
        <div style={{
          display: "inline-block", background: "#F22020",
          color: "#fff", fontSize: 11, fontWeight: 700,
          letterSpacing: "0.1em", padding: "4px 12px", borderRadius: 4,
          marginBottom: 18, textTransform: "uppercase",
        }}>
          Vendas de Instrumentos
        </div>
        <h1 style={{ ...raj, fontSize: "clamp(28px,4vw,52px)", lineHeight: 1.05, color: "#fff", margin: "0 0 16px" }}>
          Mais que vender,{" "}
          <span style={{ color: "#F22020", fontStyle: "italic" }}>
            entendemos o seu processo
          </span>{" "}
          e levamos a melhor solução
        </h1>
        <p style={{ color: "#A0A0A0", fontSize: 15, lineHeight: 1.75, margin: "0 0 28px", maxWidth: 520 }}>
          Comercialização de instrumentos de medição das melhores marcas nacionais e internacionais —
          com time altamente especializado e atendimento consultivo de ponta a ponta.
        </p>
        <ul style={{ margin: "0 0 32px", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
          {heroBullets.map(item => (
            <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14, color: "#DEDEDE" }}>
              <CheckCircle2 style={{ width: 16, height: 16, color: "#F22020", marginTop: 2, flexShrink: 0 }} />
              {item}
            </li>
          ))}
        </ul>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button
            onClick={onCtaClick}
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "#F22020", color: "#fff", fontWeight: 700, fontSize: 13,
              padding: "13px 24px", borderRadius: 8, border: "none", cursor: "pointer",
              letterSpacing: "0.04em", textTransform: "uppercase",
            }}
          >
            Falar com um Especialista
          </button>
          <button
            onClick={onSaibaMaisClick}
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "transparent", color: "#E0E0E0",
              fontWeight: 600, fontSize: 13, padding: "13px 20px", borderRadius: 8,
              cursor: "pointer", border: "1.5px solid rgba(255,255,255,0.25)",
            }}
          >
            Como atendemos
          </button>
        </div>
      </div>
    </section>
  );
}

/* ─── Nosso Jeito de Vender ──────────────────────────────────────────── */
function NossoJeitoSection({ nossJeitoRef }: { nossJeitoRef: React.RefObject<HTMLElement> }) {
  return (
    <section style={{ background: "#F5F5F5", padding: "64px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 48, alignItems: "start" }}>
          {/* Left text */}
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, color: "#F22020", letterSpacing: "0.1em", margin: "0 0 10px" }}>
              NOSSO JEITO DE VENDER
            </p>
            <h2 style={{ ...raj, fontSize: "clamp(22px,3vw,38px)", color: "#111", margin: "0 0 16px", lineHeight: 1.1 }}>
              Atendimento consultivo em{" "}
              <span style={{ color: "#F22020" }}>todo território nacional</span>
            </h2>
            <p style={{ color: "#555", fontSize: 14, lineHeight: 1.8, margin: "0 0 14px" }}>
              Contamos com um <strong>time altamente especializado</strong>, pronto para atender clientes
              de todo o Brasil. Nosso gerente técnico realiza visitas com o objetivo de entender de que
              forma podemos auxiliar a empresa a melhorar seus processos de calibração.
            </p>
            <p style={{ color: "#555", fontSize: 14, lineHeight: 1.8, margin: 0 }}>
              Indicamos equipamentos com <strong>valor agregado justo</strong> e levamos sugestões práticas
              de uso no dia a dia — sempre alinhadas à realidade do seu chão de fábrica ou laboratório.
            </p>
          </div>
          {/* Right cards */}
          <div ref={nossJeitoRef as React.RefObject<HTMLDivElement>} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {nossJeitoItems.map(item => {
              const Icon = item.icon;
              return (
                <div key={item.title} style={{
                  background: "#fff", border: "1.5px solid #E8E8E8", borderRadius: 12, padding: "20px",
                  display: "flex", alignItems: "flex-start", gap: 16,
                }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                    background: "#FFF0F0", border: "1px solid #FCCFCF",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <Icon style={{ width: 18, height: 18, color: "#F22020" }} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111", margin: "0 0 4px" }}>{item.title}</h3>
                    <p style={{ fontSize: 13, color: "#777", lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Carteira Exclusiva ─────────────────────────────────────────────── */
function CarteiraSection() {
  return (
    <section style={{ background: "#0D0D0D", padding: "64px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: "#F22020", letterSpacing: "0.1em", margin: "0 0 10px" }}>
            CARTEIRA EXCLUSIVA
          </p>
          <h2 style={{ ...raj, fontSize: "clamp(22px,3vw,38px)", color: "#fff", margin: "0 0 12px", lineHeight: 1.1 }}>
            Representantes internos com{" "}
            <span style={{ color: "#F22020", fontStyle: "italic" }}>carteira exclusiva</span>{" "}
            de clientes
          </h2>
          <p style={{ color: "#777", fontSize: 14, lineHeight: 1.7, maxWidth: 520, margin: "0 auto" }}>
            Nosso time de representantes internos atende carteiras exclusivas — garantindo maior
            proximidade, relacionamento de longo prazo e atendimento verdadeiramente personalizado.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
          {carteiraItems.map(item => {
            const Icon = item.icon;
            return (
              <div key={item.title} style={{
                background: "rgba(255,255,255,0.04)", border: "1.5px solid rgba(255,255,255,0.08)",
                borderRadius: 12, padding: "24px",
                display: "flex", flexDirection: "column", gap: 12,
              }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 10,
                  background: "rgba(242,32,32,0.15)", border: "1px solid rgba(242,32,32,0.25)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Icon style={{ width: 18, height: 18, color: "#F22020" }} />
                </div>
                <div>
                  <h3 style={{ fontSize: 14, fontWeight: 700, color: "#fff", margin: "0 0 6px" }}>{item.title}</h3>
                  <p style={{ fontSize: 13, color: "#888", lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Canais de Atendimento ──────────────────────────────────────────── */
function CanaisSection() {
  return (
    <section style={{ background: "#F5F5F5", padding: "64px 24px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: "#F22020", letterSpacing: "0.1em", margin: "0 0 10px" }}>
            CANAIS DE ATENDIMENTO
          </p>
          <h2 style={{ ...raj, fontSize: "clamp(22px,3vw,38px)", color: "#111", margin: "0 0 12px", lineHeight: 1.1 }}>
            Diversos canais para você falar com a{" "}
            <span style={{ color: "#F22020" }}>TECNOISO</span>
          </h2>
          <p style={{ color: "#777", fontSize: 14, lineHeight: 1.7, maxWidth: 480, margin: "0 auto" }}>
            Escolha o canal mais conveniente — em qualquer um deles, você é atendido pelo seu representante exclusivo.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
          {canaisItems.map(item => {
            const Icon = item.icon;
            return (
              <div key={item.value} style={{
                background: "#fff", border: "1.5px solid #E8E8E8", borderRadius: 12,
                padding: "24px 20px", display: "flex", flexDirection: "column", alignItems: "center",
                textAlign: "center", gap: 12,
              }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: "#FFF0F0", border: "1px solid #FCCFCF",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Icon style={{ width: 22, height: 22, color: "#F22020" }} />
                </div>
                <div>
                  <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111", margin: "0 0 6px" }}>{item.label}</h3>
                  <p style={{ fontSize: 12, color: "#777", lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Formulário ─────────────────────────────────────────────────────── */
function FormSection({ formRef }: { formRef: React.RefObject<HTMLElement> }) {
  return (
    <section ref={formRef} id="orcamento" style={{
      background: "#0D0D0D", padding: "72px 24px", scrollMarginTop: 80,
    }}>
      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h2 style={{ ...raj, fontSize: "clamp(24px,3vw,40px)", color: "#fff", margin: "0 0 12px", lineHeight: 1.1 }}>
            Fale com um{" "}
            <span style={{ color: "#F22020" }}>Especialista</span>
          </h2>
          <p style={{ color: "#777", fontSize: 14, lineHeight: 1.7, margin: 0 }}>
            Conte sobre o seu processo e os instrumentos que precisa. Em até 1 dia útil retornamos
            com indicação técnica e proposta personalizada.
          </p>
        </div>

        {/* Form card */}
        <div style={{
          background: "rgba(255,255,255,0.03)",
          border: "1.5px solid rgba(255,255,255,0.08)",
          borderRadius: 16, overflow: "hidden",
        }}>
          <div style={{ height: 3, background: "#F22020" }} />
          <div style={{ padding: "36px" }}>
            <QuoteForm defaultService="Venda de Equipamentos" />
          </div>
        </div>

        {/* Phone fallback */}
        <div style={{ textAlign: "center", marginTop: 24, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24 }}>
          <p style={{ fontSize: 12, color: "#555", margin: "0 0 4px", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700 }}>
            Prefere ligar?
          </p>
          <a href="tel:+554734383175" style={{ fontSize: 18, fontWeight: 700, color: "#fff", textDecoration: "none" }}>
            (47) 3438-3175
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────────────────────────────── */
function PageFooter() {
  return (
    <footer style={{ background: "#0D0D0D", color: "#fff", padding: "64px 24px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 32, marginBottom: 48 }}>
          <div>
            <p style={{ color: "#A0A0A0", fontSize: 13, lineHeight: 1.7, margin: 0 }}>
              A Tecnoiso conta com toda estrutura para atender as necessidades dos clientes, com laboratórios próprios e
              metodologia certificada pelo INMETRO. Um dos laboratórios é geral e o outro é físico-químico, bem como um
              laboratório móvel que vai até a sua empresa.
            </p>
          </div>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, color: "#fff" }}>Serviços</h3>
            <ul style={{ padding: 0, margin: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
              {services.map(s => (
                <li key={s}>
                  <a href="/#servicos" style={{ color: "#A0A0A0", fontSize: 13, textDecoration: "none" }}>{s}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, color: "#fff" }}>Contato</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {contactItems.map(({ icon: Icon, text }, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                  <Icon style={{ width: 18, height: 18, color: "#F22020", marginTop: 1, flexShrink: 0 }} />
                  <p style={{ color: "#A0A0A0", fontSize: 13, whiteSpace: "pre-line", margin: 0, lineHeight: 1.6 }}>{text}</p>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
            <img
              src="/ceo/Leonardo Rosa Junior.jpg"
              alt="Leonardo Rosa Junior — CEO e Fundador da Tecnoiso"
              style={{
                width: 112, height: 112, borderRadius: "50%",
                objectFit: "cover", objectPosition: "top",
                border: "2px solid #F22020", marginBottom: 12,
              }}
              onError={e => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
            />
            <p style={{ color: "#fff", fontWeight: 600, fontSize: 14, margin: 0 }}>Leonardo Rosa Junior</p>
            <p style={{ color: "#F22020", fontSize: 12, marginTop: 4, marginBottom: 16 }}>CEO & Fundador</p>
            <div style={{ display: "flex", gap: 10 }}>
              {socialLinks.map(({ href, icon: Icon, label }, i) => (
                <a key={i} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  style={{
                    width: 40, height: 40, borderRadius: 8,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: "rgba(255,255,255,0.06)", color: "#fff", textDecoration: "none",
                  }}>
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div style={{
          borderTop: "1px solid #333", paddingTop: 24,
          display: "flex", justifyContent: "space-between", alignItems: "center",
          flexWrap: "wrap", gap: 12,
        }}>
          <p style={{ color: "#555", fontSize: 12, margin: 0 }}>
            © 2026 TECNOISO TECNOLOGIA E SOLUÇÕES INDUSTRIAIS LTDA. | CNPJ: 17.459.428/0001-08
          </p>
          <div style={{ display: "flex", gap: 20 }}>
            {["Política de Qualidade", "Termos de Uso"].map(label => (
              <a key={label} href="#" style={{ color: "#555", fontSize: 12, textDecoration: "none" }}>{label}</a>
            ))}
            <DeveloperSignature />
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── Main Page ──────────────────────────────────────────────────────── */
export default function VendasPage() {
  const formRef = useRef<HTMLElement>(null);
  const nossJeitoRef = useRef<HTMLElement>(null);

  const scrollToForm = () =>
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const scrollToNossJeito = () =>
    nossJeitoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <main style={{ background: "#fff" }}>
      <HeroSection onCtaClick={scrollToForm} onSaibaMaisClick={scrollToNossJeito} />
      <NossoJeitoSection nossJeitoRef={nossJeitoRef as React.RefObject<HTMLElement>} />
      <CarteiraSection />
      <CanaisSection />
      <FormSection formRef={formRef as React.RefObject<HTMLElement>} />
      <PageFooter />
    </main>
  );
}
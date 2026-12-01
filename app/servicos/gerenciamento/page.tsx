"use client";

import { useRef } from "react";
import {
  ArrowLeft, ArrowRight, CheckCircle2, MapPin, Phone, Mail, Clock, BarChart3,
  Bell, FileText, History, Target, ShieldCheck, Layers, ClipboardList,
  Instagram, Linkedin,
} from "lucide-react";
import Link from "next/link";
import DevServer from "next/dist/server/dev/next-dev-server";
import DeveloperSignature from "@/components/DeveloperSignature";
import QuoteForm from "@/components/QuoteForm";
/* ─── Constants ─────────────────────────────────────────────────────── */
const RED      = "#F22020";
/* ─── Styles ─────────────────────────────────────────────────────────── */
const raj: React.CSSProperties = {
  fontFamily: "var(--font-rajdhani, 'Rajdhani', sans-serif)",
  fontWeight: 700,
};

/* ─── Data ───────────────────────────────────────────────────────────── */
const heroBullets = [
  "Dashboard em tempo real com status e vencimentos",
  "Relatórios prontos para ISO, IATF e ANVISA",
  "Alertas automáticos antes de cada vencimento",
  "Histórico técnico completo por instrumento",
];

const comoFuncionaSteps = [
  {
    num: "01", icon: Layers,
    title: "Mapeamento do parque",
    desc: "Levantamento técnico de todos os instrumentos críticos, classificação por uso e definição de periodicidade.",
  },
  {
    num: "02", icon: ClipboardList,
    title: "Cadastro inteligente",
    desc: "Cada instrumento entra no sistema com histórico, certificados, validade e responsável associado.",
  },
  {
    num: "03", icon: Bell,
    title: "Monitoramento contínuo",
    desc: "Alertas automáticos antes do vencimento e acompanhamento técnico de todas as ações corretivas.",
  },
  {
    num: "04", icon: FileText,
    title: "Relatórios e auditoria",
    desc: "Documentação pronta para ISO 9001, IATF 16949, ANVISA e auditorias internas a qualquer momento.",
  },
];

const beneficios = [
  { icon: BarChart3,   title: "Dashboard em tempo real",  desc: "Status, vencimentos e indicadores de cada instrumento em um só painel." },
  { icon: FileText,    title: "Relatórios para auditoria", desc: "Modelos prontos para ISO 9001, IATF 16949 e ANVISA." },
  { icon: Bell,        title: "Alertas automáticos",       desc: "Avisos antecipados de vencimento — zero surpresa em auditoria." },
  { icon: History,     title: "Histórico completo",        desc: "Toda intervenção, calibração e manutenção rastreada por equipamento." },
  { icon: Target,      title: "Foco no seu core",          desc: "Sua equipe deixa de gastar tempo com planilhas e cobranças." },
  { icon: ShieldCheck, title: "Conformidade contínua",     desc: "Operação sempre dentro dos requisitos da ISO 17025." },
];

const contactItems = [
  { icon: MapPin, text: "R. Dona Emma, 1541 - Floresta\nJoinville - SC, 89211-493" },
  { icon: Phone,  text: "(47) 3438-3175" },
  { icon: Mail,   text: "contato@tecnoiso.com" },
  { icon: Clock,  text: "Segunda à Sexta\n07:42 às 17:30" },
];

const socialLinks = [
  { href: "https://www.instagram.com/leorosajr/",                     icon: Instagram, label: "Instagram" },
  { href: "https://br.linkedin.com/in/leonardo-rosa-junior-8b68264b", icon: Linkedin,  label: "LinkedIn"  },
];

const services = ["Calibração", "Certificação", "Manutenção", "Treinamentos"];

/* ─── Canal preferido ──────────────────────────────────────────────── */
/* ─── Mock Dashboard ─────────────────────────────────────────────────── */
const mockInstruments = [
  { id: "PT-100 #4521",      area: "Caldeira A",  date: "12/08/2026", status: "ok"      },
  { id: "Manômetro #1183",   area: "Linha 03",    date: "29/05/2026", status: "warning" },
  { id: "Balança Ind. #07",  area: "Expedição",   date: "30/09/2026", status: "ok"      },
  { id: "Termopar #2210",    area: "Forno 03",    date: "—",          status: "service" },
  { id: "Multímetro #88",    area: "Manutenção",  date: "15/11/2026", status: "ok"      },
];

function MockDashboard() {
  const statusColor = (s: string) =>
    s === "ok" ? "#22c55e" : s === "warning" ? "#ef4444" : "#f59e0b";
  const statusLabel = (s: string) =>
    s === "ok" ? "" : s === "warning" ? "Vencido" : "Serviço";

  return (
    <div style={{
      background: "#111", border: "1px solid #2a2a2a", borderRadius: 14,
      overflow: "hidden", width: "100%", maxWidth: 440,
      boxShadow: "0 24px 64px rgba(0,0,0,0.5)",
    }}>
      {/* Header */}
      <div style={{
        background: "#1a1a1a", padding: "14px 18px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: "1px solid #2a2a2a",
      }}>
        <div>
          <p style={{ fontSize: 10, color: "#666", margin: 0, textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Painel de Controle
          </p>
          <p style={{ fontSize: 13, color: "#fff", fontWeight: 700, margin: 0 }}>
            Instrumentos monitorados
          </p>
        </div>
        <div style={{
          width: 28, height: 28, borderRadius: "50%",
          background: RED, display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Bell style={{ width: 13, height: 13, color: "#fff" }} />
        </div>
      </div>
      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", borderBottom: "1px solid #2a2a2a" }}>
        {[
          { label: "Total",   value: "324", color: "#fff"     },
          { label: "Em dia",  value: "298", color: "#22c55e"  },
          { label: "Atenção", value: "26",  color: RED        },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ padding: "12px 16px", borderRight: "1px solid #2a2a2a" }}>
            <p style={{ fontSize: 10, color: "#555", margin: 0, marginBottom: 2 }}>{label}</p>
            <p style={{ fontSize: 20, fontWeight: 700, color, margin: 0 }}>{value}</p>
          </div>
        ))}
      </div>
      {/* Rows */}
      {mockInstruments.map(inst => (
        <div key={inst.id} style={{
          padding: "11px 18px", borderBottom: "1px solid #1e1e1e",
          display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12,
        }}>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: "#e0e0e0", margin: 0 }}>{inst.id}</p>
            <p style={{ fontSize: 11, color: "#555", margin: 0 }}>{inst.area}</p>
          </div>
          <div style={{
            display: "flex", alignItems: "center", gap: 6,
            background: "rgba(255,255,255,0.04)", borderRadius: 20, padding: "3px 10px",
          }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: statusColor(inst.status) }} />
            <span style={{ fontSize: 11, color: statusColor(inst.status), fontWeight: 600 }}>
              {inst.status === "ok" ? inst.date : statusLabel(inst.status)}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   SECTIONS
   ═══════════════════════════════════════════════════════════════════════ */

/* ─── Hero ───────────────────────────────────────────────────────────── */
function HeroSection({ onCtaClick }: { onCtaClick: () => void }) {
  return (
    <section style={{ position: "relative", background: "#0D0D0D", overflow: "hidden" }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url('/banner/banner-manutencao.png')",
        backgroundSize: "cover", backgroundPosition: "center",
        filter: "blur(2px)", transform: "scale(1.03)", opacity: 0.38,
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(135deg, rgba(10,10,10,0.88) 50%, rgba(242,34,32,0.07) 100%)",
      }} />

      {/* Back */}
      <div style={{ position: "relative", maxWidth: 900, margin: "0 auto", padding: "20px 24px 0" }}>
        <Link href="/servicos" style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          color: "#A0A0A0", fontSize: 13, textDecoration: "none",
        }}>
          <ArrowLeft style={{ width: 14, height: 14 }} /> Voltar para serviços
        </Link>
      </div>

      <div style={{ position: "relative", maxWidth: 900, margin: "0 auto", padding: "48px 24px 72px" }}>
        <div style={{
          display: "inline-block", background: RED,
          color: "#fff", fontSize: 11, fontWeight: 700,
          letterSpacing: "0.1em", padding: "4px 12px", borderRadius: 4,
          marginBottom: 18, textTransform: "uppercase",
        }}>
          Gerenciamento Metrológico
        </div>

        <h1 style={{ ...raj, fontSize: "clamp(28px,4vw,52px)", lineHeight: 1.05, color: "#fff", margin: "0 0 16px" }}>
          Foque no seu negócio.{" "}
          <span style={{ color: RED, fontStyle: "italic" }}>
            A metrologia é com a TECNOISO.
          </span>
        </h1>

        <p style={{ color: "#A0A0A0", fontSize: 15, lineHeight: 1.75, margin: "0 0 28px", maxWidth: 520 }}>
          Assumimos o controle total do ciclo de vida dos seus instrumentos — dos prazos de calibração
          ao histórico técnico — com visibilidade completa via dashboard e alertas automáticos antes
          de qualquer vencimento.
        </p>

        <ul style={{ margin: "0 0 32px", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
          {heroBullets.map(item => (
            <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14, color: "#DEDEDE" }}>
              <CheckCircle2 style={{ width: 16, height: 16, color: RED, marginTop: 2, flexShrink: 0 }} />
              {item}
            </li>
          ))}
        </ul>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button
            onClick={onCtaClick}
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: RED, color: "#fff", fontWeight: 700, fontSize: 13,
              padding: "13px 24px", borderRadius: 8, border: "none", cursor: "pointer",
              letterSpacing: "0.04em", textTransform: "uppercase",
            }}
          >
            Quero terceirizar minha metrologia
          </button>
          <button
            onClick={() => document.getElementById("como-funciona")?.scrollIntoView({ behavior: "smooth" })}
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "transparent", color: "#E0E0E0",
              fontWeight: 600, fontSize: 13, padding: "13px 20px", borderRadius: 8,
              cursor: "pointer", border: "1.5px solid rgba(255,255,255,0.25)",
            }}
          >
            Como funciona
          </button>
        </div>
      </div>
    </section>
  );
}

/* ─── Como Funciona ──────────────────────────────────────────────────── */
function ComoFuncionaSection() {
  return (
    <section id="como-funciona" style={{ background: "#F5F5F5", padding: "64px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: RED, letterSpacing: "0.1em", margin: "0 0 10px" }}>
            COMO FUNCIONA
          </p>
          <h2 style={{ ...raj, fontSize: "clamp(22px,3vw,38px)", color: "#111", margin: "0 0 12px", lineHeight: 1.1 }}>
            Um processo claro para{" "}
            <span style={{ color: RED }}>controle total</span>{" "}
            da sua metrologia
          </h2>
          <p style={{ color: "#777", fontSize: 14, lineHeight: 1.7, maxWidth: 520, margin: "0 auto" }}>
            Da entrada do instrumento à entrega do relatório de auditoria, conduzimos cada etapa
            com rastreabilidade técnica.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 16 }}>
          {comoFuncionaSteps.map(step => {
            const Icon = step.icon;
            return (
              <div key={step.num} style={{
                background: "#fff", border: "1.5px solid #E8E8E8", borderRadius: 14,
                overflow: "hidden", display: "flex", flexDirection: "column",
              }}>
                <div style={{ height: 3, background: RED }} />
                <div style={{ padding: "22px" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 10,
                      background: "#FFF0F0", border: "1px solid #FCCFCF",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <Icon style={{ width: 20, height: 20, color: RED }} />
                    </div>
                    <span style={{ fontSize: 22, fontWeight: 700, color: "#EBEBEB", letterSpacing: "0.02em" }}>
                      {step.num}
                    </span>
                  </div>
                  <h3 style={{ ...raj, fontSize: 18, color: "#111", margin: "0 0 8px", lineHeight: 1.2 }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: 13, color: "#666", lineHeight: 1.7, margin: 0 }}>{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Dashboard Section ──────────────────────────────────────────────── */
function DashboardSection({ onCtaClick }: { onCtaClick: () => void }) {
  return (
    <section style={{ background: "#fff", padding: "64px 24px" }}>
      <div style={{
        maxWidth: 1100, margin: "0 auto",
        display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: 64, alignItems: "center",
      }}>
        <div>
          <p style={{ fontSize: 11, fontWeight: 700, color: RED, letterSpacing: "0.1em", margin: "0 0 10px" }}>
            DASHBOARD TECNOISO
          </p>
          <h2 style={{ ...raj, fontSize: "clamp(22px,3vw,38px)", color: "#111", margin: "0 0 16px", lineHeight: 1.1 }}>
            Toda a sua metrologia em{" "}
            <span style={{ color: RED }}>um só painel</span>
          </h2>
          <p style={{ color: "#555", fontSize: 14, lineHeight: 1.8, margin: "0 0 20px" }}>
            Você acompanha em tempo real cada instrumento da sua planta — status de calibração,
            próximas datas, histórico de manutenções e relatórios prontos para auditoria.
            Notificações inteligentes garantem que nada vença sem aviso.
          </p>
          <ul style={{ margin: "0 0 28px", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              "Acesso web seguro — login individual por usuário",
              "Filtros por área, criticidade ou tipo de equipamento",
              "Exportação em PDF/Excel pronta para auditoria",
              "Notificações por e-mail antes de cada vencimento",
            ].map(item => (
              <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14, color: "#444" }}>
                <CheckCircle2 style={{ width: 15, height: 15, color: RED, marginTop: 2, flexShrink: 0 }} />
                {item}
              </li>
            ))}
          </ul>
          <button
            onClick={onCtaClick}
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: RED, color: "#fff", fontWeight: 700, fontSize: 13,
              padding: "13px 24px", borderRadius: 8, border: "none", cursor: "pointer",
              letterSpacing: "0.04em", textTransform: "uppercase",
            }}
          >
            Quero conhecer o painel <ArrowRight style={{ width: 15, height: 15 }} />
          </button>
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <MockDashboard />
        </div>
      </div>
    </section>
  );
}

/* ─── Benefícios ─────────────────────────────────────────────────────── */
function BeneficiosSection() {
  return (
    <section style={{ background: "#F5F5F5", padding: "64px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: RED, letterSpacing: "0.1em", margin: "0 0 10px" }}>
            BENEFÍCIOS
          </p>
          <h2 style={{ ...raj, fontSize: "clamp(22px,3vw,38px)", color: "#111", margin: "0 0 10px", lineHeight: 1.1 }}>
            Visibilidade total.{" "}
            <span style={{ color: RED }}>Zero retrabalho.</span>
          </h2>
          <p style={{ color: "#777", fontSize: 14, lineHeight: 1.6, maxWidth: 480, margin: "0 auto" }}>
            Tudo o que sua equipe precisa para operar com conformidade e sem surpresas em auditoria.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14 }}>
          {beneficios.map(b => {
            const Icon = b.icon;
            return (
              <div key={b.title} style={{
                background: "#fff", border: "1.5px solid #E8E8E8", borderRadius: 12, padding: "22px",
                display: "flex", alignItems: "flex-start", gap: 16,
              }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                  background: "#FFF0F0", border: "1px solid #FCCFCF",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Icon style={{ width: 18, height: 18, color: RED }} />
                </div>
                <div>
                  <h3 style={{ fontSize: 14, fontWeight: 700, color: "#111", margin: "0 0 4px" }}>{b.title}</h3>
                  <p style={{ fontSize: 13, color: "#777", lineHeight: 1.6, margin: 0 }}>{b.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Form Section ───────────────────────────────────────────────────── */
function FormSection({ formRef }: { formRef: React.RefObject<HTMLElement> }) {
  return (
    <section
      ref={formRef}
      id="orcamento"
      style={{ background: "#0D0D0D", padding: "72px 24px", scrollMarginTop: 80 }}
    >
      <div style={{ maxWidth: 680, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h2 style={{ ...raj, fontSize: "clamp(24px,3vw,40px)", color: "#fff", margin: "0 0 12px", lineHeight: 1.1 }}>
            Terceirize sua <span style={{ color: RED }}>Metrologia</span>
          </h2>
          <p style={{ color: "#777", fontSize: 14, lineHeight: 1.7, margin: 0 }}>
            Conte sobre seu parque de instrumentos. Em até 1 dia útil retornamos com uma proposta.
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: "rgba(255,255,255,0.03)",
          border: "1.5px solid rgba(255,255,255,0.08)",
          borderRadius: 16, overflow: "hidden",
        }}>
          <div style={{ height: 3, background: RED }} />
          <div style={{ padding: "36px" }}>
            <QuoteForm defaultService="Gerenciamento Metrológico" />
          </div>
        </div>

        {/* Fallback telefone */}
        <div style={{
          textAlign: "center", marginTop: 24,
          borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24,
        }}>
          <p style={{
            fontSize: 12, color: "#555", margin: "0 0 4px",
            textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700,
          }}>
            Prefere ligar?
          </p>
          <a href="tel:+554734383175" style={{ fontSize: 18, fontWeight: 700, color: "#fff", textDecoration: "none" }}>
            (47) 3438-3175
          </a>
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.28); }
      `}</style>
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
                  <Icon style={{ width: 18, height: 18, color: RED, marginTop: 1, flexShrink: 0 }} />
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
                border: `2px solid ${RED}`, marginBottom: 12,
              }}
              onError={e => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
            />
            <p style={{ color: "#fff", fontWeight: 600, fontSize: 14, margin: 0 }}>Leonardo Rosa Junior</p>
            <p style={{ color: RED, fontSize: 12, marginTop: 4, marginBottom: 16 }}>CEO & Fundador</p>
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
             <DeveloperSignature/>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════════════════════════════════ */
export default function GerenciamentoPage() {
  const formRef = useRef<HTMLElement>(null);
  const scrollToForm = () =>
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <main style={{ background: "#fff" }}>
      <HeroSection        onCtaClick={scrollToForm} />
      <ComoFuncionaSection />
      <DashboardSection   onCtaClick={scrollToForm} />
      <BeneficiosSection />
      <FormSection        formRef={formRef as React.RefObject<HTMLElement>} />
      <PageFooter />
    </main>
  );
}
"use client";

/**
 * Formulário padrão de orçamento. O mesmo em todas as páginas do site.
 * Para mudar um campo, mude aqui: nenhuma página tem formulário próprio.
 * A página só define o serviço já marcado e o fundo (claro ou escuro).
 */

import { useId, useState } from "react";
import { ArrowRight, Loader2, Lock, Mail, MessageCircle, Mic, Phone } from "lucide-react";
import { toast } from "sonner";
import { getUtmParams } from "@/lib/utm";
import { getHoneypotFieldName } from "@/lib/botDetection";
import { CHANNELS, SERVICES, type Channel, type Service } from "@/lib/quoteForm";

const CHANNEL_UI: Record<Channel, { label: string; Icon: React.ElementType }> = {
  "Whatsapp mensagem": { label: "WhatsApp mensagem", Icon: MessageCircle },
  "Whatsapp voz": { label: "WhatsApp voz", Icon: Mic },
  "E-mail": { label: "E-mail", Icon: Mail },
  "Ligação telefônica": { label: "Ligação telefônica", Icon: Phone },
};

const HONEYPOT = getHoneypotFieldName();
const PHONE_FALLBACK = "Tente novamente ou ligue para (47) 3438-3175.";

function maskPhone(value: string): string {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (!d) return "";
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

type FieldName = "name" | "company" | "role" | "email" | "phone" | "service" | "message";

export default function QuoteForm({
  defaultService = "",
  theme = "dark",
}: {
  defaultService?: Service | "";
  theme?: "dark" | "light";
}) {
  const id = useId();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [trap, setTrap] = useState("");
  const [channels, setChannels] = useState<Channel[]>([]);
  const [data, setData] = useState<Record<FieldName, string>>({
    name: "", company: "", role: "", email: "", phone: "", service: defaultService, message: "",
  });

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const name = e.target.name as FieldName;
    const value = name === "phone" ? maskPhone(e.target.value) : e.target.value;
    setData(prev => ({ ...prev, [name]: value }));
  };

  const toggleChannel = (channel: Channel) =>
    setChannels(prev =>
      prev.includes(channel) ? prev.filter(c => c !== channel) : [...prev, channel]
    );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const t = { ...data };
    (Object.keys(t) as FieldName[]).forEach(k => { t[k] = t[k].trim(); });

    if (t.name.length < 2) { toast.error("Informe o seu nome."); return; }
    if (t.company.length < 2) { toast.error("Informe o nome da empresa."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t.email)) { toast.error("E-mail inválido."); return; }
    if (t.phone.replace(/\D/g, "").length < 10) { toast.error("Telefone inválido. Inclua o DDD."); return; }
    if (!t.service) { toast.error("Escolha o serviço de interesse."); return; }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/send-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...t,
          ...getUtmParams(),
          channels: channels.join(", "),
          source_page: window.location.pathname,
          [HONEYPOT]: trap,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success) {
        window.location.href = "/obrigado";
        return;
      }
      toast.error(json.error || `Erro ao enviar. ${PHONE_FALLBACK}`);
    } catch {
      toast.error(`Erro de conexão. ${PHONE_FALLBACK}`);
    }
    setIsSubmitting(false);
  };

  const field = (
    name: "name" | "company" | "role" | "email" | "phone",
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement>
  ) => (
    <div>
      <label htmlFor={`${id}-${name}`}>
        {label}{props.required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        {...props}
        id={`${id}-${name}`}
        name={name}
        value={data[name]}
        onChange={onChange}
        disabled={isSubmitting}
      />
    </div>
  );

  return (
    <form className={`tq-form tq-${theme}`} onSubmit={handleSubmit} noValidate>
      <div className="tq-row">
        {field("name", "Nome", { required: true, placeholder: "Seu nome completo", maxLength: 100, autoComplete: "name" })}
        {field("company", "Empresa", { required: true, placeholder: "Nome da empresa", maxLength: 200, autoComplete: "organization" })}
      </div>

      {field("role", "Cargo", { placeholder: "Seu cargo", maxLength: 100, autoComplete: "organization-title" })}

      <div className="tq-row">
        {field("email", "E-mail", { required: true, type: "email", placeholder: "seu@email.com", maxLength: 254, autoComplete: "email" })}
        {field("phone", "Telefone", { required: true, type: "tel", placeholder: "(47) 99999-9999", maxLength: 15, autoComplete: "tel-national", inputMode: "numeric" })}
      </div>

      <div>
        <label htmlFor={`${id}-service`}>Serviço de interesse<span aria-hidden="true"> *</span></label>
        <select
          id={`${id}-service`}
          name="service"
          required
          value={data.service}
          onChange={onChange}
          disabled={isSubmitting}
        >
          <option value="">Selecione um serviço</option>
          {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <fieldset disabled={isSubmitting}>
        <legend>Como prefere o contato</legend>
        <div className="tq-channels">
          {CHANNELS.map(channel => {
            const { label, Icon } = CHANNEL_UI[channel];
            return (
              <button
                key={channel}
                type="button"
                aria-pressed={channels.includes(channel)}
                onClick={() => toggleChannel(channel)}
              >
                <Icon size={15} aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor={`${id}-message`}>Mensagem</label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={4}
          maxLength={2000}
          placeholder="Conte o que você precisa: instrumentos, quantidade e prazo"
          value={data.message}
          onChange={onChange}
          disabled={isSubmitting}
        />
      </div>

      {/* Campo isca: invisível para pessoas, preenchido por robôs */}
      <input
        className="tq-hp"
        type="text"
        name={HONEYPOT}
        value={trap}
        onChange={e => setTrap(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="tq-actions">
        <button type="submit" className="tq-submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <><Loader2 size={16} className="tq-spin" aria-hidden="true" /> Enviando...</>
          ) : (
            <>Solicitar orçamento <ArrowRight size={16} aria-hidden="true" /></>
          )}
        </button>
        <span className="tq-safe"><Lock size={12} aria-hidden="true" /> Seus dados estão seguros</span>
      </div>
    </form>
  );
}

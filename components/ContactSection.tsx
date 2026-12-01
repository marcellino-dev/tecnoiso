"use client"

import { motion, Variants } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import QuoteForm from "@/components/QuoteForm";

/* ─── Variants ───────────────────────────────────────────────────────── */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};
const fadeRight: Variants = {
  hidden: { opacity: 0, x: -50 },
  show: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};
const fadeLeft: Variants = {
  hidden: { opacity: 0, x: 50 },
  show: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};
const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const staggerFast: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

/* ═══════════════════════════════════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════════════════════════════════ */
const ContactSection = () => {
  const contactInfo = [
    { icon: MapPin, title: "Endereço", content: "R. Dona Emma, 1541 - Floresta\nJoinville - SC, 89211-493" },
    { icon: Phone,  title: "Telefone", content: "(47) 3438-3175" },
    { icon: Mail,   title: "E-mail",   content: "contato@tecnoiso.com" },
    { icon: Clock,  title: "Horário",  content: "Segunda à Sexta\n07:42 às 17:30" },
  ];

  return (
    <section
      id="contato"
      className="py-20 bg-gradient-to-b from-background to-[hsl(var(--brand-gray))] relative overflow-hidden"
    >
      {/* Decorative blobs */}
      <motion.div
        className="absolute top-10 left-10 w-40 h-40 bg-gradient-to-br from-[hsl(var(--brand-red))]/10 to-transparent rounded-full blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0.3, 0.6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-32 h-32 bg-gradient-to-br from-[hsl(var(--brand-red))]/5 to-transparent rounded-full blur-2xl"
        animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0.1, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      <div className="container mx-auto px-4 relative z-10">

        {/* Título */}
        <motion.div
          className="text-center mb-16"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2
            variants={fadeUp}
            className="text-4xl md:text-5xl font-bold text-foreground mb-6"
          >
            Entre em{" "}
            <span className="text-transparent bg-gradient-to-r from-[hsl(var(--brand-red))] to-[hsl(var(--brand-red-light))] bg-clip-text">
              Contato
            </span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Estamos prontos para atender suas necessidades em metrologia. Entre em contato e solicite seu orçamento.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* ── FORMULÁRIO ─────────────────────────────────────────────── */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <Card className="border-0 shadow-[var(--shadow-red-soft)] backdrop-blur-sm bg-gradient-to-br from-card to-[hsl(var(--brand-red))]/5 relative overflow-hidden">
              {/* Red top bar — igual ao FormSection da página certificados */}
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{ background: "hsl(var(--brand-red))" }}
              />

              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[hsl(var(--brand-red))]/5 to-transparent opacity-50" />

              <CardHeader className="relative z-10 pt-6">
                <CardTitle className="text-2xl font-bold text-foreground">
                  Solicite seu Orçamento
                </CardTitle>
              </CardHeader>

              <CardContent className="relative z-10">
                <QuoteForm theme="light" />

                  {/* Fallback telefone */}
                  <div className="text-center mt-5 pt-2 border-t border-border">
                    <p className="text-xs text-muted-foreground mb-1 uppercase tracking-widest font-bold">
                      Prefere ligar?
                    </p>
                    <a
                      href="tel:+554734383175"
                      className="text-base font-bold text-foreground hover:text-[hsl(var(--brand-red))] transition-colors"
                    >
                      (47) 3438-3175
                    </a>
                  </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* ── INFO + MAPA ─────────────────────────────────────────────── */}
          <motion.div
            className="space-y-8"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div variants={fadeLeft}>
              <h3 className="text-2xl font-bold text-foreground mb-6">Informações de Contato</h3>
              <motion.div variants={staggerFast} className="grid sm:grid-cols-2 gap-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    variants={fadeLeft}
                    whileHover={{ x: 4, transition: { duration: 0.2 } }}
                    className="flex items-start space-x-4"
                  >
                    <motion.div
                      className="flex-shrink-0 w-12 h-12 bg-[hsl(var(--brand-red))]/10 rounded-lg flex items-center justify-center"
                      whileHover={{ scale: 1.15 }}
                      transition={{ duration: 0.2 }}
                    >
                      <info.icon className="w-6 h-6 text-[hsl(var(--brand-red))]" />
                    </motion.div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{info.title}</h4>
                      <p className="text-sm text-muted-foreground whitespace-pre-line">{info.content}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              variants={fadeLeft}
              className="rounded-2xl overflow-hidden shadow-[var(--shadow-elegant)] relative"
            >
              <div className="absolute top-4 left-4 z-10 bg-[hsl(var(--card))]/90 backdrop-blur-sm px-3 py-2 rounded-lg shadow-md">
                <p className="text-sm font-medium text-[hsl(var(--foreground))]">📍 Tecnoiso</p>
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3582.1234567890123!2d-48.83333333333333!3d-26.31666666666667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94deafe1cfc4c4c1%3A0x1234567890abcdef!2sR.%20Dona%20Emma%2C%201541%20-%20Floresta%2C%20Joinville%20-%20SC%2C%2089211-493!5e0!3m2!1spt-BR!2sbr!4v1234567890123!5m2!1spt-BR!2sbr"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Tecnoiso"
                className="w-full hover:opacity-90 transition-opacity duration-300"
              />
            </motion.div>

            <motion.div variants={fadeLeft} className="text-center">
              <motion.a
                href="https://maps.google.com/?q=R.+Dona+Emma,+1541+-+Floresta,+Joinville+-+SC,+89211-493"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center space-x-3 bg-gradient-to-r from-[hsl(var(--brand-red))] to-[hsl(var(--brand-red-dark))] text-white px-6 py-3 rounded-xl transition-all duration-300 shadow-[var(--shadow-red)] font-medium"
              >
                <MapPin className="w-5 h-5" />
                <span>Abrir no Google Maps</span>
              </motion.a>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
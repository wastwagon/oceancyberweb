"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import {
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { useSearchParams } from "next/navigation";
import { SITE_CTA } from "@/lib/marketing/site-cta";
import { trackLeadConversion } from "@/lib/analytics/conversions";
import { publicApiFetch } from "@/lib/public-api";
import { formatWhatsAppLink } from "@/lib/utils";

import { ContactPricingCard } from "@/components/startup-agency/ContactPricingCard";
import { PricingPathsLinks } from "@/components/startup-agency/PricingPathsLinks";
import {
  fadeFromLeft,
  fadeFromRight,
  revealViewport,
} from "@/lib/scroll-reveal";
import { SaPageAmbient } from "@/components/startup-agency/SaPageAmbient";
import { AppAlert } from "@/components/ui/AppAlert";
import { SaButton } from "@/components/ui/SaButton";
import { SaField } from "@/components/ui/SaField";
import { SaInput, SaTextarea } from "@/components/ui/SaInput";
import { SaSelect } from "@/components/ui/SaSelect";

const SERVICE_OPTIONS = [
  { value: "website", label: "Website" },
  { value: "mobile_app", label: "Mobile app" },
  { value: "ecommerce", label: "E-commerce store" },
  { value: "cybersecurity", label: "Security consulting" },
  { value: "hosting", label: "Hosting / domains" },
  { value: "dwumapos", label: "DwumaPOS (website, POS, and shop delivery)" },
  { value: "other", label: "Other" },
] as const;

const contactItems = [
  {
    title: "Call",
    content: "+233 242 565 695",
    href: "tel:+233242565695",
    external: false,
    icon: Phone,
  },
  {
    title: "Email",
    content: "info@oceancyber.net",
    href: "mailto:info@oceancyber.net",
    external: false,
    icon: Mail,
  },
  {
    title: "WhatsApp",
    content: "Message us on WhatsApp",
    href: formatWhatsAppLink("+233242565695"),
    external: true,
    icon: MessageCircle,
  },
  {
    title: "Visit",
    content: "47 Nii Kwashiefio Avenue, Accra, Ghana",
    href: "https://maps.google.com/?q=47+Nii+Kwashiefio+Avenue,+Accra",
    external: true,
    icon: MapPin,
  },
] as const;

const contactHeaderEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

const contactHeaderContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.06,
    },
  },
};

const contactHeaderItem = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, ease: contactHeaderEase },
  },
};

function ContactAmbient() {
  return <SaPageAmbient />;
}

export type ContactProps = {
  /** Use on the dedicated `/contact` page so the hero copy animates immediately. */
  revealHeaderOnMount?: boolean;
};

function TopicFromUrl({ onTopic }: { onTopic: (topic: string) => void }) {
  const searchParams = useSearchParams();
  const applied = useRef(false);
  useEffect(() => {
    if (applied.current) return;
    const topic = searchParams.get("topic");
    if (!topic) return;
    applied.current = true;
    onTopic(topic);
  }, [searchParams, onTopic]);
  return null;
}

export function Contact({ revealHeaderOnMount = false }: ContactProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<(typeof SERVICE_OPTIONS)[number]["value"]>("website");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const applyTopicFromUrl = useCallback((topic: string) => {
    setMessage((prev) => {
      if (prev.trim() !== "") return prev;
      return `I'm interested in: ${topic}\n\n`;
    });
  }, []);

  useEffect(() => {
    if (status !== "success") return;
    if (name.trim() || email.trim() || message.trim()) {
      setStatus("idle");
    }
  }, [name, email, message, status]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage(null);
    try {
      const res = await publicApiFetch("contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: `[Service: ${SERVICE_OPTIONS.find((o) => o.value === service)?.label ?? service}]\n\n${message.trim()}`,
          source: "web-contact-form",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setStatus("error");
        setErrorMessage(
          data.error ?? "Something went wrong. Please try again or use email/WhatsApp."
        );
        return;
      }
      setStatus("success");
      trackLeadConversion("contact_form");
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Check your connection and try again.");
    }
  }

  return (
    <main
      id="contact"
      className="sa-section sa-page-top relative overflow-hidden"
    >
      <ContactAmbient />
      <div className="sa-container">
        <Suspense fallback={null}>
          <TopicFromUrl onTopic={applyTopicFromUrl} />
        </Suspense>
        <motion.div
          className="mb-16 text-center md:mb-20"
          initial="hidden"
          {...(revealHeaderOnMount
            ? { animate: "visible" as const }
            : {
                whileInView: "visible" as const,
                viewport: revealViewport,
              })}
          variants={contactHeaderContainer}
        >
          <motion.span
            variants={contactHeaderItem}
            className="sa-eyebrow mb-6 inline-flex items-center justify-center gap-2"
          >
            Contact
          </motion.span>
          <motion.h1
            variants={contactHeaderItem}
            className="sa-title mx-auto mb-5 max-w-4xl text-balance text-center"
          >
            {SITE_CTA.talkToTeam.label}
            <br />
            <span className="text-sa-primary">About your next release</span>
          </motion.h1>
          <motion.p
            variants={contactHeaderItem}
            className="sa-subtitle mx-auto"
          >
            Send your goals, timeline, and budget if you have them. For a full brief, use{" "}
            <Link href={SITE_CTA.getStarted.href} className="sa-text-link font-medium">
              {SITE_CTA.getStarted.label}
            </Link>{" "}
            instead of this short form.
          </motion.p>
          <motion.div variants={contactHeaderItem} className="mt-6">
            <PricingPathsLinks variant="compact" />
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          <motion.div
            {...fadeFromLeft}
            transition={{ ...fadeFromLeft.transition, delay: 0.1 }}
            className="order-2 space-y-8 lg:order-1"
          >
            <div>
              <h2 className="mb-4 font-heading text-xl font-bold text-white">
                How to reach us
              </h2>
              <ul className="sa-ios-group divide-y divide-white/10">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.title}>
                      <a
                        href={item.href}
                        {...(item.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="sa-ios-row sa-pressable"
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <Icon className="h-5 w-5 shrink-0 text-sa-primary" aria-hidden />
                          <span className="min-w-0">
                            <span className="block text-xs text-white/55">{item.title}</span>
                            <span className="block truncate text-[15px] text-white">{item.content}</span>
                          </span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <ContactPricingCard />
            <Link
              href="/services/website-to-mobile-app"
              className="inline-flex min-h-11 items-center text-sm font-medium text-sa-primary underline-offset-4 hover:underline"
            >
              Turn an existing website into a mobile app
            </Link>
          </motion.div>

          <motion.div
            {...fadeFromRight}
            transition={{ ...fadeFromRight.transition, delay: 0.15 }}
            className="sa-card order-1 p-5 md:p-8 lg:order-2"
          >
            <form
              className="space-y-sa-2xl"
              onSubmit={handleSubmit}
              noValidate
              aria-label="Contact OceanCyber"
            >
              {status === "success" ? (
                <AppAlert variant="success">
                  Thank you. Your message was sent. We&apos;ll get back to you soon.
                </AppAlert>
              ) : null}
              {status === "error" && errorMessage ? (
                <AppAlert variant="error">{errorMessage}</AppAlert>
              ) : null}
              <div className="grid grid-cols-1 gap-sa-2xl md:grid-cols-2">
                <SaField id="contact-name" label="Name" required>
                  <SaInput
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(ev) => setName(ev.target.value)}
                    placeholder="Your name"
                  />
                </SaField>
                <SaField id="contact-email" label="Email" required>
                  <SaInput
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(ev) => setEmail(ev.target.value)}
                    placeholder="your@email.com"
                  />
                </SaField>
              </div>
              <SaField id="contact-service" label="Service" required>
                <SaSelect
                  id="contact-service"
                  name="service"
                  value={service}
                  onChange={(e) =>
                    setService(e.target.value as (typeof SERVICE_OPTIONS)[number]["value"])
                  }
                  required
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </SaSelect>
              </SaField>
              <SaField id="contact-phone" label="Phone" optional>
                <SaInput
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(ev) => setPhone(ev.target.value)}
                  placeholder="+233 XX XXX XXXX"
                  inputMode="tel"
                />
              </SaField>
              <SaField id="contact-message" label="Message" required>
                <SaTextarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(ev) => setMessage(ev.target.value)}
                  placeholder="Tell us about your project..."
                />
              </SaField>
              <SaButton
                type="submit"
                size="lg"
                disabled={status === "loading"}
                className="w-full"
              >
                {status === "loading" ? "Sending…" : "Send message"}
              </SaButton>
            </form>
          </motion.div>
        </div>
      </div>

    </main>
  );
}

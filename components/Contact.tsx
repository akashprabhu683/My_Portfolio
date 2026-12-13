"use client";

import { useEffect, useState } from "react";
import { portfolioData, SECTION_NUMBERS } from "@/data/portfolio";
import { trackContactClick, trackEnquiryStart, trackSocialClick } from "@/lib/analytics";
import { SectionHeader } from "@/components/SectionHeader";
import {
  Mail,
  Phone,
  MessageCircle,
  ArrowUpRight,
  MapPin,
  Send,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

const SERVICE_OPTIONS = [
  "Landing Page",
  "Starter Website",
  "Business Website",
  "Business Plus",
  "Personal Portfolio",
  "Website Redesign",
  "Custom Requirement",
] as const;

type ServiceOption = (typeof SERVICE_OPTIONS)[number];
type ContactMethod = "whatsapp" | "email";

const DEFAULT_SERVICE: ServiceOption = "Business Website";

interface FormErrors {
  name?: string;
  description?: string;
}

export function Contact() {
  const { contact } = portfolioData;
  const phoneDigits = (contact.phone || "").replace(/\D/g, "");
  const whatsappUrl = phoneDigits ? `https://wa.me/${phoneDigits}` : "";

  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [serviceRequired, setServiceRequired] = useState<ServiceOption>(DEFAULT_SERVICE);
  const [preferredMethod, setPreferredMethod] = useState<ContactMethod>(
    whatsappUrl ? "whatsapp" : "email"
  );
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedChannel, setPreparedChannel] = useState<ContactMethod | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleSelectService = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      const title = customEvent.detail;
      if (!title) return;
      const matched = SERVICE_OPTIONS.find(
        (option) => option.toLowerCase() === title.toLowerCase()
      );
      if (matched) {
        setServiceRequired(matched);
        setPreparedChannel(null);
      }
    };
    window.addEventListener("ap-select-service", handleSelectService);
    return () =>
      window.removeEventListener("ap-select-service", handleSelectService);
  }, []);

  const socialLinks = [
    {
      name: "GitHub",
      url: contact.github,
      handle: "@akashprabhu683",
      ariaLabel: "Akash Prabhu on GitHub (opens in a new tab)",
    },
    {
      name: "LinkedIn",
      url: contact.linkedin,
      handle: "in/akash-daniel-prabhu",
      ariaLabel: "Akash Prabhu on LinkedIn (opens in a new tab)",
    },
  ];

  const validateForm = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!description.trim() || description.trim().length < 10) {
      nextErrors.description =
        "Please provide a brief project description (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildEnquiryMessage = (channel: ContactMethod) => {
    const lines = [
      "Hi Akash, I would like to discuss a website project.",
      "",
      `Name: ${name.trim()}`,
    ];

    if (businessName.trim()) {
      lines.push(`Business / Professional Name: ${businessName.trim()}`);
    }

    lines.push(
      `Service Required: ${serviceRequired}`,
      `Preferred Contact Method: ${channel === "whatsapp" ? "WhatsApp" : "Email"}`,
      "",
      "Project Description:",
      description.trim()
    );

    return lines.join("\n");
  };

  const initiateWhatsApp = () => {
    if (!validateForm() || !whatsappUrl) return;
    trackContactClick("whatsapp");
    trackEnquiryStart("whatsapp", serviceRequired, "");
    const encoded = encodeURIComponent(buildEnquiryMessage("whatsapp"));
    window.open(`${whatsappUrl}?text=${encoded}`, "_blank", "noopener,noreferrer");
    setPreparedChannel("whatsapp");
  };

  const initiateEmail = () => {
    if (!validateForm()) return;
    trackContactClick("email");
    trackEnquiryStart("email", serviceRequired, "");
    const subject = encodeURIComponent(
      `Website Enquiry — ${serviceRequired} (${name.trim()})`
    );
    const body = encodeURIComponent(buildEnquiryMessage("email"));
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setPreparedChannel("email");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (preferredMethod === "whatsapp" && whatsappUrl) {
      initiateWhatsApp();
    } else {
      initiateEmail();
    }
  };

  return (
    <div className="w-full">
      <SectionHeader
        number={SECTION_NUMBERS.contact}
        title="Contact & Project Enquiry"
        subtitle="Small Businesses · Professionals · Tiruvallur & Chennai"
      />

      <div className="border border-border bg-surface p-5 sm:p-8 lg:p-10 transition-colors">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column (5 cols): Intro & Verified Contact Methods */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-accent bg-accent/10 border border-accent/25">
                <span
                  className="w-2 h-2 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <span>Available for Freelance Projects</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-foreground leading-tight">
                Start a Project
              </h3>

              <p className="text-sm text-foreground/85 leading-relaxed">
                Small businesses and professionals across Tiruvallur, Chennai,
                and nearby areas are welcome to reach out. WhatsApp is my
                primary channel for routine communication, Email is available for
                formal enquiries, and Google Meet can be used when a discussion
                or demonstration benefits from a call.
              </p>

              {contact.location && (
                <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground pt-1">
                  <MapPin
                    className="w-3.5 h-3.5 text-accent shrink-0"
                    aria-hidden="true"
                  />
                  <span>Service area: {contact.location}</span>
                </div>
              )}
            </div>

            {/* Direct Verified Contact Methods */}
            <div className="space-y-2.5">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block font-semibold">
                Direct Contact
              </span>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackContactClick("whatsapp")}
                  aria-label={`Message ${portfolioData.name} on WhatsApp (opens in a new tab)`}
                  className="flex items-center justify-between p-3 border border-border bg-background hover:border-accent/50 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <MessageCircle
                      className="w-4 h-4 text-accent shrink-0"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <span className="text-xs font-bold text-foreground block">
                        WhatsApp (Primary)
                      </span>
                      <span className="font-mono text-xs text-muted-foreground truncate block">
                        {contact.phone}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-muted-foreground shrink-0"
                    aria-hidden="true"
                  />
                </a>
              )}

              <a
                href={`mailto:${contact.email}`}
                onClick={() => trackContactClick("email")}
                aria-label={`Email ${portfolioData.name} at ${contact.email}`}
                className="flex items-center justify-between p-3 border border-border bg-background hover:border-accent/50 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail
                    className="w-4 h-4 text-accent shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-foreground block">
                      Email (Formal)
                    </span>
                    <span className="font-mono text-xs text-muted-foreground break-all block">
                      {contact.email}
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-muted-foreground shrink-0"
                  aria-hidden="true"
                />
              </a>

              {contact.phone && (
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                  onClick={() => trackContactClick("phone")}
                  aria-label={`Call ${portfolioData.name} at ${contact.phone}`}
                  className="flex items-center justify-between p-3 border border-border bg-background hover:border-accent/50 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Phone
                      className="w-4 h-4 text-accent shrink-0"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <span className="text-xs font-bold text-foreground block">
                        Phone
                      </span>
                      <span className="font-mono text-xs text-muted-foreground block">
                        {contact.phone}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-muted-foreground shrink-0"
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>

            {/* Social Profiles */}
            <div className="flex flex-wrap gap-3 pt-1">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    const platform = item.name.toLowerCase().includes("github")
                      ? "github"
                      : "linkedin";
                    trackSocialClick(platform, `${platform}_profile`);
                  }}
                  aria-label={item.ariaLabel}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-border bg-background font-mono text-xs text-muted-foreground hover:text-accent hover:border-accent/50 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors"
                >
                  <span>{item.name}</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column (7 cols): Compact Frontend-Only Project Enquiry Form */}
          <div className="lg:col-span-7 border border-border bg-background p-5 sm:p-6 space-y-5">
            <div className="space-y-1 pb-3 border-b border-border">
              <h4 className="font-mono text-xs uppercase tracking-wider font-bold text-foreground">
                Project Enquiry Builder
              </h4>
              <p className="text-xs text-muted-foreground">
                Share a few details below to prepare a structured enquiry for
                WhatsApp or Email. You can review the message before sending it.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="enquiry-name"
                    className="block font-mono text-xs uppercase tracking-wider text-foreground font-semibold"
                  >
                    Name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setPreparedChannel(null);
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "enquiry-name-error" : undefined}
                    className="w-full px-3.5 py-2.5 border border-border bg-surface text-foreground text-sm placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                  />
                  {errors.name && (
                    <p
                      id="enquiry-name-error"
                      role="alert"
                      className="flex items-center gap-1.5 text-xs text-red-500 font-mono"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="enquiry-business"
                    className="block font-mono text-xs uppercase tracking-wider text-foreground font-semibold"
                  >
                    Business / Professional Name{" "}
                    <span className="text-muted-foreground font-normal">(Optional)</span>
                  </label>
                  <input
                    id="enquiry-business"
                    type="text"
                    value={businessName}
                    onChange={(e) => {
                      setBusinessName(e.target.value);
                      setPreparedChannel(null);
                    }}
                    placeholder="Shop, brand, or profession"
                    className="w-full px-3.5 py-2.5 border border-border bg-surface text-foreground text-sm placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="enquiry-service"
                    className="block font-mono text-xs uppercase tracking-wider text-foreground font-semibold"
                  >
                    Service Required
                  </label>
                  <select
                    id="enquiry-service"
                    value={serviceRequired}
                    onChange={(e) => {
                      setServiceRequired(e.target.value as ServiceOption);
                      setPreparedChannel(null);
                    }}
                    className="w-full px-3.5 py-2.5 border border-border bg-surface text-foreground text-sm focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <fieldset className="space-y-1.5">
                  <legend className="block font-mono text-xs uppercase tracking-wider text-foreground font-semibold">
                    Preferred Contact Method
                  </legend>
                  <div className="grid grid-cols-2 gap-2">
                    {whatsappUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          setPreferredMethod("whatsapp");
                          setPreparedChannel(null);
                        }}
                        aria-pressed={preferredMethod === "whatsapp"}
                        className={`cursor-pointer inline-flex items-center justify-center gap-1.5 px-3 py-2.5 border font-mono text-xs uppercase tracking-wider font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none ${
                          preferredMethod === "whatsapp"
                            ? "border-accent bg-accent text-accent-foreground"
                            : "border-border bg-surface text-foreground hover:border-foreground"
                        }`}
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setPreferredMethod("email");
                        setPreparedChannel(null);
                      }}
                      aria-pressed={preferredMethod === "email"}
                      className={`cursor-pointer inline-flex items-center justify-center gap-1.5 px-3 py-2.5 border font-mono text-xs uppercase tracking-wider font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none ${
                        preferredMethod === "email"
                          ? "border-accent bg-accent text-accent-foreground"
                          : "border-border bg-surface text-foreground hover:border-foreground"
                      }`}
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Email</span>
                    </button>
                  </div>
                </fieldset>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="enquiry-description"
                  className="block font-mono text-xs uppercase tracking-wider text-foreground font-semibold"
                >
                  Brief Project Description <span className="text-accent">*</span>
                </label>
                <textarea
                  id="enquiry-description"
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    setPreparedChannel(null);
                    if (errors.description)
                      setErrors({ ...errors, description: undefined });
                  }}
                  placeholder="Briefly describe your business or website goal, pages needed, and any key features."
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={
                    errors.description ? "enquiry-description-error" : undefined
                  }
                  className="w-full px-3.5 py-2.5 border border-border bg-surface text-foreground text-sm placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none resize-y"
                />
                {errors.description && (
                  <p
                    id="enquiry-description-error"
                    role="alert"
                    className="flex items-center gap-1.5 text-xs text-red-500 font-mono"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.description}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  className="cursor-pointer inline-flex items-center justify-center gap-2 px-5 py-3 bg-accent text-accent-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:opacity-90 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-opacity w-full sm:w-auto"
                >
                  {preferredMethod === "whatsapp" && whatsappUrl ? (
                    <>
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Open in WhatsApp</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Open in Email</span>
                    </>
                  )}
                </button>

                {preferredMethod === "whatsapp" ? (
                  <button
                    type="button"
                    onClick={initiateEmail}
                    className="cursor-pointer inline-flex items-center justify-center gap-2 px-5 py-3 border border-border bg-surface text-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:border-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors w-full sm:w-auto"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Use Email Instead</span>
                  </button>
                ) : whatsappUrl ? (
                  <button
                    type="button"
                    onClick={initiateWhatsApp}
                    className="cursor-pointer inline-flex items-center justify-center gap-2 px-5 py-3 border border-border bg-surface text-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:border-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors w-full sm:w-auto"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Use WhatsApp Instead</span>
                  </button>
                ) : null}
              </div>

              {preparedChannel && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-3.5 border border-accent/40 bg-accent/10 flex items-start gap-2.5 text-xs text-foreground leading-relaxed"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-accent shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    {preparedChannel === "whatsapp"
                      ? "Your enquiry message is prepared in WhatsApp. Please review the details and send it in WhatsApp to complete your enquiry."
                      : "Your enquiry message is prepared in your email app. Please review the details and send the email to complete your enquiry."}
                  </span>
                </div>
              )}

              <p className="font-mono text-[11px] text-muted-foreground leading-relaxed">
                Note: Enquiries are not stored on a server or sent automatically.
                Submitting validates your details and opens WhatsApp or your
                email app with a pre-filled message for you to review and send.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

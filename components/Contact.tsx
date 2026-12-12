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
} from "lucide-react";

const SERVICE_ITEMS = portfolioData.serviceCategories.flatMap(
  (category) => category.items
);

const PROJECT_TYPES = [
  ...SERVICE_ITEMS.map((item) => `${item.title} (${item.price}+)`),
  "Web Application / Custom Scope",
];

const BUDGET_RANGES = [
  "₹4,999 – ₹6,999",
  "₹7,000 – ₹9,999",
  "₹10,000 – ₹14,999",
  "₹15,000+",
  "Not sure yet / Need estimate",
];

function getDefaultBudgetForProjectType(projectType: string): string {
  const selectedService = SERVICE_ITEMS.find((item) =>
    projectType.startsWith(item.title)
  );

  if (!selectedService) return "Not sure yet / Need estimate";

  const startingPrice = Number(selectedService.price.replace(/[^\d]/g, ""));

  if (startingPrice <= 6999) return "₹4,999 – ₹6,999";
  if (startingPrice <= 9999) return "₹7,000 – ₹9,999";
  if (startingPrice <= 14999) return "₹10,000 – ₹14,999";
  return "₹15,000+";
}

const DEFAULT_PROJECT_TYPE =
  PROJECT_TYPES.find((type) => type.startsWith("Business Website")) ??
  PROJECT_TYPES[0];

interface FormErrors {
  name?: string;
  email?: string;
  description?: string;
}

export function Contact() {
  const { contact } = portfolioData;
  const phoneDigits = (contact.phone || "").replace(/\D/g, "");
  const whatsappUrl = phoneDigits ? `https://wa.me/${phoneDigits}` : "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(DEFAULT_PROJECT_TYPE);
  const [budget, setBudget] = useState(() =>
    getDefaultBudgetForProjectType(DEFAULT_PROJECT_TYPE)
  );
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleSelectService = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      const title = customEvent.detail;
      if (!title) return;
      const matched = PROJECT_TYPES.find((type) =>
        type.toLowerCase().startsWith(title.toLowerCase())
      );
      if (matched) {
        setProjectType(matched);
        setBudget(getDefaultBudgetForProjectType(matched));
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
    const emailTrimmed = email.trim();
    if (!emailTrimmed) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!description.trim() || description.trim().length < 10) {
      nextErrors.description =
        "Please provide a brief project description (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildEnquiryMessage = () => {
    return [
      `Hi Akash, I would like to discuss a website project.`,
      ``,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Project Type: ${projectType}`,
      `Estimated Budget: ${budget}`,
      `Project Details:`,
      `${description.trim()}`,
    ].join("\n");
  };

  const handleSendWhatsApp = () => {
    if (!validateForm() || !whatsappUrl) return;
    trackContactClick("whatsapp");
    trackEnquiryStart("whatsapp", projectType, budget);
    const encoded = encodeURIComponent(buildEnquiryMessage());
    window.open(`${whatsappUrl}?text=${encoded}`, "_blank", "noopener,noreferrer");
  };

  const handleSendEmail = () => {
    if (!validateForm()) return;
    trackContactClick("email");
    trackEnquiryStart("email", projectType, budget);
    const subject = encodeURIComponent(
      `Website Project Enquiry — ${projectType} (${name.trim()})`
    );
    const body = encodeURIComponent(buildEnquiryMessage());
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="w-full">
      <SectionHeader
        number={SECTION_NUMBERS.contact}
        title="Contact & Project Enquiry"
        subtitle="Small Businesses · Professionals · Startups"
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
                Small businesses, independent professionals, and founders are
                welcome to reach out. WhatsApp is my primary channel for routine
                communication, Email is available for formal enquiries, and
                Google Meet can be used when a discussion or demonstration
                benefits from a call.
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
                        WhatsApp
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
                      Email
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

          {/* Right Column (7 cols): Frontend-Only Project Enquiry Form */}
          <div className="lg:col-span-7 border border-border bg-background p-5 sm:p-6 space-y-5">
            <div className="space-y-1 pb-3 border-b border-border">
              <h4 className="font-mono text-xs uppercase tracking-wider font-bold text-foreground">
                Project Enquiry Builder
              </h4>
              <p className="text-xs text-muted-foreground">
                Fill in your project details below to prepare a structured
                message for WhatsApp or Email.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendEmail();
              }}
              noValidate
              className="space-y-4"
            >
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
                    htmlFor="enquiry-email"
                    className="block font-mono text-xs uppercase tracking-wider text-foreground font-semibold"
                  >
                    Email <span className="text-accent">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "enquiry-email-error" : undefined}
                    className="w-full px-3.5 py-2.5 border border-border bg-surface text-foreground text-sm placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                  />
                  {errors.email && (
                    <p
                      id="enquiry-email-error"
                      role="alert"
                      className="flex items-center gap-1.5 text-xs text-red-500 font-mono"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="enquiry-type"
                    className="block font-mono text-xs uppercase tracking-wider text-foreground font-semibold"
                  >
                    Business / Project Type
                  </label>
                  <select
                    id="enquiry-type"
                    value={projectType}
                    onChange={(e) => {
                      const nextType = e.target.value;
                      setProjectType(nextType);
                      setBudget(getDefaultBudgetForProjectType(nextType));
                    }}
                    className="w-full px-3.5 py-2.5 border border-border bg-surface text-foreground text-sm focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="enquiry-budget"
                    className="block font-mono text-xs uppercase tracking-wider text-foreground font-semibold"
                  >
                    Estimated Budget Range
                  </label>
                  <select
                    id="enquiry-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-border bg-surface text-foreground text-sm focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                  >
                    {BUDGET_RANGES.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="enquiry-description"
                  className="block font-mono text-xs uppercase tracking-wider text-foreground font-semibold"
                >
                  Project Description <span className="text-accent">*</span>
                </label>
                <textarea
                  id="enquiry-description"
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    if (errors.description)
                      setErrors({ ...errors, description: undefined });
                  }}
                  placeholder="Briefly describe your business, required pages or features, and target timeline."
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
                {whatsappUrl && (
                  <button
                    type="button"
                    onClick={handleSendWhatsApp}
                    className="cursor-pointer inline-flex items-center justify-center gap-2 px-5 py-3 bg-accent text-accent-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:opacity-90 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-opacity w-full sm:w-auto"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </button>
                )}

                <button
                  type="submit"
                  className="cursor-pointer inline-flex items-center justify-center gap-2 px-5 py-3 bg-foreground text-background font-mono text-xs uppercase tracking-wider font-semibold hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors w-full sm:w-auto"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send via Email</span>
                </button>
              </div>

              <p className="font-mono text-[11px] text-muted-foreground leading-relaxed">
                Note: This form does not store data on a server. Clicking either
                button validates your details and opens WhatsApp or your email
                app with a pre-filled enquiry message.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

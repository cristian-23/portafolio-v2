"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  Check,
  Copy,
  FileText,
  Mail,
  MessageCircle,
} from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { GsapReveal } from "@/components/ui/gsap-reveal";

interface ContactSectionProps {
  dict: Dictionary["contact"];
}

export function ContactSection({ dict }: ContactSectionProps) {
  const { profile, certificates } = portfolioData;
  const [copied, setCopied] = React.useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success(dict.emailCopied);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <GsapReveal className="max-w-xl space-y-6">
          <h2
            id="contact-heading"
            className="font-display text-2xl font-normal tracking-tight text-foreground sm:text-3xl"
          >
            {dict.title}
          </h2>

          <p className="font-display text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            {dict.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 font-display text-sm text-foreground transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4 text-accent" />
              <span>{profile.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={dict.copyEmail}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2.5 font-nav text-[11px] font-medium text-muted-foreground transition-colors hover:border-white/25 hover:text-foreground cursor-pointer"
            >
              {copied ? (
                <Check className="h-3 w-3 text-emerald-400" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
              <span>{dict.copyEmail}</span>
            </button>
          </div>

          {/* Minimal social & credentials row */}
          <div className="flex flex-wrap items-center gap-5 pt-2">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <MessageCircle className="h-5 w-5" />
            </a>

            <span aria-hidden="true" className="h-4 w-px bg-white/10" />

            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <FileText className="h-3.5 w-3.5 text-accent" />
              <span>{dict.cvLabel}</span>
            </a>

            {certificates[0] ? (
              <a
                href={certificates[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {dict.certificatesLabel} (PDF)
              </a>
            ) : null}
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}

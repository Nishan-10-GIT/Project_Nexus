import { ArrowUpRight, Mail, MapPin, Linkedin, Github } from "lucide-react";
import { AnimatedReveal } from "@/components/effects/animated-reveal";

const contactLinks = [
  {
    label: "Email",
    value: "[PLACEHOLDER] replace-with-verified-email@example.com",
    href: "mailto:replace-with-verified-email@example.com",
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "github.com/Nishan-10-GIT",
    href: "https://github.com/Nishan-10-GIT",
    icon: Github,
  },
  {
    label: "LinkedIn",
    value: "[PLACEHOLDER] add-verified-linkedin-url",
    href: "#",
    icon: Linkedin,
  },
  {
    label: "Resume",
    value: "[PLACEHOLDER] add-verified-resume-link",
    href: "#",
    icon: ArrowUpRight,
  },
] as const;

export function ContactSection() {
  return (
    <section id="contact" className="relative z-10 px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto w-full max-w-[1200px]">
        <AnimatedReveal as="div" staggerChildren={0.07} className="space-y-10 sm:space-y-12">
          <AnimatedReveal as="header" className="max-w-3xl space-y-4">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.42em] text-secondary/90">CONTACT</p>
            <h2 className="font-heading text-[clamp(2.2rem,3.9vw,4rem)] font-semibold leading-[0.97] tracking-[-0.05em] text-white">
              Let&apos;s Build the Next Engineering Mission
            </h2>
            <p className="max-w-2xl text-[1rem] leading-8 text-secondary sm:text-[1.05rem] sm:leading-9">
              Open for engineering collaborations, research discussions, and impactful product-building opportunities.
            </p>
          </AnimatedReveal>

          <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
            <AnimatedReveal as="article" hoverLift className="surface-panel rounded-[1.75rem] p-6 sm:p-7">
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                <MapPin className="mt-1 h-4 w-4 text-crimson" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.32em] text-secondary/85">Availability</p>
                  <p className="mt-2 text-sm leading-7 text-white/78">
                    Available for internships, research collaborations, and engineering-focused product work.
                  </p>
                </div>
              </div>

              <a
                href="mailto:replace-with-verified-email@example.com"
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-crimson px-5 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-crimson-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                aria-label="Send an email"
              >
                Start a Conversation
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </AnimatedReveal>

            <AnimatedReveal as="article" hoverLift className="surface-panel rounded-[1.75rem] p-6 sm:p-7">
              <span id="resume" className="sr-only" aria-hidden="true">
                Resume anchor
              </span>
              <div className="space-y-3">
                {contactLinks.map((contactLink) => {
                  const Icon = contactLink.icon;

                  return (
                    <a
                      key={contactLink.label}
                      href={contactLink.href}
                      target={contactLink.href.startsWith("http") ? "_blank" : undefined}
                      rel={contactLink.href.startsWith("http") ? "noreferrer" : undefined}
                      className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 transition-colors duration-300 hover:border-crimson/35 hover:bg-crimson/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      aria-label={`Open ${contactLink.label}`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-white/76 transition-colors duration-300 group-hover:text-white" aria-hidden="true" />
                        <div>
                          <p className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-secondary/85">{contactLink.label}</p>
                          <p className="text-sm text-white/78">{contactLink.value}</p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-white/58 transition-colors duration-300 group-hover:text-white" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </AnimatedReveal>
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}

import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Mission", href: "#mission-profile" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Research", href: "#research" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
] as const;

const socialLinks = [
  { label: "GitHub", href: "https://github.com/Nishan-10-GIT", icon: Github },
  { label: "LinkedIn", href: "#", icon: Linkedin },
  { label: "Email", href: "mailto:replace-with-verified-email@example.com", icon: Mail },
] as const;

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 px-6 pb-10 pt-4 sm:px-8 lg:px-10">
      <div className="mx-auto w-full max-w-[1200px] rounded-[1.75rem] border border-white/10 bg-[rgba(10,10,10,0.62)] p-6 backdrop-blur-xl sm:p-7">
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="font-heading text-xl font-semibold tracking-[-0.03em] text-white">Project Nexus</p>
              <p className="mt-1 text-sm text-white/64">Engineering Operating System</p>
            </div>

            <a
              href="#home"
              className="inline-flex items-center justify-center gap-2 self-start rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-sm text-white/86 transition-colors duration-300 hover:border-crimson/40 hover:bg-crimson/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-label="Back to top"
            >
              Back to Top
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-2">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-white/72 transition-colors duration-300 hover:border-crimson/35 hover:bg-crimson/8 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs uppercase tracking-[0.2em] text-white/48">
              {currentYear} Project Nexus. All rights reserved.
            </p>

            <div className="flex items-center gap-2">
              {socialLinks.map((socialLink) => {
                const Icon = socialLink.icon;

                return (
                  <a
                    key={socialLink.label}
                    href={socialLink.href}
                    target={socialLink.href.startsWith("http") ? "_blank" : undefined}
                    rel={socialLink.href.startsWith("http") ? "noreferrer" : undefined}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-white/72 transition-colors duration-300 hover:border-crimson/35 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    aria-label={`Open ${socialLink.label}`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {socialLink.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

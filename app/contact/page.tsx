import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import { FaTelegram, FaFacebook, FaGithub } from "react-icons/fa6";
import { ContactForm } from "@/src/components/contact/ContactForm";
import { portfolio } from "@/src/config/portfolio";
import { Separator } from "@/src/components/ui/separator";

export const metadata: Metadata = {
  title: `Contact — ${portfolio.name}`,
  description: `Get in touch with ${portfolio.name}.`,
};

const socialLinks = [
  { href: portfolio.github, icon: FaGithub, label: "GitHub", handle: "@Keo-Mongkol" },
  { href: portfolio.telegram, icon: FaTelegram, label: "Telegram", handle: "+855 70 662 693" },
  { href: portfolio.facebook, icon: FaFacebook, label: "Facebook", handle: "keo.mongkol.7" },
  { href: `mailto:${portfolio.email}`, icon: Mail, label: "Email", handle: portfolio.email },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
        {/* Left — info */}
        <div className="space-y-8">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Contact
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-foreground">
              Let&apos;s work together
            </h1>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Have a project in mind or want to discuss an opportunity? I&apos;m
              always open to new collaborations and conversations.
            </p>
          </div>

          <div className="space-y-3">
            {socialLinks.map(({ href, icon: Icon, label, handle }) => (
              <Link
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all duration-200 hover:border-foreground/20 hover:bg-secondary/50 group"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    {label}
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    {handle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
          <h2 className="mb-6 text-lg font-semibold text-foreground">
            Send a message
          </h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { Coffee } from "lucide-react";
import { FaTelegram, FaFacebook, FaGithub } from "react-icons/fa6";
import { portfolio } from "@/src/config/portfolio";
import { Separator } from "@/src/components/ui/separator";

const socialLinks = [
  { href: portfolio.github, icon: FaGithub, label: "GitHub" },
  { href: portfolio.telegram, icon: FaTelegram, label: "Telegram" },
  { href: portfolio.facebook, icon: FaFacebook, label: "Facebook" },
  { href: portfolio.kofi, icon: Coffee, label: "Ko-fi" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {/* Left — name + tagline */}
          <div className="space-y-1">
            <p className="font-semibold text-foreground">{portfolio.name}</p>
            <p className="text-sm text-muted-foreground">{portfolio.role}</p>
          </div>

          {/* Right — social links */}
          <div className="flex items-center gap-1">
            {socialLinks.map(({ href, icon: Icon, label }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground hover:bg-secondary"
              >
                <Icon className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {year} {portfolio.name}. Built with Next.js & Tailwind CSS.
          </p>
          <p>Designed for speed, accessibility, and clean aesthetics.</p>
        </div>
      </div>
    </footer>
  );
}

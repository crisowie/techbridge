import React from "react";
import Link from "next/link";
import { MapPin, Mail, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { pillars } from "@/data/pillars";
import { TechBridgeLogo } from "@/components/ui/Logo";

export function Footer() {
  const currentYear = 2026;
  const activeSocials = siteConfig.socials.filter((s) => Boolean(s.href));

  return (
    <footer className="border-t border-white/10 bg-[#07111F] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block" aria-label="TechBridge Home">
              <TechBridgeLogo variant="light" />
            </Link>
            <p className="mt-4 font-display text-sm font-medium text-teal-400">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {siteConfig.shortDescription}
            </p>
            <div className="mt-6 flex items-center gap-2 text-xs text-slate-400">
              <MapPin className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
              <span>
                {siteConfig.location.city}, {siteConfig.location.state},{" "}
                {siteConfig.location.country}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
                Organisation
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {siteConfig.navigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
                What We Do
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {pillars.map((pillar) => (
                  <li key={pillar.id}>
                    <Link
                      href={`/what-we-do#${pillar.id}`}
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      {pillar.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
                Connect &amp; Enquiries
              </h3>
              <div className="mt-4 space-y-4 text-sm">
                <div>
                  <p className="text-xs font-medium text-slate-400">Direct Enquiries</p>
                  {siteConfig.contact.generalEmail ? (
                    <a
                      href={`mailto:${siteConfig.contact.generalEmail}`}
                      className="mt-1 flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white break-all"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-teal-400" aria-hidden="true" />
                      <span>{siteConfig.contact.generalEmail}</span>
                    </a>
                  ) : (
                    <Link
                      href="/contact?enquiry=general"
                      className="mt-1 inline-flex items-center gap-1 text-slate-300 transition-colors hover:text-white"
                    >
                      <span>Send a direct message</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-400">
                    Partnership Enquiries
                  </p>
                  <Link
                    href="/contact?enquiry=partnership"
                    className="mt-1 inline-flex items-center gap-1 text-blue-400 transition-colors hover:text-blue-300"
                  >
                    <span>Start a partnership conversation</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                {activeSocials.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-slate-400">Social Channels</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {activeSocials.map((social) => (
                        <li key={social.name}>
                          <a
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                          >
                            {social.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.name}. Independent nonprofit African
            technology organisation.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

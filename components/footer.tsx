import Link from "next/link";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { footerLinks, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-24 bg-plum-800 text-cream-100">
      <div className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <h2 className="font-serif text-3xl">{site.name}</h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream-100/70">{site.description}</p>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-cream-100/20 px-4 py-2 text-sm transition hover:border-saffron-400 hover:text-saffron-300"
            >
              <MessageCircle className="h-4 w-4" />
              Join the WhatsApp group
            </a>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-eyebrow text-saffron-300">Visit</h3>
            <ul className="mt-5 space-y-4 text-sm text-cream-100/80">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron-300" />
                <span>{site.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-saffron-300" />
                <a href={`tel:${site.phoneHref}`} className="hover:text-saffron-300">
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-saffron-300" />
                <a href={`mailto:${site.email}`} className="break-all hover:text-saffron-300">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-eyebrow text-saffron-300">Explore</h3>
            <ul className="mt-5 grid gap-3 text-sm text-cream-100/80">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-saffron-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-cream-100/10 pt-8 text-xs text-cream-100/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. Founder-Acarya: His Divine Grace A.C. Bhaktivedanta Swami
            Prabhupada.
          </p>
          <p>Mailing address: {site.mailingAddress}</p>
        </div>
      </div>
    </footer>
  );
}

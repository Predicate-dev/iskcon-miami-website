import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, Facebook, Youtube, Instagram } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach ISKCON Miami by phone, email or WhatsApp for visits, classes, donations and service."
};

export default function ContactPage() {
  return (
    <>
      <PageShell
        eyebrow="Get in touch"
        title="Contact"
        body="The temple office answers questions about visiting, classes, festivals, donations and service."
      />

      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          <Reveal>
            <a href={`tel:${site.phoneHref}`} className="card card-hover block h-full">
              <Phone className="h-6 w-6 text-saffron-600" />
              <h2 className="mt-5 text-xl text-plum-800">Call</h2>
              <p className="mt-2 font-serif text-2xl text-plum-800">{site.phone}</p>
            </a>
          </Reveal>
          <Reveal delay={0.08}>
            <a href={`mailto:${site.email}`} className="card card-hover block h-full">
              <Mail className="h-6 w-6 text-saffron-600" />
              <h2 className="mt-5 text-xl text-plum-800">Email</h2>
              <p className="mt-2 break-all text-plum-700">{site.email}</p>
            </a>
          </Reveal>
          <Reveal delay={0.16}>
            <a href={site.whatsapp} target="_blank" rel="noreferrer" className="card card-hover block h-full">
              <MessageCircle className="h-6 w-6 text-saffron-600" />
              <h2 className="mt-5 text-xl text-plum-800">WhatsApp</h2>
              <p className="mt-2 text-plum-700">Join the community group for announcements and class links.</p>
            </a>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Reveal delay={0.1}>
            <div className="card h-full">
              <MapPin className="h-6 w-6 text-saffron-600" />
              <h2 className="mt-5 text-2xl text-plum-800">Addresses</h2>
              <div className="rule my-6" />
              <dl className="space-y-5 text-sm">
                <div>
                  <dt className="text-plum-500">Temple</dt>
                  <dd className="mt-1 text-lg text-plum-800">{site.address}</dd>
                </div>
                <div>
                  <dt className="text-plum-500">Mailing</dt>
                  <dd className="mt-1 text-lg text-plum-800">{site.mailingAddress}</dd>
                </div>
              </dl>
              <Link href="/visit" className="mt-8 inline-block text-sm font-medium text-saffron-600 hover:underline">
                Directions and parking
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="card flex h-full flex-col justify-between">
              <div>
                <h2 className="text-2xl text-plum-800">Follow along</h2>
                <p className="mt-3 leading-relaxed text-plum-600">
                  Festival announcements, class recordings and darshan photographs are posted regularly.
                </p>
              </div>
              <div className="mt-8 flex gap-3">
                <Social href={site.social.facebook} label="Facebook">
                  <Facebook className="h-5 w-5" />
                </Social>
                <Social href={site.social.youtube} label="YouTube">
                  <Youtube className="h-5 w-5" />
                </Social>
                <Social href={site.social.instagram} label="Instagram">
                  <Instagram className="h-5 w-5" />
                </Social>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}

function Social({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-plum/10 text-plum-700 transition hover:border-saffron-400 hover:bg-saffron-500 hover:text-white"
    >
      {children}
    </a>
  );
}

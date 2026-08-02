import type { Metadata } from "next";
import { HeartHandshake, Landmark, Mail, Send, Globe2, CreditCard } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { donationMethods } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Donate",
  description: "Support ISKCON Miami through Zelle, PayPal, check, or domestic and international wire transfer."
};

const icons = [Send, CreditCard, Mail, Landmark, Globe2];

export default function DonatePage() {
  return (
    <>
      <PageShell
        eyebrow="Donations"
        title="Support the temple"
        body="Daily worship, the Sunday feast and every festival are carried by the community. Contributions of any size help."
      />

      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {donationMethods.map((method, i) => {
            const Icon = icons[i] ?? HeartHandshake;
            return (
              <Reveal key={method.name} delay={i * 0.06}>
                <article className="card card-hover flex h-full flex-col">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-saffron-50 text-saffron-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-6 text-2xl text-plum-800">{method.name}</h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-plum-600">{method.description}</p>
                  {method.detail ? (
                    <p className="mt-5 rounded-2xl bg-cream-200/70 p-4 text-sm text-plum-700">{method.detail}</p>
                  ) : null}
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-14 overflow-hidden rounded-4xl bg-gradient-to-br from-saffron-500 to-lotus p-10 text-white shadow-lift md:p-14">
            <HeartHandshake className="h-9 w-9" />
            <h2 className="mt-6 font-serif text-4xl">Arranging a donation</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-white/85">
              For Zelle addresses, PayPal links, or wire transfer details, contact the temple office and someone will
              send them to you directly.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={`mailto:${site.email}`}
                className="rounded-full bg-white/95 px-6 py-3 text-sm font-medium text-plum-800 transition hover:bg-white"
              >
                {site.email}
              </a>
              <a
                href={`tel:${site.phoneHref}`}
                className="rounded-full border border-white/40 px-6 py-3 text-sm transition hover:bg-white/10"
              >
                {site.phone}
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <p className="mt-8 text-sm text-plum-500">
            Checks may be mailed to {site.mailingAddress}. Please confirm the correct payee name with the office before
            sending.
          </p>
        </Reveal>
      </Section>
    </>
  );
}

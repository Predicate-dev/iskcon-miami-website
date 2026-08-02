import type { Metadata } from "next";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { resources } from "@/lib/content";

export const metadata: Metadata = {
  title: "Resources",
  description: "Scripture libraries, ISKCON news, child protection and study resources recommended by ISKCON Miami."
};

export default function ResourcesPage() {
  return (
    <>
      <PageShell
        eyebrow="Useful resources"
        title="Resources"
        body="Libraries, news and study material from across ISKCON, alongside the offices that serve the wider society."
      />

      <Section>
        <Reveal>
          <a
            href="https://safetemple.org/"
            target="_blank"
            rel="noreferrer"
            className="group mb-10 flex flex-col gap-5 rounded-4xl bg-plum-800 p-9 text-cream-100 transition hover:bg-plum-900 md:flex-row md:items-center md:gap-8 md:p-12"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-saffron-500 text-white">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <span className="flex-1">
              <span className="flex items-center gap-2 font-serif text-2xl">
                ISKCON Child Protection Office
                <ExternalLink className="h-4 w-4 opacity-60" />
              </span>
              <span className="mt-2 block leading-relaxed text-cream-100/70">
                The society-wide office responsible for the safety and protection of children, including how to report a
                concern.
              </span>
            </span>
          </a>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {resources
            .filter((resource) => !resource.href.includes("safetemple"))
            .map((resource, i) => (
              <Reveal key={resource.name} delay={i * 0.06}>
                <a href={resource.href} target="_blank" rel="noreferrer" className="card card-hover group block h-full">
                  <h2 className="flex items-start gap-2 text-xl leading-snug text-plum-800 transition group-hover:text-saffron-600">
                    {resource.name}
                    <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0 opacity-50" />
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-plum-600">{resource.description}</p>
                </a>
              </Reveal>
            ))}
        </div>
      </Section>
    </>
  );
}

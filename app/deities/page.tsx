import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { images } from "@/lib/images";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { deities, history } from "@/lib/content";

export const metadata: Metadata = {
  title: "Deities & History",
  description:
    "The Deities worshipped at ISKCON Miami and the story of the community from 1970 to its home in Coconut Grove."
};

export default function DeitiesPage() {
  return (
    <>
      <PageShell
        eyebrow="About our temple"
        title="Deities & history"
        body="Four sets of Deities receive daily worship here. Each arrived at a different point in a story that begins in 1970."
        image={images.altarWorship}
      />

      <Section eyebrow="The altar" title="Worshipped daily">
        <div className="grid gap-6 md:grid-cols-2">
          {deities.map((deity, i) => (
            <Reveal key={deity.name} delay={i * 0.07}>
              <article className="card card-hover h-full">
                <h3 className="text-2xl leading-snug text-plum-800">{deity.name}</h3>
                <div className="rule my-5" />
                <p className="leading-relaxed text-plum-600">{deity.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <section className="bg-plum-800 text-cream-100">
        <div className="mx-auto max-w-7xl px-5 py-24 md:py-32">
          <Reveal className="max-w-3xl">
            <p className="eyebrow text-saffron-300">Since 1970</p>
            <h2 className="mt-4 text-4xl md:text-5xl">How the temple came to Coconut Grove</h2>
            <p className="mt-5 text-lg leading-relaxed text-cream-100/70">
              Five locations in nineteen years, and the Deities who came with the community each time.
            </p>
          </Reveal>

          <ol className="relative mt-16 space-y-10 border-l border-cream-100/15 pl-8 md:pl-12">
            {history.map((milestone, i) => (
              <Reveal key={milestone.year} delay={i * 0.05}>
                <li className="relative">
                  <span className="absolute -left-[41px] top-2 h-3 w-3 rounded-full bg-saffron-400 ring-4 ring-plum-800 md:-left-[57px]" />
                  <p className="font-mono text-sm text-saffron-300">{milestone.year}</p>
                  <h3 className="mt-2 font-serif text-2xl text-cream-100">{milestone.title}</h3>
                  <p className="mt-3 max-w-2xl leading-relaxed text-cream-100/70">{milestone.detail}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

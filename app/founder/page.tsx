import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Founder-Acarya",
  description:
    "His Divine Grace A.C. Bhaktivedanta Swami Prabhupada, Founder-Acarya of the International Society for Krishna Consciousness."
};

export default function FounderPage() {
  return (
    <>
      <PageShell
        eyebrow="About our temple"
        title="Founder-Acarya"
        body="His Divine Grace A.C. Bhaktivedanta Swami Prabhupada, who founded the International Society for Krishna Consciousness."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <div className="space-y-6 text-lg leading-relaxed text-plum-700">
              <p>
                Srila Prabhupada founded ISKCON in New York in 1966, having arrived in the United States the year before
                at the age of sixty-nine. In the eleven years that followed he established temples around the world,
                translated and commented on the central texts of the Vaisnava tradition, and guided the communities that
                grew around them.
              </p>
              <p>
                He visited Miami in 1975, spending three days with the devotees here — a visit still remembered in this
                community. His murti is honored on the altar, and Guru-puja is offered to him each morning at 7:20.
              </p>
              <p>
                His translations of the Bhagavad-gita, Srimad-Bhagavatam and Caitanya-caritamrta remain the texts read in
                the temple&apos;s daily classes, and his position as Founder-Acarya means his instructions continue to guide
                how the society is run.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="space-y-8">
            <figure>
              <Image
                src={images.prabhupada.src}
                alt={images.prabhupada.alt}
                width={images.prabhupada.width}
                height={images.prabhupada.height}
                className="rounded-4xl shadow-soft"
              />
              <figcaption className="mt-3 text-sm text-plum-500">
                The murti of Srila Prabhupada in the temple room, where Guru-puja is offered each morning.
              </figcaption>
            </figure>

            <aside className="card h-fit">
              <h2 className="text-2xl text-plum-800">Learn more</h2>
              <div className="rule my-6" />
              <ul className="space-y-5">
                <ResourceLink
                  href="https://founderacharya.com/"
                  title="Founder-Acarya"
                  detail="On his life and his ongoing position in ISKCON"
                />
                <ResourceLink
                  href="https://vedabase.io/en/"
                  title="Vedabase"
                  detail="His complete books, letters and lectures, searchable"
                />
                <ResourceLink
                  href="https://vanipedia.org/wiki/Main_Page"
                  title="Vanipedia"
                  detail="His teachings organized by topic"
                />
              </ul>
            </aside>
          </Reveal>
        </div>
      </Section>
    </>
  );
}

function ResourceLink({ href, title, detail }: { href: string; title: string; detail: string }) {
  return (
    <li>
      <a href={href} target="_blank" rel="noreferrer" className="group block">
        <span className="flex items-center gap-2 font-medium text-plum-800 transition group-hover:text-saffron-600">
          {title}
          <ExternalLink className="h-3.5 w-3.5" />
        </span>
        <span className="mt-1 block text-sm text-plum-500">{detail}</span>
      </a>
    </li>
  );
}

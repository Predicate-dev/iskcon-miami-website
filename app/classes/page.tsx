import type { Metadata } from "next";
import Link from "next/link";
import { Sunrise, Sunset, Languages } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { images } from "@/lib/images";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { classSubjects } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Classes",
  description:
    "Daily Srimad-Bhagavatam and Bhagavad-gita classes at ISKCON Miami, plus Spanish-language classes online."
};

export default function ClassesPage() {
  return (
    <>
      <PageShell
        eyebrow="Devotional events"
        title="Classes"
        body="Scripture is read and discussed twice a day, every day. No preparation is needed and no one is asked to speak."
        image={images.gathering}
      />

      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          <Reveal>
            <div className="card h-full">
              <Sunrise className="h-7 w-7 text-saffron-600" />
              <h2 className="mt-5 text-2xl text-plum-800">Morning</h2>
              <p className="mt-2 font-mono text-sm text-saffron-600">7:45 – 8:45 AM, daily</p>
              <p className="mt-4 leading-relaxed text-plum-600">
                Srimad-Bhagavatam class follows Guru-puja — a verse read aloud, then its meaning discussed.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="card h-full">
              <Sunset className="h-7 w-7 text-saffron-600" />
              <h2 className="mt-5 text-2xl text-plum-800">Evening</h2>
              <p className="mt-2 font-mono text-sm text-saffron-600">7:00 – 7:30 PM · Sundays 6:30 – 7:15 PM</p>
              <p className="mt-4 leading-relaxed text-plum-600">
                Bhagavad-gita class follows Gaura Arati. On Sundays it runs longer and leads into the feast.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="card h-full border-saffron-200 bg-gradient-to-br from-white/90 to-saffron-50/70">
              <Languages className="h-7 w-7 text-saffron-600" />
              <h2 className="mt-5 text-2xl text-plum-800">En español</h2>
              <p className="mt-2 text-sm text-saffron-600">Bhagavad-gita y Srimad-Bhagavatam</p>
              <p className="mt-4 leading-relaxed text-plum-600">
                Spanish-language classes are held online. Contact the temple for the current meeting link and times.
              </p>
              <Link href="/contact" className="mt-6 inline-block text-sm font-medium text-saffron-600 hover:underline">
                Ask about Spanish classes
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section eyebrow="What we study" title="Texts taken up through the year" className="pt-0">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {classSubjects.map((subject, i) => (
            <Reveal key={subject.title} delay={i * 0.06}>
              <article className="card card-hover h-full">
                <h3 className="text-xl text-plum-800">{subject.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-plum-600">{subject.description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-12 rounded-3xl bg-plum-800 p-9 text-cream-100 md:p-12">
            <h2 className="font-serif text-3xl">Recordings and announcements</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-cream-100/75">
              Recent classes are shared with the community, along with notice of upcoming ones. Join the WhatsApp group
              or write to the temple to be added to the mailing list.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-cream-100 px-6 py-3 text-sm font-medium text-plum-800 transition hover:bg-saffron-300"
              >
                Join WhatsApp group
              </a>
              <Link
                href="/contact"
                className="rounded-full border border-cream-100/25 px-6 py-3 text-sm transition hover:border-saffron-300 hover:text-saffron-300"
              >
                Email sign-up
              </Link>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}

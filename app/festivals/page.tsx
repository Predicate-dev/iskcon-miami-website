import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { festivals } from "@/lib/content";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Festivals",
  description: "Janmastami, Radhastami, Govardhana-puja and the other festivals celebrated at ISKCON Miami."
};

export default function FestivalsPage() {
  return (
    <>
      <PageShell
        eyebrow="Devotional events"
        title="Festivals"
        body="The great days of the year, when the temple fills with kirtan, decoration and prasadam. All are open to visitors."
        image={images.rathaYatra}
      />

      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {festivals.map((festival, i) => (
            <Reveal key={festival.name} delay={i * 0.06}>
              <article className="card card-hover flex h-full flex-col">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-saffron-50 text-saffron-600">
                  <CalendarDays className="h-5 w-5" />
                </span>
                <time dateTime={festival.iso} className="eyebrow mt-6 block">
                  {festival.date}
                </time>
                <h2 className="mt-3 text-2xl leading-snug text-plum-800">{festival.name}</h2>
                {festival.note ? (
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-plum-600">{festival.note}</p>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-14 flex flex-col gap-6 rounded-4xl border border-plum/[0.07] bg-white/70 p-9 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl text-plum-800">Fasting days and observances</h2>
              <p className="mt-2 max-w-xl text-plum-600">
                Ekadasi, appearance and disappearance days follow the Vaisnava calendar, which shifts each year with the
                lunar month.
              </p>
            </div>
            <Link href="/calendar" className="btn-primary shrink-0">
              View the calendar
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </Section>
    </>
  );
}

import type { Metadata } from "next";
import { Moon } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { observances } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Vaisnava Calendar",
  description: "Ekadasi fasting days, appearance days and observances on the Vaisnava calendar for ISKCON Miami."
};

export default function CalendarPage() {
  return (
    <>
      <PageShell
        eyebrow="Devotional events"
        title="Vaisnava calendar"
        body="Observances follow the lunar calendar, so the dates move each year. Fasting days are noted where they apply."
      />

      <Section>
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-plum/[0.07] bg-white/70 shadow-soft">
            <ul className="divide-y divide-plum/[0.07]">
              {observances.map((observance) => (
                <li
                  key={`${observance.iso}-${observance.name}`}
                  className="flex flex-col gap-2 p-6 transition hover:bg-saffron-50/50 sm:flex-row sm:items-center sm:gap-8"
                >
                  <time dateTime={observance.iso} className="w-52 shrink-0 font-mono text-sm text-saffron-600">
                    {observance.date}
                  </time>
                  <span className="flex-1 text-lg text-plum-800">{observance.name}</span>
                  {observance.fast ? (
                    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-plum-800 px-4 py-1.5 text-xs text-cream-100">
                      <Moon className="h-3 w-3" />
                      {observance.fast}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-8 text-sm leading-relaxed text-plum-600">
            This list covers the coming months. For dates further ahead, or to confirm how an observance will be kept at
            the temple, contact the office at{" "}
            <a href={`mailto:${site.email}`} className="font-medium text-saffron-600 hover:underline">
              {site.email}
            </a>
            .
          </p>
        </Reveal>
      </Section>
    </>
  );
}

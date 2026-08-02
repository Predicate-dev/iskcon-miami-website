import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { images } from "@/lib/images";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { weekdaySchedule, sundayEvening } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Temple Timings",
  description: "The daily schedule of aratis, classes and worship at ISKCON Miami, Monday through Sunday."
};

export default function SchedulePage() {
  return (
    <>
      <PageShell
        eyebrow="Devotional events"
        title="Temple timings"
        body="The same order of programs runs Monday through Saturday. Sunday evening opens into the feast."
        image={images.seated}
      />

      <Section>
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="card h-full">
              <h2 className="text-3xl text-plum-800">Monday to Saturday</h2>
              <div className="rule my-7" />
              <ol className="divide-y divide-plum/[0.07]">
                {weekdaySchedule.map((program) => (
                  <li key={program.name} className="flex items-baseline gap-5 py-4 first:pt-0 last:pb-0">
                    <span className="w-24 shrink-0 font-mono text-sm text-saffron-600">{program.start}</span>
                    <span className="flex-1 text-plum-800">{program.name}</span>
                    {program.end ? <span className="text-sm text-plum-400">{program.end}</span> : null}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div id="sunday" className="card h-full scroll-mt-28 border-saffron-200 bg-gradient-to-br from-white/90 to-saffron-50/70">
              <h2 className="text-3xl text-plum-800">Sunday</h2>
              <p className="mt-3 text-sm text-plum-500">
                The morning follows the same order as every other day. The evening is longer, with the feast.
              </p>
              <div className="rule my-7" />
              <ol className="divide-y divide-plum/[0.07]">
                {sundayEvening.map((program) => (
                  <li key={program.name} className="flex items-baseline gap-5 py-4 first:pt-0">
                    <span className="w-24 shrink-0 font-mono text-sm text-saffron-600">{program.start}</span>
                    <span className="flex-1 text-plum-800">{program.name}</span>
                    {program.end ? <span className="text-sm text-plum-400">{program.end}</span> : null}
                  </li>
                ))}
              </ol>
              <div className="mt-8 rounded-2xl bg-plum-800 p-6 text-cream-100">
                <p className="font-serif text-xl">The Sunday Feast</p>
                <p className="mt-2 text-sm leading-relaxed text-cream-100/75">
                  A full vegetarian meal offered to the Deities and then served to everyone present. There is no charge
                  and no need to let us know you are coming.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-10 flex items-start gap-4 rounded-3xl border border-plum/[0.07] bg-white/60 p-6">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-saffron-600" />
            <p className="text-sm leading-relaxed text-plum-600">
              Timings shift on festival days and Ekadasi. If you are travelling a distance, please call the temple at{" "}
              <a href={`tel:${site.phoneHref}`} className="font-medium text-saffron-600 hover:underline">
                {site.phone}
              </a>{" "}
              to confirm before you set out.
            </p>
          </div>
        </Reveal>
      </Section>
    </>
  );
}

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, MapPin, Utensils, BookOpen, HeartHandshake } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { site } from "@/lib/site";
import { images } from "@/lib/images";
import { deities, festivals, weekdaySchedule } from "@/lib/content";

const highlights = [
  {
    icon: Clock,
    title: "Daily worship from 4:30 AM",
    body: "Eleven programs a day, from Mangala-arati before dawn to the evening Gita class.",
    href: "/schedule",
    cta: "See the timings"
  },
  {
    icon: Utensils,
    title: "Sunday Feast",
    body: "Class, kirtan and a full vegetarian prasadam feast served every Sunday evening.",
    href: "/schedule#sunday",
    cta: "Sunday programme"
  },
  {
    icon: BookOpen,
    title: "Classes every day",
    body: "Srimad-Bhagavatam each morning, Bhagavad-gita each evening, in English and Spanish.",
    href: "/classes",
    cta: "Browse classes"
  }
];

export default function HomePage() {
  const nextFestival = festivals[0];

  return (
    <>
      {/* Hero */}
      <section className="relative -mt-[var(--header-h)] flex min-h-[92vh] items-end overflow-hidden">
        <Image
          src={images.kirtan.src}
          alt={images.kirtan.alt}
          width={images.kirtan.width}
          height={images.kirtan.height}
          priority
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-plum-900 via-plum-900/70 to-plum-900/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-plum-900/70 to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-32 md:pb-24">
          <Reveal className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-cream-100/25 bg-white/10 px-4 py-1.5 text-xs uppercase tracking-eyebrow text-cream-100 backdrop-blur">
              Hare Krishna Temple · Coconut Grove
            </span>
            <h1 className="mt-7 text-5xl leading-[1.03] text-cream-100 md:text-7xl lg:text-8xl">
              A place to stop,
              <br />
              <span className="bg-gradient-to-r from-saffron-300 via-gold to-lotus bg-clip-text text-transparent">
                chant, and be still.
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-cream-100/85 md:text-xl">
              Since 1970 our doors have opened before sunrise for kirtan, class and prasadam. Everyone is welcome —
              whether you have practiced for decades or are simply curious.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/visit"
                className="btn rounded-full bg-cream-100 px-6 py-3 text-plum-800 hover:bg-saffron-400 hover:text-white"
              >
                Plan your visit
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/schedule"
                className="btn rounded-full border border-cream-100/35 px-6 py-3 text-cream-100 hover:bg-white/10"
              >
                Today&apos;s schedule
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Quick facts strip */}
      <section className="mx-auto -mt-12 max-w-7xl px-5">
        <Reveal>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-plum/[0.07] bg-plum/[0.07] shadow-lift sm:grid-cols-3">
            <div className="bg-cream-50 p-7">
              <p className="eyebrow">Opens</p>
              <p className="mt-2 font-serif text-3xl text-plum-800">4:30 AM</p>
              <p className="mt-1 text-sm text-plum-500">Mangala-arati, daily</p>
            </div>
            <div className="bg-cream-50 p-7">
              <p className="eyebrow">Next festival</p>
              <p className="mt-2 font-serif text-xl leading-snug text-plum-800">{nextFestival.name}</p>
              <p className="mt-1 text-sm text-plum-500">{nextFestival.date}</p>
            </div>
            <div className="bg-cream-50 p-7">
              <p className="eyebrow">Find us</p>
              <p className="mt-2 font-serif text-xl text-plum-800">3220 Virginia Street</p>
              <p className="mt-1 text-sm text-plum-500">Coconut Grove, FL 33133</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Highlights */}
      <Section eyebrow="What happens here" title="The rhythm of the temple">
        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <Link href={item.href} className="card card-hover group flex h-full flex-col">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-saffron-50 text-saffron-600 transition group-hover:bg-saffron-500 group-hover:text-white">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-2xl text-plum-800">{item.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-plum-600">{item.body}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-saffron-600">
                  {item.cta}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Deities */}
      <section className="relative overflow-hidden bg-plum-800 text-cream-100">
        <div className="relative mx-auto max-w-7xl px-5 py-24 md:py-32">
          <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <Reveal>
              <div className="relative">
                <Image
                  src={images.altarDeities.src}
                  alt={images.altarDeities.alt}
                  width={images.altarDeities.width}
                  height={images.altarDeities.height}
                  className="rounded-4xl shadow-lift"
                />
                <div className="absolute -bottom-6 -right-4 hidden w-44 overflow-hidden rounded-3xl border-4 border-plum-800 shadow-lift sm:block">
                  <Image
                    src={images.altarWorship.src}
                    alt={images.altarWorship.alt}
                    width={images.altarWorship.width}
                    height={images.altarWorship.height}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="eyebrow text-saffron-300">The altar</p>
              <h2 className="mt-4 text-4xl md:text-5xl">Who is worshipped here</h2>
              <p className="mt-5 text-lg leading-relaxed text-cream-100/70">
                Four sets of Deities receive daily worship, each with its own history in this community.
              </p>
              <ul className="mt-10 space-y-6">
                {deities.map((deity) => (
                  <li key={deity.name} className="border-l-2 border-saffron-400/40 pl-5">
                    <h3 className="font-serif text-xl text-cream-100">{deity.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-cream-100/65">{deity.description}</p>
                  </li>
                ))}
              </ul>
              <Link
                href="/deities"
                className="mt-10 inline-flex items-center gap-2 rounded-full border border-cream-100/25 px-6 py-3 text-sm transition hover:border-saffron-300 hover:text-saffron-300"
              >
                Read the temple history
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Morning schedule preview */}
      <Section
        eyebrow="A typical morning"
        title="Before the city wakes"
        lead="The first half of the day carries the heart of temple practice. Arrive at any point — nothing needs to be booked."
      >
        <div className="grid gap-8 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <div className="card h-full">
              <ol className="divide-y divide-plum/[0.07]">
                {weekdaySchedule.slice(0, 6).map((program) => (
                  <li key={program.name} className="flex items-baseline gap-6 py-4 first:pt-0">
                    <span className="w-24 shrink-0 font-mono text-sm text-saffron-600">{program.start}</span>
                    <span className="flex-1 text-plum-800">{program.name}</span>
                    {program.end ? <span className="text-sm text-plum-400">to {program.end}</span> : null}
                  </li>
                ))}
              </ol>
              <Link
                href="/schedule"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-saffron-600 hover:text-saffron-700"
              >
                Full daily schedule
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-3xl shadow-soft">
              <Image
                src={images.harmonium.src}
                alt={images.harmonium.alt}
                width={images.harmonium.width}
                height={images.harmonium.height}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-8 flex flex-col justify-between gap-8 overflow-hidden rounded-4xl bg-gradient-to-br from-saffron-500 to-lotus p-9 text-white shadow-lift md:flex-row md:items-center md:p-12">
            <div className="max-w-xl">
              <HeartHandshake className="h-8 w-8" />
              <h3 className="mt-5 font-serif text-3xl">Support the temple</h3>
              <p className="mt-3 leading-relaxed text-white/85">
                Worship, festivals and the daily feast are sustained entirely by the community. Give once or monthly
                through Zelle, PayPal, check or wire.
              </p>
            </div>
            <Link
              href="/donate"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-white/95 px-6 py-3 text-sm font-medium text-plum-800 transition hover:bg-white"
            >
              Ways to give
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </Section>

      {/* Festivals */}
      <Section eyebrow="Coming up" title="Festivals through the year" className="pt-0">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {festivals.slice(0, 6).map((festival, i) => (
            <Reveal key={festival.name} delay={i * 0.06}>
              <article className="card card-hover h-full">
                <time dateTime={festival.iso} className="eyebrow">
                  {festival.date}
                </time>
                <h3 className="mt-4 text-2xl text-plum-800">{festival.name}</h3>
                {festival.note ? <p className="mt-3 text-sm leading-relaxed text-plum-600">{festival.note}</p> : null}
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15}>
          <Link href="/festivals" className="btn-ghost mt-10">
            All festivals
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </Section>

      {/* Visit CTA */}
      <Section className="pt-0">
        <Reveal>
          <div className="overflow-hidden rounded-4xl border border-plum/[0.07] bg-white/70 shadow-soft">
            <div className="grid md:grid-cols-2">
              <div className="p-10 md:p-14">
                <p className="eyebrow">Come by</p>
                <h2 className="mt-4 text-4xl text-plum-800">Everyone is welcome</h2>
                <p className="mt-5 leading-relaxed text-plum-600">
                  There is no charge and no need to register. Modest dress is appreciated, and shoes come off at the
                  temple room door. Parking is off Day Avenue.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href="/visit" className="btn-primary">
                    Directions & parking
                  </Link>
                  <a href={`tel:${site.phoneHref}`} className="btn-ghost">
                    Call {site.phone}
                  </a>
                </div>
                <p className="mt-8 flex items-center gap-2 text-sm text-plum-500">
                  <MapPin className="h-4 w-4 text-saffron-600" />
                  Corner of Virginia Street and Day Avenue
                </p>
              </div>
              <div className="relative min-h-[320px]">
                <Image
                  src={images.garden.src}
                  alt={images.garden.alt}
                  width={images.garden.width}
                  height={images.garden.height}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}

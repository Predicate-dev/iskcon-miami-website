import type { Metadata } from "next";
import { Car, Compass, Footprints, Shirt, Clock, MapPin } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { images } from "@/lib/images";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit & Directions",
  description: "Directions, parking and visitor guidance for the ISKCON temple at 3220 Virginia Street, Coconut Grove."
};

const guidance = [
  {
    icon: Shirt,
    title: "What to wear",
    body: "Modest, comfortable clothing. Shoulders and knees covered is a good guide. Traditional dress is welcome but not expected."
  },
  {
    icon: Footprints,
    title: "Shoes off",
    body: "Shoes come off before entering the temple room. There are shelves by the entrance."
  },
  {
    icon: Clock,
    title: "When to come",
    body: "Any program is open to visitors. First-time guests often find the Sunday evening feast the easiest place to start."
  },
  {
    icon: Car,
    title: "Parking",
    body: "The parking lot entrance is on Day Avenue, at the corner where it meets Virginia Street."
  }
];

export default function VisitPage() {
  return (
    <>
      <PageShell
        eyebrow="About our temple"
        title="Visiting the temple"
        body="We are on the corner of Virginia Street and Day Avenue in Coconut Grove. There is no admission and no need to book."
        image={images.giftShop}
      />

      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="card h-full">
              <MapPin className="h-7 w-7 text-saffron-600" />
              <h2 className="mt-5 text-3xl text-plum-800">Where we are</h2>
              <p className="mt-4 font-serif text-2xl leading-snug text-plum-800">
                3220 Virginia Street
                <br />
                Coconut Grove, FL 33133
              </p>
              <div className="rule my-7" />
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-plum-500">Phone</dt>
                  <dd>
                    <a href={`tel:${site.phoneHref}`} className="text-lg text-plum-800 hover:text-saffron-600">
                      {site.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-plum-500">Email</dt>
                  <dd>
                    <a href={`mailto:${site.email}`} className="break-all text-plum-800 hover:text-saffron-600">
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-plum-500">Mailing address</dt>
                  <dd className="text-plum-800">{site.mailingAddress}</dd>
                </div>
              </dl>
              <a
                href="https://www.google.com/maps/search/?api=1&query=3220+Virginia+Street+Coconut+Grove+FL+33133"
                target="_blank"
                rel="noreferrer"
                className="btn-primary mt-8 w-full"
              >
                Open in Maps
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card h-full">
              <Compass className="h-7 w-7 text-saffron-600" />
              <h2 className="mt-5 text-3xl text-plum-800">Driving directions</h2>
              <div className="mt-8 space-y-8">
                <div>
                  <h3 className="text-xs uppercase tracking-eyebrow text-saffron-600">Coming from the north</h3>
                  <ol className="mt-4 space-y-3 text-plum-700">
                    <li className="flex gap-3">
                      <Step n={1} />
                      Take I-95 south, which becomes US 1.
                    </li>
                    <li className="flex gap-3">
                      <Step n={2} />
                      Turn left onto SW 32nd Avenue.
                    </li>
                    <li className="flex gap-3">
                      <Step n={3} />
                      Turn left again onto Day Avenue.
                    </li>
                  </ol>
                </div>
                <div className="rule" />
                <div>
                  <h3 className="text-xs uppercase tracking-eyebrow text-saffron-600">Coming from the south</h3>
                  <ol className="mt-4 space-y-3 text-plum-700">
                    <li className="flex gap-3">
                      <Step n={1} />
                      Take US 1 north.
                    </li>
                    <li className="flex gap-3">
                      <Step n={2} />
                      Turn right onto SW 32nd Avenue.
                    </li>
                    <li className="flex gap-3">
                      <Step n={3} />
                      Turn left onto Day Avenue.
                    </li>
                  </ol>
                </div>
              </div>
              <p className="mt-8 rounded-2xl bg-cream-200/70 p-5 text-sm leading-relaxed text-plum-600">
                The parking lot entrance is on Day Avenue. The temple sits on the corner of Virginia Street and Day
                Avenue.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section eyebrow="First time here" title="A few things that help" className="pt-0">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {guidance.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.07}>
              <div className="card card-hover h-full">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-saffron-50 text-saffron-600">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-xl text-plum-800">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-plum-600">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}

function Step({ n }: { n: number }) {
  return (
    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-plum-800 text-xs text-cream-100">
      {n}
    </span>
  );
}

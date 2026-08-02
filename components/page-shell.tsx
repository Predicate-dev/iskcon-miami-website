import { Reveal } from "@/components/reveal";

export function PageShell({
  eyebrow = "ISKCON Miami",
  title,
  body
}: {
  eyebrow?: string;
  title: string;
  body?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-plum/[0.06] bg-hero-mesh">
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-20 md:pb-24 md:pt-28">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 text-5xl text-plum-800 md:text-7xl">{title}</h1>
          {body ? <p className="mt-6 max-w-2xl text-lg leading-relaxed text-plum-600">{body}</p> : null}
        </Reveal>
      </div>
    </section>
  );
}

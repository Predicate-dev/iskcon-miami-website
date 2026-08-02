import Image from "next/image";
import { Reveal } from "@/components/reveal";
import type { TempleImage } from "@/lib/images";

export function PageShell({
  eyebrow = "ISKCON Miami",
  title,
  body,
  image
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  image?: TempleImage;
}) {
  if (image) {
    return (
      <section className="relative -mt-[var(--header-h)] flex min-h-[62vh] items-end overflow-hidden">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          priority
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-plum-900 via-plum-900/65 to-plum-900/30" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-32">
          <Reveal className="max-w-3xl">
            <p className="eyebrow text-saffron-300">{eyebrow}</p>
            <h1 className="mt-4 text-5xl text-cream-100 md:text-7xl">{title}</h1>
            {body ? <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream-100/80">{body}</p> : null}
          </Reveal>
        </div>
      </section>
    );
  }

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

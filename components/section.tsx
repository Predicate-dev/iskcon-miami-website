import clsx from "clsx";
import { Reveal } from "@/components/reveal";

export function Section({
  eyebrow,
  title,
  lead,
  children,
  className,
  id
}: {
  eyebrow?: string;
  title?: string;
  lead?: string;
  children?: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={clsx("mx-auto max-w-7xl px-5 py-20 md:py-28", className)}>
      {(eyebrow || title || lead) && (
        <Reveal className="max-w-3xl">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          {title ? <h2 className="mt-4 text-4xl text-plum-800 md:text-5xl">{title}</h2> : null}
          {lead ? <p className="mt-5 text-lg leading-relaxed text-plum-600">{lead}</p> : null}
        </Reveal>
      )}
      {children ? <div className={clsx(title || lead ? "mt-14" : "")}>{children}</div> : null}
    </section>
  );
}

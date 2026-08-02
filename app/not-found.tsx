import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-5 py-24 text-center">
      <p className="eyebrow">Page not found</p>
      <h1 className="mt-5 text-5xl text-plum-800 md:text-6xl">This path leads nowhere</h1>
      <p className="mt-6 max-w-lg text-lg leading-relaxed text-plum-600">
        The page you were looking for may have moved. The temple schedule, festivals and directions are all a click
        away.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link href="/" className="btn-primary">
          <ArrowLeft className="h-4 w-4" />
          Back home
        </Link>
        <Link href="/schedule" className="btn-ghost">
          Temple timings
        </Link>
      </div>
    </section>
  );
}

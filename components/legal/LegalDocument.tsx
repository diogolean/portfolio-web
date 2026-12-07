import Link from "next/link";

type Section = {
  heading: string;
  paragraphs: string[];
};

type LegalDocumentProps = {
  kicker: string;
  title: string;
  lede: string;
  sections: Section[];
};

export default function LegalDocument({ kicker, title, lede, sections }: LegalDocumentProps) {
  return (
    <main className="mx-auto min-h-screen w-full max-w-2xl px-6 pb-24 pt-32">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-500/80">{kicker}</p>
      <h1 className="mt-3 text-3xl font-light tracking-tight text-neutral-100">{title}</h1>
      <p className="mt-4 text-sm leading-6 text-neutral-400">{lede}</p>
      <div className="mt-10 space-y-8">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-400/90">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-sm leading-6 text-neutral-300">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
      <nav aria-label="Legal" className="mt-12 flex flex-wrap gap-x-5 gap-y-2">
        <Link
          href="/"
          className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 transition-colors hover:text-emerald-400"
        >
          Home
        </Link>
        <Link
          href="/privacy"
          className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 transition-colors hover:text-emerald-400"
        >
          Privacy
        </Link>
        <Link
          href="/terms"
          className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 transition-colors hover:text-emerald-400"
        >
          Terms
        </Link>
        <a
          href="mailto:diogolean@gmail.com"
          className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 transition-colors hover:text-emerald-400"
        >
          diogolean@gmail.com
        </a>
      </nav>
    </main>
  );
}

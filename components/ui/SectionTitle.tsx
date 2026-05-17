type SectionTitleProps = {
  title: string;
  caption: string;
  description?: string;
};

export default function SectionTitle({ title, caption, description }: SectionTitleProps) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <div className="mb-6 inline-flex items-center justify-center gap-3">
        <span className="h-px w-16 bg-gold-500" aria-hidden="true" />
        <span className="text-xs uppercase tracking-[0.35em] text-cream-200">{caption}</span>
        <span className="h-px w-16 bg-gold-500" aria-hidden="true" />
      </div>
      <h2 className="font-display text-4xl font-semibold uppercase tracking-[0.18em] text-cream-100 sm:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base text-cream-200/80 sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}

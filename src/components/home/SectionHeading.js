export default function SectionHeading({ id, eyebrow, title, children }) {
  return (
    <div className="mb-8 max-w-2xl sm:mb-10">
      <p className="text-sm font-semibold tracking-widest text-brand uppercase">{eyebrow}</p>
      <h2 id={id} className="mt-2 text-3xl font-bold tracking-tight text-balance text-brand-deep sm:text-4xl">
        {title}
      </h2>
      {children && <p className="mt-3 text-pretty text-muted">{children}</p>}
    </div>
  );
}

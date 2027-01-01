export default function PageHeading({ title, children }) {
  return (
    <div className="page-container pt-8 pb-6 sm:pt-12 sm:pb-8">
      <h1 className="text-3xl font-bold tracking-tight text-balance text-ink sm:text-4xl">{title}</h1>
      {children && <p className="mt-3 max-w-2xl text-pretty text-muted">{children}</p>}
    </div>
  );
}

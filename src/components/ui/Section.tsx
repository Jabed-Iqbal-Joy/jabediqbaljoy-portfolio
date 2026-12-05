export function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className="page-container pt-12">
      <header className="pb-7 text-center sm:pb-9">
        <h2
          id={headingId}
          className="text-[30px] font-bold leading-[1.2] tracking-[-0.02em] text-heading sm:text-[34px]"
        >
          {title}
        </h2>
        <p className="mt-2 text-base text-muted">{subtitle}</p>
      </header>
      {children}
    </section>
  );
}

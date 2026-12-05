export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md bg-chip px-2.5 py-[3px] text-xs font-medium text-ink2">{children}</span>
  );
}

export function DatePill({ children }: { children: React.ReactNode }) {
  return (
    <span className="whitespace-nowrap rounded-full bg-chip px-3 py-1 text-[13px] font-medium text-body">
      {children}
    </span>
  );
}

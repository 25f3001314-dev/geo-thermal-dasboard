type GlassCardProps = {
  title?: string;
  className?: string;
  children: React.ReactNode;
};

export default function GlassCard({ title, className = "", children }: GlassCardProps) {
  return (
    <article className={`glass-card rounded-2xl p-4 md:p-5 ${className}`}>
      {title ? <h3 className="mb-3 font-[var(--font-display)] text-sm uppercase tracking-[0.18em] text-cyanGlow">{title}</h3> : null}
      {children}
    </article>
  );
}

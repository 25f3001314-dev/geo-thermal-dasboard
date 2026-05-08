export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="glass-card rounded-2xl px-10 py-8 text-center">
        <div className="mx-auto mb-4 h-14 w-14 animate-spin rounded-full border-b-2 border-cyanGlow border-l-2 border-transparent" />
        <p className="font-semibold tracking-[0.2em] text-cyanGlow">SYNCHRONIZING GEOSPHERE DATA STREAM...</p>
      </div>
    </main>
  );
}

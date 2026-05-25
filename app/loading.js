import PublicPageShell from "@/components/layout/PublicPageShell";

export default function Loading() {
  return (
    <PublicPageShell>
      <div className="route-loading" aria-live="polite" aria-busy="true">
        <p>Loading Robo Online…</p>
      </div>
    </PublicPageShell>
  );
}

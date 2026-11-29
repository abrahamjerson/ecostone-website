import type { Status } from "@/data/projects";

// Small white pill: a softly pulsing brand-blue dot for ongoing work, a green dot for completed work.
export default function StatusBadge({ status, className = "" }: { status: Status; className?: string }) {
  const ongoing = status === "ongoing";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider shadow-sm backdrop-blur ${
        ongoing ? "text-brand" : "text-ink"
      } ${className}`}
    >
      <span className="relative flex size-2">
        {ongoing && <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand/60 motion-reduce:animate-none" />}
        <span className={`relative inline-flex size-2 rounded-full ${ongoing ? "bg-brand" : "bg-success"}`} />
      </span>
      {ongoing ? "Ongoing" : "Completed"}
    </span>
  );
}

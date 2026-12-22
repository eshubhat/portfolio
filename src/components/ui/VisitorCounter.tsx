
import { useVisitorCount } from "../../hooks/useVisitorCounter";

export default function VisitorCounter() {
  const { total, status } = useVisitorCount();
    
  return (
    <div
      className="flex items-center gap-2 text-xs text-muted"
      aria-live="polite"
      aria-atomic="true"
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-accent"
      />

      {status === "loading" && <span>Loading visitor count...</span>}

      {status === "success" && total !== null && (
        <span>
          {new Intl.NumberFormat("en-IN").format(total)} unique visitors
        </span>
      )}

      {status === "error" && (
        <span>Visitor count unavailable</span>
      )}
    </div>
  );
}

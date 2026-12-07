import { useState } from "react";
import { Info, X } from "@phosphor-icons/react";

import { DEMO_MODE } from "@/lib/api/client";

const DISMISS_KEY = "safesale.demoBannerDismissed";

/**
 * Demo only: a slim strip on every page so visitors know nothing here is
 * real. Dismissal lasts for the browser session.
 */
export function DemoBanner() {
  const [dismissed, setDismissed] = useState(
    () => typeof sessionStorage !== "undefined" && sessionStorage.getItem(DISMISS_KEY) === "1",
  );
  if (!DEMO_MODE || dismissed) return null;

  return (
    <div
      role="note"
      className="flex items-center justify-center gap-2 bg-forest px-4 py-2 text-center text-sm text-canvas"
    >
      <Info size={16} weight="fill" className="shrink-0 text-mint" />
      <span>
        <span className="font-semibold">Live demo.</span>{" "}
        <span className="text-canvas/80">Sample data only. No real money moves, and everything you enter stays in your browser.</span>
      </span>
      <button
        type="button"
        aria-label="Dismiss demo notice"
        onClick={() => {
          sessionStorage.setItem(DISMISS_KEY, "1");
          setDismissed(true);
        }}
        className="ml-1 grid h-6 w-6 shrink-0 place-items-center rounded-full text-canvas/70 transition-colors hover:bg-canvas/10 hover:text-canvas"
      >
        <X size={14} weight="bold" />
      </button>
    </div>
  );
}

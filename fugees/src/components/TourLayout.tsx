import type { ReactNode } from "react";
import ReplicaHeader from "./ReplicaHeader";
import { ARTIST, TOUR_YEAR } from "../data/tour";

const STEPS = ["Seats", "Payment", "Tickets"] as const;

/** Page chrome: header, optional step tracker (2C to 2E), footer. All non-tour links are placeholders. */
export default function TourLayout({ step, children }: { step?: 1 | 2 | 3; children: ReactNode }) {
  return (
    <div className="page">
      <ReplicaHeader />

      {step && (
        <ol className="steps" aria-label="Purchase progress">
          {STEPS.map((label, i) => (
            <li key={label} className={i + 1 === step ? "on" : i + 1 < step ? "done" : ""}>
              <span>{i + 1 < step ? "✓" : i + 1}</span>
              {label}
            </li>
          ))}
        </ol>
      )}

      {children}

      <footer className="foot">
        © {TOUR_YEAR} {ARTIST}. All rights reserved.
      </footer>
    </div>
  );
}

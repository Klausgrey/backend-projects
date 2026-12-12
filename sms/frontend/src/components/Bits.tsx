import type { ReactNode } from "react";
import type { EnrollmentStatus, PaymentStatus } from "../types";

export function PageHead({ title, intro, action, factual }: { title: ReactNode; intro?: ReactNode; action?: ReactNode; factual?: boolean }) {
  return (
    <div className="page-head">
      <div>
        <h1>{title}</h1>
        {intro && <p className={factual ? "lede-fact" : undefined}>{intro}</p>}
      </div>
      {action}
    </div>
  );
}

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="empty">
      <strong>{title}</strong>
      {children}
    </div>
  );
}

export function Loading() {
  return <div className="loading" role="status">Loading…</div>;
}

export function ErrorLine({ message, retry }: { message: string; retry?: () => void }) {
  return (
    <div className="form-error" role="alert" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
      {message}
      {retry && <button className="btn btn-secondary btn-sm" onClick={retry}>Try again</button>}
    </div>
  );
}

export function EnrolTag({ status }: { status: EnrollmentStatus }) {
  if (status === "DROPPED") return <span className="tag tag-bad">Dropped</span>;
  return <span className="state">{status === "COMPLETED" ? "Completed" : "Enrolled"}</span>;
}

export function FeeTag({ status }: { status: PaymentStatus | "UNPAID" }) {
  if (status === "PAID") return <span className="state">Paid</span>;
  if (status === "PENDING") return <span className="tag tag-wait">Part paid</span>;
  return <span className="tag tag-bad">{status === "DENIED" ? "Declined" : "Unpaid"}</span>;
}

/** Shown only when an account cannot sign in; active is the normal state. */
export function InactiveNote({ active }: { active: boolean }) {
  return active ? null : <> <span className="tag tag-wait">Deactivated</span></>;
}

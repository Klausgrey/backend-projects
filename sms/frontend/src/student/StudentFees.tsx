import type React from "react";
import { date, money } from "../api";
import type { Invoice } from "../types";
import { useData } from "../useData";
import { BookArt } from "./Art";
import { CountUp } from "./useCountUp";

const paidOf = (i: Invoice) => (i.payment[0]?.status === "DENIED" ? 0 : i.payment[0]?.amount_paid ?? 0);

export default function StudentFees() {
  const inv = useData<Invoice[]>("/me/invoices");
  if (inv.error) return <div className="stu-empty"><b>Couldn’t load your fees</b>{inv.error}</div>;
  if (!inv.data) return <div className="stu-grid" style={{ gridTemplateColumns: "1fr" }}><div className="skeleton" /><div className="skeleton" /></div>;

  const rows = [...inv.data].sort((a, b) => +new Date(b.semester.resumption_date) - +new Date(a.semester.resumption_date));
  const billed = rows.reduce((n, i) => n + i.amount, 0);
  const paid = rows.reduce((n, i) => n + paidOf(i), 0);
  const owed = billed - paid;
  const pct = billed ? Math.round((paid / billed) * 100) : 100;

  return (
    <div style={{ maxWidth: 1080, margin: "0 auto", display: "grid", gap: 20 }}>
      <div className="fee-hero">
        <section className="card owe rise" style={{ "--i": 0 } as React.CSSProperties}>
          <small>{owed ? "Left to pay" : "All paid up"}</small>
          <div className="amt"><CountUp to={owed} format={money} /></div>
          <div className="bar-o" role="img" aria-label={`${pct}% paid`}><span style={{ width: `${pct}%` }} /></div>
          <p style={{ color: "var(--frame-muted)", margin: "12px 0 0" }}>{money(paid)} paid of {money(billed)} billed, {pct}%</p>
        </section>
        <section className="card promo rise" style={{ "--i": 1, borderRadius: 28, paddingLeft: 140, minHeight: 0 } as React.CSSProperties}>
          <BookArt />
          <b style={{ fontSize: "1.2rem" }}>Paying at the bursary?</b>
          <small style={{ lineHeight: 1.4 }}>Payments show here once the school office records them. Bring your receipt if a payment is missing.</small>
        </section>
      </div>

      <h2 className="sub-h" style={{ fontSize: "1.5rem", fontWeight: 700 }}>Invoices</h2>
      {rows.length === 0 ? <div className="card stu-empty"><b>No invoices yet</b>You haven’t been billed for any semester.</div> : (
        <div className="rows">
          {rows.map((i, n) => {
            const p = paidOf(i);
            const st = i.payment[0]?.status;
            const [cls, label] = p >= i.amount ? ["ok", "Paid"] : st === "DENIED" ? ["no", "Declined"] : p > 0 ? ["part", "Part paid"] : ["no", "Unpaid"];
            return (
              <div className="inv rise lift" key={i.id} style={{ "--i": n + 2 } as React.CSSProperties}>
                <div>
                  <b style={{ fontWeight: 600 }}>{i.semester.session?.name}</b>
                  <small style={{ display: "block", color: "var(--ink-muted)" }}>from {date(i.semester.resumption_date)}</small>
                </div>
                <span className="hide-sm" style={{ color: "var(--ink-muted)" }}>{money(p)} paid</span>
                <span className="amt-s">{money(i.amount - p)} <small style={{ color: "var(--ink-muted)", fontWeight: 400 }}>left</small></span>
                <span className={`state-pill ${cls}`}>{label}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

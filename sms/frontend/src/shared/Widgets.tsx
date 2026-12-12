import type React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { DAYS, DAYS_SHORT, fmt12, nowMin, relDays, todayIndex, toMin, weekDates, ago } from "../lib/time";
import type { Assignment, ClassSlot, Notice } from "../types";
import { initials, tintOf } from "./tint";

export const css = (o: Record<string, string | number>) => o as React.CSSProperties;

export function WeekStrip({ slots, day, onDay }: { slots: ClassSlot[]; day: number; onDay: (d: number) => void }) {
  const dates = weekDates();
  const t = todayIndex();
  return (
    <div className="days" role="group" aria-label="Choose a day">
      {dates.map((d, i) => {
        const n = slots.filter((s) => s.day === i + 1).length;
        return (
          <button key={i} className={`day${i + 1 === t ? " is-today" : ""}`} aria-pressed={day === i + 1} onClick={() => onDay(i + 1)}
            aria-label={`${DAYS[i + 1]} ${d.getDate()}: ${n} class${n === 1 ? "" : "es"}`}>
            <small>{DAYS_SHORT[i + 1]}</small>
            <b>{d.getDate()}</b>
            <span className="pips" aria-hidden="true">
              {Array.from({ length: Math.min(n, 4) }).map((_, k) => <i key={k} />)}
              {n === 0 && <em>free</em>}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function DayClasses({ slots, day, showTeacher = true }: { slots: ClassSlot[]; day: number; showTeacher?: boolean }) {
  const list = slots.filter((s) => s.day === day).sort((a, b) => toMin(a.start) - toMin(b.start));
  const isToday = day === todayIndex();
  const m = nowMin();
  if (!list.length) return <div className="stu-empty"><b>No classes on {DAYS[day] || "this day"}</b>Enjoy the free time, or catch up on coursework.</div>;
  return (
    <div className="rows">
      {list.map((s, i) => {
        const state = !isToday ? "" : toMin(s.end) <= m ? "done" : toMin(s.start) <= m ? "live" : "";
        const name = s.course?.name ?? "Class";
        const teacher = s.course?.course_teacher?.map((ct) => `${ct.teacher.user.firstName} ${ct.teacher.user.lastName}`).join(", ");
        return (
          <div className={`rowc slot ${state}`} key={s.id} style={css({ "--i": i })}>
            <span className="time"><b>{fmt12(s.start)}</b><small>{fmt12(s.end)}</small></span>
            <span className="dot" style={tintOf(s.course_id)}>{initials(name)}</span>
            <div className="t">
              <b>{name}</b>
              <small>{[s.course?.code, s.room, showTeacher ? teacher : null].filter(Boolean).join(", ")}</small>
            </div>
            {state === "live" && <span className="live-chip"><i />Now</span>}
            {state === "done" && <span className="meta muted-meta"><Icon name="check" size={16} />Done</span>}
          </div>
        );
      })}
    </div>
  );
}

export function DueList({ items, empty = "Nothing due in the next two weeks.", onDelete }: { items: Assignment[]; empty?: string; onDelete?: (a: Assignment) => void }) {
  const upcoming = items.filter((a) => +new Date(a.due_at) > Date.now() - 86400000 * 2).slice(0, 6);
  if (!upcoming.length) return <div className="stu-empty"><b>All caught up</b>{empty}</div>;
  return (
    <div className="rows">
      {upcoming.map((a, i) => {
        const days = (+new Date(a.due_at) - Date.now()) / 86400000;
        const cls = days < 0 ? "over" : days < 2 ? "soon" : "";
        return (
          <div className="rowc due" key={a.id} style={css({ "--i": i })}>
            <span className="dot" style={tintOf(a.course_id)}><Icon name="enrol" size={18} /></span>
            <div className="t"><b>{a.title}</b><small>{a.course.code ?? a.course.name}</small></div>
            <span className={`when ${cls}`}>{days < 0 ? "Overdue" : relDays(a.due_at)}</span>
            {onDelete && (
              <button className="icon-btn" aria-label={`Remove ${a.title}`} onClick={() => onDelete(a)}><Icon name="trash" size={16} /></button>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function NoticeList({ notices, limit = 3 }: { notices: Notice[]; limit?: number }) {
  const [open, setOpen] = useState<string | null>(notices[0]?.id ?? null);
  if (!notices.length) return <div className="stu-empty"><b>No notices</b>New announcements from the school appear here.</div>;
  return (
    <div className="notices">
      {notices.slice(0, limit).map((n) => (
        <article key={n.id} className={`notice${open === n.id ? " open" : ""}`}>
          <button className="notice-h" aria-expanded={open === n.id} onClick={() => setOpen(open === n.id ? null : n.id)}>
            <span className="notice-ico">{n.pinned ? <Icon name="pin" size={16} /> : <Icon name="bell" size={16} />}</span>
            <span className="notice-t"><b>{n.title}</b><small>{ago(n.createdAt)}</small></span>
          </button>
          <div className="notice-b"><p>{n.body}</p></div>
        </article>
      ))}
    </div>
  );
}

/** Week grid: Monday–Friday columns, blocks placed by time. Collapses to day tabs on phones. */
export function TimetableGrid({ slots }: { slots: ClassSlot[] }) {
  const [day, setDay] = useState(todayIndex() || 1);
  const startH = Math.min(8, ...slots.map((s) => Math.floor(toMin(s.start) / 60)));
  const endH = Math.max(17, ...slots.map((s) => Math.ceil(toMin(s.end) / 60)));
  const hours = Array.from({ length: endH - startH }, (_, i) => startH + i);
  const t = todayIndex();
  const m = nowMin();
  const H = 64;
  return (
    <>
      <div className="tt-tabs" role="tablist" aria-label="Day">
        {[1, 2, 3, 4, 5].map((d) => (
          <button key={d} role="tab" aria-selected={day === d} onClick={() => setDay(d)}>{DAYS_SHORT[d]}</button>
        ))}
      </div>
      <div className="tt" style={css({ "--rows": hours.length, "--h": `${H}px` })}>
        <div className="tt-hours" aria-hidden="true">
          {hours.map((h) => <span key={h}>{((h + 11) % 12) + 1}{h < 12 ? "am" : "pm"}</span>)}
        </div>
        {[1, 2, 3, 4, 5].map((d) => (
          <div key={d} className={`tt-col${d === t ? " today" : ""}${d === day ? " sel" : ""}`}>
            <div className="tt-head">{DAYS_SHORT[d]}{d === t && <i>Today</i>}</div>
            <div className="tt-body">
              {d === t && m / 60 > startH && m / 60 < endH && (
                <span className="tt-now" style={{ top: ((m - startH * 60) / 60) * H }} aria-hidden="true" />
              )}
              {slots.filter((s) => s.day === d).map((s, i) => {
                const top = ((toMin(s.start) - startH * 60) / 60) * H;
                const h = ((toMin(s.end) - toMin(s.start)) / 60) * H;
                return (
                  <div key={s.id} className="tt-block" style={css({ top, height: h - 4, ...tintOf(s.course_id), "--i": i + d })}>
                    <b>{s.course?.code ?? s.course?.name}</b>
                    <span>{s.course?.name}</span>
                    <small>{fmt12(s.start)}–{fmt12(s.end)}, {s.room}</small>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export function SectionHead({ title, to, link }: { title: string; to?: string; link?: string }) {
  return (
    <div className="card-head">
      <h2>{title}</h2>
      {to && <Link className="see-all" to={to}>{link ?? "See all"}<Icon name="chevron" size={14} /></Link>}
    </div>
  );
}

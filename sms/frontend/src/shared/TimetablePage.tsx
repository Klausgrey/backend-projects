import { useAuth } from "../auth";
import { Loading } from "../components/Bits";
import type { ClassSlot } from "../types";
import { useData } from "../useData";
import { TimetableGrid } from "./Widgets";

export default function TimetablePage() {
  const { user } = useAuth();
  const slots = useData<ClassSlot[]>("/me/timetable");
  const hours = (slots.data ?? []).reduce((n, s) => n + (Number(s.end.slice(0, 2)) * 60 + Number(s.end.slice(3)) - Number(s.start.slice(0, 2)) * 60 - Number(s.start.slice(3))) / 60, 0);
  return (
    <div className="wide-page">
      <div className="mid-head">
        <div>
          <h2>Timetable</h2>
          {slots.data && <p className="muted-p">{slots.data.length} class{slots.data.length === 1 ? "" : "es"} a week, {Math.round(hours)} hours {user?.role === "TEACHER" ? "of teaching" : "in class"}.</p>}
        </div>
      </div>
      {slots.error && <div className="stu-empty"><b>Couldn’t load the timetable</b>{slots.error}</div>}
      {!slots.data ? (!slots.error && <Loading />) : slots.data.length === 0 ? (
        <div className="card stu-empty"><b>No classes yet</b>{user?.role === "TEACHER" ? "The school office adds classes to the timetable." : "Enrol in courses to see your week here."}</div>
      ) : (
        <div className="card rise"><TimetableGrid slots={slots.data} /></div>
      )}
    </div>
  );
}

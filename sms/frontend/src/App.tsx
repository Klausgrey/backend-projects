import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./auth";
import { Loading } from "./components/Bits";
import Frame, { type NavItem } from "./frame/Frame";
import Landing from "./pages/Landing";
import NotFound from "./pages/NotFound";
import AdminOverview from "./admin/AdminOverview";
import Notices from "./admin/Notices";
import Students from "./pages/Students";
import Teachers from "./pages/Teachers";
import Courses from "./pages/Courses";
import Enrolments from "./pages/Enrolments";
import Fees from "./pages/Fees";
import Setup from "./pages/Setup";
import Admins from "./pages/Admins";
import TeacherDashboard from "./teacher/TeacherDashboard";
import TimetablePage from "./shared/TimetablePage";
import StudentDashboard from "./student/StudentDashboard";
import StudentCourses from "./student/StudentCourses";
import StudentResults from "./student/StudentResults";
import StudentFees from "./student/StudentFees";
import { useData } from "./useData";
import type { Invoice } from "./types";

export default function App() {
  const { user, ready } = useAuth();
  if (!ready) return <Loading />;
  if (!user) {
    return (
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Landing focusSignIn />} />
        <Route path="*" element={<Navigate to={`/login?next=${encodeURIComponent(location.pathname)}`} replace />} />
      </Routes>
    );
  }
  if (user.role === "STUDENT") return <StudentApp />;
  if (user.role === "TEACHER") {
    const links: NavItem[] = [
      { to: "/", label: "Dashboard", icon: "home", end: true },
      { to: "/timetable", label: "Timetable", icon: "calendar" },
    ];
    return (
      <Routes>
        <Route path="/login" element={<Navigate to="/" replace />} />
        <Route element={<Frame links={links} />}>
          <Route index element={<TeacherDashboard />} />
          <Route path="timetable" element={<TimetablePage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    );
  }

  const links: NavItem[] = [
    { to: "/", label: "Overview", icon: "home", end: true },
    { to: "/students", label: "Students", icon: "students" },
    { to: "/teachers", label: "Teachers", icon: "teacher" },
    { to: "/courses", label: "Courses", icon: "book" },
    { to: "/enrolments", label: "Enrolments", icon: "enrol" },
    { to: "/fees", label: "Fees", icon: "money" },
    { to: "/notices", label: "Notices", icon: "bell" },
    { to: "/setup", label: "Setup", icon: "structure" },
    ...(user.role === "SUPER_ADMIN" ? [{ to: "/admins", label: "Admins", icon: "shield" }] : []),
  ];
  return (
    <Routes>
      <Route path="/login" element={<Navigate to="/" replace />} />
      <Route element={<Frame links={links} />}>
        <Route index element={<AdminOverview />} />
        <Route path="students" element={<Students />} />
        <Route path="teachers" element={<Teachers />} />
        <Route path="courses" element={<Courses />} />
        <Route path="enrolments" element={<Enrolments />} />
        <Route path="fees" element={<Fees />} />
        <Route path="notices" element={<Notices />} />
        <Route path="setup" element={<Setup />} />
        {user.role === "SUPER_ADMIN" && <Route path="admins" element={<Admins />} />}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

function StudentApp() {
  const inv = useData<Invoice[]>("/me/invoices");
  const owing = (inv.data ?? []).some((i) => {
    const p = i.payment[0];
    const paid = p && p.status !== "DENIED" ? p.amount_paid : 0;
    return paid < i.amount;
  });
  const links: NavItem[] = [
    { to: "/", label: "Dashboard", icon: "home", end: true },
    { to: "/courses", label: "Courses", icon: "book" },
    { to: "/timetable", label: "Timetable", icon: "calendar" },
    { to: "/results", label: "Results", icon: "award" },
    { to: "/my-fees", label: "Fees", icon: "money", badge: owing },
  ];
  return (
    <Routes>
      <Route path="/login" element={<Navigate to="/" replace />} />
      <Route element={<Frame links={links} />}>
        <Route index element={<StudentDashboard />} />
        <Route path="courses" element={<StudentCourses />} />
        <Route path="timetable" element={<TimetablePage />} />
        <Route path="results" element={<StudentResults />} />
        <Route path="my-fees" element={<StudentFees />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

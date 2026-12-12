export type Role = "SUPER_ADMIN" | "ADMIN" | "TEACHER" | "STUDENT";

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: Role;
  isActive: boolean;
  createdAt?: string;
}

export interface Named { id: string; name: string }
export interface Department extends Named { _count?: { student: number; courses: number } }
export interface Level extends Named { _count?: { student: number; courses: number } }

export interface Session extends Named { semester?: Semester[] }
export interface Semester {
  id: string;
  session_id: string;
  resumption_date: string;
  session?: Session;
}

export interface Course {
  id: string;
  name: string;
  code?: string | null;
  units?: number;
  schedule?: ClassSlot[];
  capacity: number;
  department_id: string;
  level_id: string;
  department?: Department;
  level?: Level;
  course_teacher?: { id: string; teacher: { id: string; user: { firstName: string; lastName: string } } }[];
  _count?: { enrollment: number };
  enrollment?: Enrollment[];
}

export interface Student {
  id: string;
  user_id: string;
  department_id: string;
  level_id: string;
  user: User;
  department: Department;
  level: Level;
  _count?: { enrollment: number };
}

export interface Teacher {
  id: string;
  bio: string | null;
  user: User;
  courseteacher: { id: string; course: { id: string; name: string } }[];
}

export type EnrollmentStatus = "ENROLLED" | "DROPPED" | "COMPLETED";
export interface Enrollment {
  id: string;
  status: EnrollmentStatus;
  score?: number | null;
  student_id: string;
  course_id: string;
  semester_id: string;
  course: Course;
  semester: Semester;
  student: Student;
}

export type PaymentStatus = "PENDING" | "PAID" | "DENIED";
export interface Invoice {
  id: string;
  amount: number;
  student_id: string;
  semester_id: string;
  payment: { id: string; amount_paid: number; status: PaymentStatus }[];
  semester: Semester;
  student: Student;
}

export interface Stats {
  students: number;
  teachers: number;
  courses: number;
  departments: number;
  enrollments: number;
  invoiceCount: number;
  billed: number;
  collected: number;
}

export interface ClassSlot {
  id: string;
  course_id: string;
  day: number;
  start: string;
  end: string;
  room: string;
  course?: { id: string; name: string; code: string | null; units: number; course_teacher?: { teacher: { user: { firstName: string; lastName: string } } }[] };
}

export interface Assignment {
  id: string;
  course_id: string;
  title: string;
  details: string | null;
  due_at: string;
  course: { id: string; name: string; code: string | null };
}

export interface Notice {
  id: string;
  title: string;
  body: string;
  audience: "ALL" | "STUDENTS" | "TEACHERS" | "PUBLIC";
  pinned: boolean;
  createdAt: string;
  author?: { firstName: string; lastName: string };
}

export interface Results {
  cgpa: number | null;
  unitsPassed: number;
  semesters: {
    semester: Semester;
    gpa: number | null;
    units: number;
    courses: { id: string; name: string; code: string | null; units: number; score: number | null; grade: string | null; status: string }[];
  }[];
}

export interface Dashboard {
  semester: { id: string; session: string; resumption_date: string } | null;
  semesters: { id: string; session: string; resumption_date: string }[];
  kpis: { students: number; teachers: number; courses: number; enrolments: number; billed: number; collected: number; outstanding: number; overdue: number; overdueCount: number };
  aging: Record<string, number>;
  months: { label: string; amount: number }[];
  capacity: { id: string; name: string; code: string | null; department: string; level: string; taken: number; capacity: number }[];
  departments: { name: string; students: number; enrolled: number }[];
  alerts: { kind: "bad" | "warn" | "info"; to: string; text: string; detail?: string }[];
  activity: { kind: "enrol" | "pay" | "student"; at: string; text: string }[];
  upcoming: { at: string; text: string; sub?: string; kind: string }[];
  notices: Notice[];
}

import prisma from "../config/prisma.js";

const DAY = 86400000;
const name = (u) => `${u.firstName} ${u.lastName}`;

export async function adminDashboard({ semesterId }) {
	const semesters = await prisma.semester.findMany({
		include: { session: true },
		orderBy: { resumption_date: "asc" },
	});
	const now = Date.now();
	const current =
		semesters.find((s) => s.id === semesterId) ??
		[...semesters].reverse().find((s) => +s.resumption_date <= now) ??
		semesters[0];
	const semWhere = current ? { semester_id: current.id } : {};

	const [
		students,
		teachers,
		courses,
		invoices,
		enrolments,
		recentEnrol,
		recentPay,
		recentStudents,
		notices,
		dueWork,
	] = await Promise.all([
		prisma.student.findMany({
			select: {
				id: true,
				department_id: true,
				level_id: true,
				department: true,
				level: true,
			},
		}),
		prisma.teacher.count(),
		prisma.courses.findMany({
			include: {
				department: true,
				level: true,
				course_teacher: { select: { id: true } },
				_count: { select: { schedule: true } },
			},
		}),
		prisma.invoice.findMany({ where: semWhere, include: { payment: true } }),
		prisma.enrollment.findMany({
			where: { ...semWhere, status: "ENROLLED" },
			select: { student_id: true, course_id: true },
		}),
		prisma.enrollment.findMany({
			orderBy: { createdAt: "desc" },
			take: 6,
			include: {
				course: { select: { name: true } },
				student: {
					include: { user: { select: { firstName: true, lastName: true } } },
				},
			},
		}),
		prisma.payment.findMany({
			orderBy: { paidAt: "desc" },
			take: 6,
			include: {
				invoice: {
					include: {
						student: {
							include: {
								user: { select: { firstName: true, lastName: true } },
							},
						},
					},
				},
			},
		}),
		prisma.user.findMany({
			where: { role: "STUDENT" },
			orderBy: { createdAt: "desc" },
			take: 4,
			select: { firstName: true, lastName: true, createdAt: true },
		}),
		prisma.announcement.findMany({
			orderBy: [{ pinned: "desc" }, { createdAt: "desc" }],
			take: 4,
			include: { author: { select: { firstName: true, lastName: true } } },
		}),
		prisma.assignment.findMany({
			where: { due_at: { gte: new Date(now), lte: new Date(now + 14 * DAY) } },
			orderBy: { due_at: "asc" },
			take: 6,
			include: { course: { select: { name: true } } },
		}),
	]);

	const paidOf = (i) =>
		i.payment
			.filter((p) => p.status !== "DENIED")
			.reduce((n, p) => n + p.amount_paid, 0);
	const billed = invoices.reduce((n, i) => n + i.amount, 0);
	const collected = invoices.reduce((n, i) => n + paidOf(i), 0);
	const open = invoices.filter((i) => paidOf(i) < i.amount);
	const overdue = open.filter((i) => i.dueDate && +i.dueDate < now);
	const aging = {
		"Under 30 days": 0,
		"30–59 days": 0,
		"60–89 days": 0,
		"90+ days": 0,
	};
	for (const i of overdue) {
		const d = (now - +i.dueDate) / DAY;
		const k =
			d < 30
				? "Under 30 days"
				: d < 60
					? "30–59 days"
					: d < 90
						? "60–89 days"
						: "90+ days";
		aging[k] += i.amount - paidOf(i);
	}

	// Collections by month, last 6 months (all semesters)
	const since = new Date(now);
	since.setMonth(since.getMonth() - 5, 1);
	since.setHours(0, 0, 0, 0);
	const pays = await prisma.payment.findMany({
		where: { paidAt: { gte: since }, status: { not: "DENIED" } },
		select: { amount_paid: true, paidAt: true },
	});
	const months = [];
	for (let k = 0; k < 6; k++) {
		const d = new Date(since);
		d.setMonth(since.getMonth() + k);
		months.push({
			key: `${d.getFullYear()}-${d.getMonth()}`,
			label: d.toLocaleDateString("en-GB", { month: "short" }),
			amount: 0,
		});
	}
	for (const p of pays) {
		const m = months.find(
			(x) => x.key === `${p.paidAt.getFullYear()}-${p.paidAt.getMonth()}`,
		);
		if (m) m.amount += p.amount_paid;
	}

	const enrolledIds = new Set(enrolments.map((e) => e.student_id));
	const billedIds = new Set(invoices.map((i) => i.student_id));
	const takenBy = {};
	enrolments.forEach(
		(e) => (takenBy[e.course_id] = (takenBy[e.course_id] ?? 0) + 1),
	);
	const capacity = courses
		.map((c) => ({
			id: c.id,
			name: c.name,
			code: c.code,
			department: c.department.name,
			level: c.level.name,
			taken: takenBy[c.id] ?? 0,
			capacity: c.capacity,
		}))
		.sort((a, b) => b.taken / b.capacity - a.taken / a.capacity);

	const byDept = {};
	students.forEach((s) => {
		byDept[s.department.name] ??= {
			name: s.department.name,
			students: 0,
			enrolled: 0,
		};
		byDept[s.department.name].students++;
		if (enrolledIds.has(s.id)) byDept[s.department.name].enrolled++;
	});

	const alerts = [];
	const full = capacity.filter((c) => c.taken >= c.capacity);
	if (overdue.length)
		alerts.push({
			kind: "bad",
			to: "/fees",
			text: `${overdue.length} invoice${overdue.length > 1 ? "s are" : " is"} past due`,
			detail: `${Object.values(aging).reduce((a, b) => a + b, 0)}`,
		});
	if (full.length)
		alerts.push({
			kind: "warn",
			to: "/courses",
			text: `${full.length} course${full.length > 1 ? "s are" : " is"} full`,
			detail: full.map((c) => c.name).join(", "),
		});
	const notEnrolled = students.length - enrolledIds.size;
	if (notEnrolled > 0)
		alerts.push({
			kind: "warn",
			to: "/enrolments",
			text: `${notEnrolled} student${notEnrolled > 1 ? "s have" : " has"} no courses this semester`,
		});
	const unbilled = students.filter((s) => !billedIds.has(s.id)).length;
	if (unbilled > 0)
		alerts.push({
			kind: "info",
			to: "/fees",
			text: `${unbilled} student${unbilled > 1 ? "s haven’t" : " hasn’t"} been billed this semester`,
		});
	const noTeacher = courses.filter((c) => !c.course_teacher.length);
	if (noTeacher.length)
		alerts.push({
			kind: "info",
			to: "/teachers",
			text: `${noTeacher.length} course${noTeacher.length > 1 ? "s have" : " has"} no teacher`,
			detail: noTeacher.map((c) => c.name).join(", "),
		});
	const noSlots = courses.filter((c) => !c._count.schedule);
	if (noSlots.length)
		alerts.push({
			kind: "info",
			to: "/courses",
			text: `${noSlots.length} course${noSlots.length > 1 ? "s aren’t" : " isn’t"} on the timetable`,
		});

	const activity = [
		...recentEnrol.map((e) => ({
			kind: "enrol",
			at: e.createdAt,
			text: `${name(e.student.user)} enrolled in ${e.course.name}`,
		})),
		...recentPay.map((p) => ({
			kind: "pay",
			at: p.paidAt,
			text: `${name(p.invoice.student.user)} paid ₦${p.amount_paid.toLocaleString("en-NG")}`,
			amount: p.amount_paid,
		})),
		...recentStudents.map((u) => ({
			kind: "student",
			at: u.createdAt,
			text: `${name(u)} joined the register`,
		})),
	]
		.sort((a, b) => +b.at - +a.at)
		.slice(0, 8);

	const upcoming = [
		...semesters
			.filter((s) => +s.resumption_date > now)
			.map((s) => ({
				at: s.resumption_date,
				text: `${s.session.name} semester resumes`,
				kind: "semester",
			})),
		...dueWork.map((a) => ({
			at: a.due_at,
			text: `${a.title} due`,
			sub: a.course.name,
			kind: "work",
		})),
		...open
			.filter((i) => i.dueDate && +i.dueDate >= now)
			.slice(0, 3)
			.map((i) => ({ at: i.dueDate, text: "Fees due", kind: "fees" })),
	]
		.sort((a, b) => +a.at - +b.at)
		.slice(0, 6);

	return {
		semester: current
			? {
					id: current.id,
					session: current.session.name,
					resumption_date: current.resumption_date,
				}
			: null,
		semesters: semesters.map((s) => ({
			id: s.id,
			session: s.session.name,
			resumption_date: s.resumption_date,
		})),
		kpis: {
			students: students.length,
			teachers,
			courses: courses.length,
			enrolments: enrolments.length,
			billed,
			collected,
			outstanding: billed - collected,
			overdue: Object.values(aging).reduce((a, b) => a + b, 0),
			overdueCount: overdue.length,
		},
		aging,
		months,
		capacity,
		departments: Object.values(byDept),
		alerts,
		activity,
		upcoming,
		notices,
	};
}

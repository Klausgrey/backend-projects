// Demo timetable, coursework, notices, past results and fee dates. Safe to re-run.
import { PrismaClient } from "@prisma/client";
import "dotenv/config";

const prisma = new PrismaClient();
const DAY = 86400000;

const meta = {
	"Introduction to Programming": ["CSC101", 3, [[1, "09:00", "11:00", "LT1"], [3, "09:00", "10:00", "Lab A"]]],
	"Discrete Structures": ["CSC103", 2, [[2, "11:00", "13:00", "LT2"]]],
	"Data Structures": ["CSC201", 3, [[1, "12:00", "14:00", "LT2"], [4, "10:00", "11:00", "Lab A"]]],
	"Calculus I": ["MTH101", 3, [[2, "08:00", "10:00", "LT1"], [4, "08:00", "09:00", "LT1"]]],
	"Linear Algebra": ["MTH201", 3, [[3, "11:00", "13:00", "LT3"]]],
	"General Biology": ["BIO101", 3, [[1, "14:00", "16:00", "Bio Lab"], [5, "09:00", "10:00", "LT3"]]],
	"Genetics": ["BIO301", 2, [[5, "11:00", "13:00", "Bio Lab"]]],
};
const work = {
	"Introduction to Programming": [["Lab 4: loops and lists", 3], ["Mini project proposal", 9]],
	"Discrete Structures": [["Problem set 5: graphs", 5]],
	"Data Structures": [["Linked list implementation", 4]],
	"Calculus I": [["Tutorial sheet 6", 2], ["Mid-semester test", 11]],
	"Linear Algebra": [["Matrix exercises", 6]],
	"General Biology": [["Practical write-up: cells", 4]],
	"Genetics": [["Punnett square worksheet", 7]],
};

async function main() {
	const now = Date.now();
	const admin = await prisma.user.findUnique({ where: { email: "admin@school.test" } });
	if (!admin) throw new Error("run npm run seed:demo first");

	const courses = await prisma.courses.findMany();
	for (const c of courses) {
		const m = meta[c.name];
		if (!m) continue;
		await prisma.courses.update({ where: { id: c.id }, data: { code: m[0], units: m[1] } });
		if (!(await prisma.classSession.count({ where: { course_id: c.id } })))
			for (const [day, start, end, room] of m[2]) await prisma.classSession.create({ data: { course_id: c.id, day, start, end, room } });
		if (!(await prisma.assignment.count({ where: { course_id: c.id } })))
			for (const [title, inDays] of work[c.name] ?? [])
				await prisma.assignment.create({ data: { course_id: c.id, title, due_at: new Date(now + inDays * DAY + 17 * 3600000) } });
	}

	if (!(await prisma.announcement.count())) {
		const notes = [
			["Second semester registration opens 2 February", "Course registration for the February semester opens on 2 February and closes on 13 February. Clear your fees first so registration isn’t blocked.", "PUBLIC", true],
			["Library hours over the break", "The library closes at 4pm from 20 December to 4 January and is shut on public holidays.", "PUBLIC", false],
			["Mid-semester tests start 5 January", "Check your course page for times. Bring your ID card to every test.", "STUDENTS", false],
			["Upload CA scores by 30 January", "Teachers should enter continuous assessment scores for each class before 30 January.", "TEACHERS", false],
		];
		let k = 0;
		for (const [title, body, audience, pinned] of notes)
			await prisma.announcement.create({ data: { title, body, audience, pinned, author_id: admin.id, createdAt: new Date(now - (k++ * 2 + 1) * DAY) } });
	}

	// Last year's session with graded results
	let past = await prisma.academicSession.findFirst({ where: { name: "2025/2026" } });
	if (!past) past = await prisma.academicSession.create({ data: { name: "2025/2026" } });
	let pastSem = await prisma.semester.findFirst({ where: { session_id: past.id } });
	if (!pastSem) pastSem = await prisma.semester.create({ data: { session_id: past.id, resumption_date: new Date("2025-09-15") } });

	const students = await prisma.student.findMany({ where: { user: { email: { endsWith: "@school.test" } } } });
	let n = 0;
	for (const s of students) {
		const theirs = courses.filter((c) => c.department_id === s.department_id && c.level_id === s.level_id);
		for (const c of theirs) {
			const score = 38 + ((n * 17 + c.name.length * 7) % 52);
			n++;
			await prisma.enrollment.upsert({
				where: { student_id_course_id_semester_id: { student_id: s.id, course_id: c.id, semester_id: pastSem.id } },
				update: {},
				create: { student_id: s.id, course_id: c.id, semester_id: pastSem.id, status: "COMPLETED", score, createdAt: new Date("2025-09-20") },
			});
		}
	}

	// Spread enrolment times, set invoice due dates and payment dates
	const current = await prisma.semester.findFirst({ where: { resumption_date: new Date("2026-09-14") } });
	if (current) {
		const enrols = await prisma.enrollment.findMany({ where: { semester_id: current.id }, orderBy: { id: "asc" } });
		for (const [i, e] of enrols.entries())
			await prisma.enrollment.update({ where: { id: e.id }, data: { createdAt: new Date(now - (i * 7 + 2) * 3600000 * 9) } });
		const invs = await prisma.invoice.findMany({ where: { semester_id: current.id }, include: { payment: true } });
		for (const [i, inv] of invs.entries()) {
			await prisma.invoice.update({ where: { id: inv.id }, data: { dueDate: new Date("2026-10-15") } });
			if (inv.payment[0]) await prisma.payment.update({ where: { id: inv.payment[0].id }, data: { paidAt: new Date(now - ((i * 23) % 95 + 1) * DAY) } });
		}
	}
	console.log("demo extras seeded");
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());

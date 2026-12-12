// Demo data for local development. Run after `npm run seed`.
// Every demo account uses DEMO_PASSWORD below.
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import "dotenv/config";

const prisma = new PrismaClient();
export const DEMO_PASSWORD = "classroom123";

const departments = ["Computer Science", "Mathematics", "Biology"];
const levels = ["100 Level", "200 Level", "300 Level"];
const teachers = [
	["Adaeze", "Okafor", "adaeze.okafor@school.test", "Teaches programming and data structures."],
	["Tunde", "Bello", "tunde.bello@school.test", "Pure mathematics, mostly algebra."],
	["Grace", "Mensah", "grace.mensah@school.test", "Cell biology and genetics."],
];
const students = [
	["Chidi", "Eze", "Computer Science", "100 Level"],
	["Amaka", "Nwosu", "Computer Science", "100 Level"],
	["Ibrahim", "Musa", "Computer Science", "200 Level"],
	["Fola", "Adeyemi", "Mathematics", "100 Level"],
	["Zainab", "Lawal", "Mathematics", "200 Level"],
	["Kofi", "Asante", "Biology", "100 Level"],
	["Ngozi", "Obi", "Biology", "300 Level"],
	["Emeka", "Udo", "Computer Science", "100 Level"],
];
const courses = [
	["Introduction to Programming", "Computer Science", "100 Level", 40, 0],
	["Discrete Structures", "Computer Science", "100 Level", 30, 1],
	["Data Structures", "Computer Science", "200 Level", 35, 0],
	["Calculus I", "Mathematics", "100 Level", 50, 1],
	["Linear Algebra", "Mathematics", "200 Level", 40, 1],
	["General Biology", "Biology", "100 Level", 60, 2],
	["Genetics", "Biology", "300 Level", 25, 2],
];

async function upsertUser(tx, { email, firstName, lastName, role, hashedPassword }) {
	return tx.user.upsert({
		where: { email },
		update: {},
		create: { email, firstName, lastName, role, hashedPassword },
	});
}

async function main() {
	const hashedPassword = await bcrypt.hash(DEMO_PASSWORD, 10);

	const dept = {};
	for (const name of departments)
		dept[name] = (await prisma.department.findFirst({ where: { name } })) ?? (await prisma.department.create({ data: { name } }));
	const lvl = {};
	for (const name of levels)
		lvl[name] = (await prisma.level.findFirst({ where: { name } })) ?? (await prisma.level.create({ data: { name } }));

	const session =
		(await prisma.academicSession.findFirst({ where: { name: "2026/2027" } })) ??
		(await prisma.academicSession.create({ data: { name: "2026/2027" } }));
	let semester = await prisma.semester.findFirst({ where: { session_id: session.id } });
	if (!semester)
		semester = await prisma.semester.create({
			data: { session_id: session.id, resumption_date: new Date("2026-09-14") },
		});
	if ((await prisma.semester.count({ where: { session_id: session.id } })) < 2)
		await prisma.semester.create({ data: { session_id: session.id, resumption_date: new Date("2027-02-08") } });

	const adminUser = await upsertUser(prisma, {
		email: "admin@school.test", firstName: "Bisi", lastName: "Akande", role: "ADMIN", hashedPassword,
	});
	await prisma.admin.upsert({ where: { user_id: adminUser.id }, update: {}, create: { user_id: adminUser.id } });

	const teacherIds = [];
	for (const [firstName, lastName, email, bio] of teachers) {
		const user = await upsertUser(prisma, { email, firstName, lastName, role: "TEACHER", hashedPassword });
		const t = await prisma.teacher.upsert({ where: { user_id: user.id }, update: {}, create: { user_id: user.id, bio } });
		teacherIds.push(t.id);
	}

	const courseRows = [];
	for (const [name, d, l, capacity, ti] of courses) {
		const c = await prisma.courses.upsert({
			where: { name_department_id_level_id: { name, department_id: dept[d].id, level_id: lvl[l].id } },
			update: {},
			create: { name, department_id: dept[d].id, level_id: lvl[l].id, capacity },
		});
		await prisma.courseTeacher.upsert({
			where: { teacher_id_course_id: { teacher_id: teacherIds[ti], course_id: c.id } },
			update: {},
			create: { teacher_id: teacherIds[ti], course_id: c.id },
		});
		courseRows.push(c);
	}

	let i = 0;
	for (const [firstName, lastName, d, l] of students) {
		const email = `${firstName}.${lastName}@school.test`.toLowerCase();
		const user = await upsertUser(prisma, { email, firstName, lastName, role: "STUDENT", hashedPassword });
		const s = await prisma.student.upsert({
			where: { user_id: user.id },
			update: {},
			create: { user_id: user.id, department_id: dept[d].id, level_id: lvl[l].id },
		});
		const theirs = courseRows.filter((c) => c.department_id === dept[d].id && c.level_id === lvl[l].id);
		for (const c of theirs.slice(0, i % 3 === 2 ? 1 : 2)) {
			await prisma.enrollment.upsert({
				where: { student_id_course_id_semester_id: { student_id: s.id, course_id: c.id, semester_id: semester.id } },
				update: {},
				create: { student_id: s.id, course_id: c.id, semester_id: semester.id, status: "ENROLLED" },
			});
		}
		const amount = 185000;
		const inv = await prisma.invoice.upsert({
			where: { student_id_semester_id: { student_id: s.id, semester_id: semester.id } },
			update: {},
			create: { student_id: s.id, semester_id: semester.id, amount },
		});
		if (i % 4 !== 3) {
			await prisma.payment.upsert({
				where: { invoice_id: inv.id },
				update: {},
				create: { invoice_id: inv.id, amount_paid: i % 4 === 2 ? 90000 : amount, status: i % 4 === 2 ? "PENDING" : "PAID" },
			});
		}
		i++;
	}
	console.log("demo data seeded. Accounts end in @school.test, password in prisma/seed-demo.js");
}

main()
	.catch((err) => {
		console.error(err);
		process.exit(1);
	})
	.finally(() => prisma.$disconnect());

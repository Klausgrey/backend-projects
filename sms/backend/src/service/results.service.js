import prisma from "../config/prisma.js";
import { fail } from "../utils/helper.js";
import { findStudentByUserId } from "../models/student.model.js";
import { courseIdsFor } from "./timetable.service.js";
import { gradeFor, gpa } from "../utils/grades.js";

export async function myResults(userId) {
	const s = await findStudentByUserId({ userId });
	if (!s) fail("student profile not found", 404);
	const rows = await prisma.enrollment.findMany({
		where: { student_id: s.id, status: { not: "DROPPED" } },
		include: {
			course: { select: { name: true, code: true, units: true } },
			semester: { include: { session: true } },
		},
		orderBy: { semester: { resumption_date: "asc" } },
	});
	const bySem = new Map();
	for (const e of rows) {
		const key = e.semester_id;
		if (!bySem.has(key)) bySem.set(key, { semester: e.semester, courses: [] });
		bySem.get(key).courses.push({
			id: e.id,
			name: e.course.name,
			code: e.course.code,
			units: e.course.units,
			score: e.score,
			grade: gradeFor(e.score)?.letter ?? null,
			status: e.status,
		});
	}
	const semesters = [...bySem.values()].map((x) => ({
		...x,
		gpa: gpa(x.courses),
		units: x.courses.reduce((n, c) => n + c.units, 0),
	}));
	return {
		semesters,
		cgpa: gpa(rows.map((e) => ({ score: e.score, units: e.course.units }))),
		unitsPassed: rows
			.filter((e) => e.score != null && e.score >= 40)
			.reduce((n, e) => n + e.course.units, 0),
	};
}

export async function setScore(user, enrollmentId, score) {
	if (
		score !== null &&
		!(Number.isInteger(score) && score >= 0 && score <= 100)
	)
		fail("score must be a whole number from 0 to 100", 400);
	const e = await prisma.enrollment.findUnique({ where: { id: enrollmentId } });
	if (!e) fail("enrollment not found", 404);
	if (
		user.role === "TEACHER" &&
		!(await courseIdsFor(user)).includes(e.course_id)
	)
		fail("you can only grade courses you teach", 403);
	return prisma.enrollment.update({
		where: { id: enrollmentId },
		data: { score },
	});
}

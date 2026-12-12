import prisma from "../config/prisma.js";
import { fail } from "../utils/helper.js";
import { findStudentByUserId } from "../models/student.model.js";
import { findTeacherByUserId } from "../models/teacher.model.js";

const courseInfo = {
	select: {
		id: true, name: true, code: true, units: true,
		course_teacher: { select: { teacher: { select: { user: { select: { firstName: true, lastName: true } } } } } },
	},
};
const order = [{ day: "asc" }, { start: "asc" }];

export async function listSchedule({ courseId }) {
	return prisma.classSession.findMany({
		where: courseId ? { course_id: courseId } : {},
		orderBy: order,
		include: { course: courseInfo },
	});
}

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
export async function addSession({ courseId, day, start, end, room }) {
	if (!(day >= 1 && day <= 5)) fail("day must be Monday to Friday", 400);
	if (!TIME.test(start) || !TIME.test(end) || end <= start) fail("give start and end as HH:MM, with end after start", 400);
	const course = await prisma.courses.findUnique({ where: { id: courseId } });
	if (!course) fail("course not found", 404);
	const clash = await prisma.classSession.findFirst({
		where: { room, day, start: { lt: end }, end: { gt: start } },
		include: { course: true },
	});
	if (clash) fail(`${room} is already booked for ${clash.course.name} at that time`, 409);
	return prisma.classSession.create({ data: { course_id: courseId, day, start, end, room }, include: { course: courseInfo } });
}

export async function removeSession(id) {
	return prisma.classSession.delete({ where: { id } });
}

export async function courseIdsFor(user, semesterId) {
	if (user.role === "STUDENT") {
		const s = await findStudentByUserId({ userId: user.id });
		if (!s) fail("student profile not found", 404);
		const where = { student_id: s.id, status: "ENROLLED" };
		if (semesterId) where.semester_id = semesterId;
		const rows = await prisma.enrollment.findMany({ where, select: { course_id: true } });
		return [...new Set(rows.map((r) => r.course_id))];
	}
	if (user.role === "TEACHER") {
		const t = await findTeacherByUserId({ userId: user.id });
		if (!t) fail("teacher profile not found", 404);
		const rows = await prisma.courseTeacher.findMany({ where: { teacher_id: t.id }, select: { course_id: true } });
		return rows.map((r) => r.course_id);
	}
	return null;
}

export async function mySchedule(user, { semesterId }) {
	const ids = await courseIdsFor(user, semesterId);
	return prisma.classSession.findMany({ where: { course_id: { in: ids } }, orderBy: order, include: { course: courseInfo } });
}

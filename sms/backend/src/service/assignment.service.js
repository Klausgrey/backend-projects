import prisma from "../config/prisma.js";
import { fail } from "../utils/helper.js";
import { courseIdsFor } from "./timetable.service.js";

const include = { course: { select: { id: true, name: true, code: true } } };

export async function myAssignments(user, { semesterId }) {
	const ids = await courseIdsFor(user, semesterId);
	return prisma.assignment.findMany({
		where: ids ? { course_id: { in: ids } } : {},
		orderBy: { due_at: "asc" },
		include,
	});
}

export async function createAssignment(user, { courseId, title, details, dueAt }) {
	if (user.role === "TEACHER") {
		const ids = await courseIdsFor(user);
		if (!ids.includes(courseId)) fail("you can only set work for courses you teach", 403);
	}
	if (!(await prisma.courses.findUnique({ where: { id: courseId } }))) fail("course not found", 404);
	return prisma.assignment.create({
		data: { course_id: courseId, title, details: details || null, due_at: new Date(dueAt) },
		include,
	});
}

export async function deleteAssignment(user, id) {
	const a = await prisma.assignment.findUnique({ where: { id } });
	if (!a) fail("assignment not found", 404);
	if (user.role === "TEACHER" && !(await courseIdsFor(user)).includes(a.course_id)) fail("not your course", 403);
	return prisma.assignment.delete({ where: { id } });
}

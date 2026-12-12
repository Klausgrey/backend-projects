import prisma from "../config/prisma.js";

export async function createCourseModel({ name, departmentId, levelId, capacity, code, units }) {
	return prisma.courses.create({
		data: { name, department_id: departmentId, level_id: levelId, capacity, code, units },
	});
}

export async function findCourseByNameDeptLevelModel({ name, departmentId, levelId }) {
	return prisma.courses.findFirst({
		where: { name, department_id: departmentId, level_id: levelId },
	});
}

export async function findCourseByIdModel({ courseId }) {
	return prisma.courses.findUnique({ where: { id: courseId } });
}

export async function countActiveEnrollments({ courseId, semesterId }) {
	return prisma.enrollment.count({
		where: { course_id: courseId, semester_id: semesterId, status: "ENROLLED" },
	});
}

const teacherSelect = {
	id: true,
	teacher: { select: { id: true, user: { select: { firstName: true, lastName: true } } } },
};

export async function getCourses(where = {}) {
	return prisma.courses.findMany({
		where,
		orderBy: { name: "asc" },
		include: {
			department: true,
			level: true,
			course_teacher: { select: teacherSelect },
			schedule: { orderBy: [{ day: "asc" }, { start: "asc" }] },
			_count: { select: { enrollment: { where: { status: "ENROLLED" } } } },
		},
	});
}

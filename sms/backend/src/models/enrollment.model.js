import prisma from "../config/prisma.js";

export async function createEnrollmentModel({ studentId, courseId, status, semesterId }) {
	return prisma.enrollment.create({
		data: { student_id: studentId, course_id: courseId, status, semester_id: semesterId },
		include: enrollmentInclude,
	});
}

export async function findStudentCourseSemesterLink({ studentId, courseId, semesterId }) {
	return prisma.enrollment.findFirst({
		where: { student_id: studentId, course_id: courseId, semester_id: semesterId },
	});
}

export async function findEnrollmentById({ id }) {
	return prisma.enrollment.findUnique({ where: { id } });
}

export const enrollmentInclude = {
	course: { include: { department: true, level: true } },
	semester: { include: { session: true } },
	student: {
		include: {
			user: { select: { firstName: true, lastName: true, email: true } },
			level: true,
			department: true,
		},
	},
};

export async function getEnrollments(where = {}) {
	return prisma.enrollment.findMany({
		where,
		include: enrollmentInclude,
		orderBy: [{ course: { name: "asc" } }],
	});
}

export async function updateEnrollmentStatus({ id, status }) {
	return prisma.enrollment.update({ where: { id }, data: { status }, include: enrollmentInclude });
}

export async function deleteEnrollmentModel({ id }) {
	return prisma.enrollment.delete({ where: { id } });
}

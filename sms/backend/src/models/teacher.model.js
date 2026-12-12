import prisma from "../config/prisma.js";

export async function createTeacher({ email, hashedPassword, firstName, lastName, bio }) {
	return prisma.$transaction(async (tx) => {
		const user = await tx.user.create({
			data: { email, hashedPassword, firstName, lastName, role: "TEACHER" },
		});
		const teacher = await tx.teacher.create({ data: { user_id: user.id, bio: bio || null } });
		return { user, teacher };
	});
}

export async function findTeacherByIdModel({ teacherId }) {
	return prisma.teacher.findUnique({ where: { id: teacherId } });
}

export async function findTeacherByUserId({ userId }) {
	return prisma.teacher.findUnique({ where: { user_id: userId } });
}

export async function getTeachers() {
	return prisma.teacher.findMany({
		include: {
			user: { select: { id: true, email: true, firstName: true, lastName: true, isActive: true } },
			courseteacher: { include: { course: { select: { id: true, name: true } } } },
		},
		orderBy: { user: { lastName: "asc" } },
	});
}

export async function getTeacherCourses({ teacherId }) {
	return prisma.courseTeacher.findMany({
		where: { teacher_id: teacherId },
		include: {
			course: {
				include: {
					department: true,
					level: true,
					enrollment: {
						where: { status: "ENROLLED" },
						include: {
							semester: { include: { session: true } },
							student: { include: { user: { select: { firstName: true, lastName: true, email: true } } } },
						},
					},
				},
			},
		},
	});
}

import prisma from "../config/prisma.js";

const safeUser = {
	select: { id: true, email: true, firstName: true, lastName: true, isActive: true, createdAt: true },
};

export async function createStudent({ email, hashedPassword, firstName, lastName, department_id, level_id }) {
	return prisma.$transaction(async (tx) => {
		const user = await tx.user.create({
			data: { email, hashedPassword, firstName, lastName, role: "STUDENT" },
		});
		const student = await tx.student.create({
			data: { user_id: user.id, department_id, level_id },
			include: { department: true, level: true },
		});
		return { user, student };
	});
}

export async function getStudents() {
	return prisma.student.findMany({
		include: {
			user: safeUser,
			department: true,
			level: true,
			_count: { select: { enrollment: { where: { status: "ENROLLED" } } } },
		},
		orderBy: { user: { lastName: "asc" } },
	});
}

export async function findStudentById({ id }) {
	return prisma.student.findUnique({ where: { id } });
}

export async function findStudentByUserId({ userId }) {
	return prisma.student.findUnique({
		where: { user_id: userId },
		include: { department: true, level: true },
	});
}

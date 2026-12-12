import {
	createTeacher as createTeacherRecord,
	getTeachers as getTeacherRecords,
	findTeacherByUserId,
	getTeacherCourses,
} from "../models/teacher.model.js";
import { findUserbyEmail } from "../models/user.model.js";
import { fail } from "../utils/helper.js";
import bcrypt from "bcrypt";

export async function createTeacher({ email, password, firstName, lastName, bio }) {
	if (await findUserbyEmail({ email })) fail("this email already exists", 409);
	const hashedPassword = await bcrypt.hash(password, 10);
	const { user, teacher } = await createTeacherRecord({ email, hashedPassword, firstName, lastName, bio });
	delete user.hashedPassword;
	return { user, teacher };
}

export async function getTeachers() {
	return getTeacherRecords();
}

export async function getMyCourses(userId) {
	const teacher = await findTeacherByUserId({ userId });
	if (!teacher) fail("teacher profile not found", 404);
	const links = await getTeacherCourses({ teacherId: teacher.id });
	return links.map((l) => l.course);
}

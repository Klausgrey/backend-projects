import {
	createStudent as createStudentRecord,
	getStudents as getStudentRecords,
	findStudentByUserId,
} from "../models/student.model.js";
import { findUserbyEmail } from "../models/user.model.js";
import { findDepartmentById } from "../models/department.model.js";
import { findLevelById } from "../models/level.model.js";
import { getCourses } from "../models/course.model.js";
import { getEnrollments } from "../models/enrollment.model.js";
import { getInvoices } from "../models/invoice.model.js";
import { createEnrollmentService } from "./enrollment.service.js";
import { fail } from "../utils/helper.js";
import bcrypt from "bcrypt";

export async function createStudent({ email, password, firstName, lastName, department_id, level_id }) {
	if (await findUserbyEmail({ email })) fail("this email already exists", 409);
	if (!(await findDepartmentById({ id: department_id }))) fail("this department does not exist", 404);
	if (!(await findLevelById({ id: level_id }))) fail("this level does not exist", 404);

	const hashedPassword = await bcrypt.hash(password, 10);
	const { user, student } = await createStudentRecord({
		email, hashedPassword, firstName, lastName, department_id, level_id,
	});
	delete user.hashedPassword;
	return { user, student };
}

export async function getStudents() {
	return getStudentRecords();
}

async function requireStudent(userId) {
	const student = await findStudentByUserId({ userId });
	if (!student) fail("student profile not found", 404);
	return student;
}

export async function getMyEnrollments(userId) {
	const student = await requireStudent(userId);
	return getEnrollments({ student_id: student.id });
}

// Courses a student may pick: their own department and level.
export async function getMyAvailableCourses(userId) {
	const student = await requireStudent(userId);
	return getCourses({ department_id: student.department_id, level_id: student.level_id });
}

export async function selfEnroll(userId, { courseId, semesterId }) {
	const student = await requireStudent(userId);
	const allowed = await getCourses({
		id: courseId, department_id: student.department_id, level_id: student.level_id,
	});
	if (!allowed.length) fail("this course is not offered to your department and level", 403);
	return createEnrollmentService({ studentId: student.id, courseId, semesterId, status: "ENROLLED" });
}

export async function getMyInvoices(userId) {
	const student = await requireStudent(userId);
	return getInvoices({ student_id: student.id });
}

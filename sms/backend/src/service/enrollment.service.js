import {
	createEnrollmentModel,
	findStudentCourseSemesterLink,
	findEnrollmentById,
	getEnrollments,
	updateEnrollmentStatus,
	deleteEnrollmentModel,
} from "../models/enrollment.model.js";
import {
	findCourseByIdModel,
	countActiveEnrollments,
} from "../models/course.model.js";
import { findStudentById } from "../models/student.model.js";
import { findSemesterById } from "../models/semester.model.js";
import { fail } from "../utils/helper.js";

export async function createEnrollmentService({
	studentId,
	courseId,
	status = "ENROLLED",
	semesterId,
}) {
	if (!(await findStudentById({ id: studentId })))
		fail("student does not exist", 404);
	const course = await findCourseByIdModel({ courseId });
	if (!course) fail("course does not exist", 404);
	if (!(await findSemesterById({ id: semesterId })))
		fail("semester does not exist", 404);

	if (await findStudentCourseSemesterLink({ studentId, courseId, semesterId }))
		fail(
			"this student is already enrolled in this course for this semester",
			409,
		);

	const taken = await countActiveEnrollments({ courseId, semesterId });
	if (status === "ENROLLED" && taken >= course.capacity)
		fail(`${course.name} is full (${course.capacity} places)`, 409);

	return createEnrollmentModel({ studentId, courseId, status, semesterId });
}

export async function listEnrollments({ semesterId, courseId }) {
	const where = {};
	if (semesterId) where.semester_id = semesterId;
	if (courseId) where.course_id = courseId;
	return getEnrollments(where);
}

export async function changeEnrollmentStatus(id, status) {
	if (!["ENROLLED", "DROPPED", "COMPLETED"].includes(status))
		fail("invalid status", 400);
	if (!(await findEnrollmentById({ id }))) fail("enrollment not found", 404);
	return updateEnrollmentStatus({ id, status });
}

export async function removeEnrollment(id) {
	if (!(await findEnrollmentById({ id }))) fail("enrollment not found", 404);
	return deleteEnrollmentModel({ id });
}

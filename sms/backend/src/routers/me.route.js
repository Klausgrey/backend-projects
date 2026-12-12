import { authenticate } from "../middleware/authenticate.js";
import { requireRole } from "../middleware/requireRoles.js";
import validate from "../middleware/validate.js";
import { selfEnrollmentSchema } from "../validators/course.validator.js";
import { getMe } from "../service/user.service.js";
import { getMyCourses } from "../service/teacher.service.js";
import {
	getMyEnrollments,
	getMyAvailableCourses,
	selfEnroll,
	getMyInvoices,
} from "../service/student.service.js";
import { handle } from "../utils/handler.js";

import express from "express";
const router = express.Router();
const student = [authenticate, requireRole("STUDENT")];

router.get("/me", authenticate, handle((req) => getMe(req.user), 200, "your account"));
router.get("/me/courses", authenticate, requireRole("TEACHER"), handle((req) => getMyCourses(req.user.id), 200, "your courses"));
router.get("/me/enrollments", ...student, handle((req) => getMyEnrollments(req.user.id), 200, "your enrollments"));
router.get("/me/available-courses", ...student, handle((req) => getMyAvailableCourses(req.user.id), 200, "courses you can take"));
router.post(
	"/me/enrollments",
	...student,
	validate(selfEnrollmentSchema),
	handle((req) => selfEnroll(req.user.id, req.body), 201, "you are enrolled"),
);
router.get("/me/invoices", ...student, handle((req) => getMyInvoices(req.user.id), 200, "your invoices"));

export default router;

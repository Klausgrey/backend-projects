import { createCourseTeacherController } from "../controllers/courseTeacher.controller.js";
import { deleteCourseTeacherModel } from "../models/courseTeacher.model.js";
import { requireRole } from "../middleware/requireRoles.js";
import { authenticate } from "../middleware/authenticate.js";
import validate from "../middleware/validate.js";
import { createCourseTeacherSchema } from "../validators/admin.validator.js";
import { handle } from "../utils/handler.js";

import { Router } from "express";
const router = Router();

router.post("/course-teacher", authenticate, requireRole("ADMIN"), validate(createCourseTeacherSchema), createCourseTeacherController);
router.delete(
	"/course-teacher/:id",
	authenticate,
	requireRole("ADMIN"),
	handle((req) => deleteCourseTeacherModel({ id: req.params.id }), 200, "teacher removed from course"),
);

export default router;

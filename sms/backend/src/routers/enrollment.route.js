import { createEnrollmentController } from "../controllers/enrollment.controller.js";
import { listEnrollments, changeEnrollmentStatus, removeEnrollment } from "../service/enrollment.service.js";
import { authenticate } from "../middleware/authenticate.js";
import { requireRole } from "../middleware/requireRoles.js";
import validate from "../middleware/validate.js";
import { enrollmentSchema } from "../validators/course.validator.js";
import { handle } from "../utils/handler.js";

import express from "express";
const router = express.Router();
const admin = [authenticate, requireRole("ADMIN")];

router.post("/enrollments", ...admin, validate(enrollmentSchema), createEnrollmentController);
router.get("/enrollments", ...admin, handle((req) => listEnrollments(req.query), 200, "enrollments loaded"));
router.patch(
	"/enrollments/:id",
	...admin,
	handle((req) => changeEnrollmentStatus(req.params.id, req.body?.status), 200, "enrollment updated"),
);
router.delete("/enrollments/:id", ...admin, handle((req) => removeEnrollment(req.params.id), 200, "enrollment removed"));

export default router;

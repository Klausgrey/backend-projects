import { createCourseController, getCourses } from "../controllers/course.controller.js";
import { requireRole } from "../middleware/requireRoles.js";
import { authenticate } from "../middleware/authenticate.js";
import validate from "../middleware/validate.js";
import { courseSchema } from "../validators/course.validator.js";

import { Router } from "express";
const router = Router();

router.post("/courses", authenticate, requireRole("ADMIN"), validate(courseSchema), createCourseController);
router.get("/courses", authenticate, getCourses);
export default router;

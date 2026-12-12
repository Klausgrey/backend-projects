import { createTeacher, getTeachers } from "../controllers/teacher.controller.js";
import { teacherSchema } from "../validators/user.validator.js";
import validate from "../middleware/validate.js";
import { authenticate } from "../middleware/authenticate.js";
import { requireRole } from "../middleware/requireRoles.js";

import express from "express";
const router = express.Router();

router.post("/teacher", authenticate, requireRole("ADMIN"), validate(teacherSchema), createTeacher);
router.get("/teacher", authenticate, requireRole("ADMIN"), getTeachers);
router.get("/teachers", authenticate, requireRole("ADMIN"), getTeachers);
export default router;

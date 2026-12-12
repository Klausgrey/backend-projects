import { createStudent } from "../controllers/student.controller.js";
import { getStudents } from "../service/student.service.js";
import { studentSchema } from "../validators/user.validator.js";
import validate from "../middleware/validate.js";
import { authenticate } from "../middleware/authenticate.js";
import { requireRole } from "../middleware/requireRoles.js";
import { handle } from "../utils/handler.js";

import express from "express";
const router = express.Router();

router.post("/students", authenticate, requireRole("ADMIN"), validate(studentSchema), createStudent);
router.get("/students", authenticate, requireRole("ADMIN"), handle(() => getStudents(), 200, "all students loaded"));

export default router;

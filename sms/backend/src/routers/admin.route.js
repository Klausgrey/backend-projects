import { authenticate } from "../middleware/authenticate.js";
import { requireRole } from "../middleware/requireRoles.js";
import { registerAdmin } from "../controllers/admin.controller.js";
import validate from "../middleware/validate.js";
import userSchema, { userStatusSchema } from "../validators/user.validator.js";
import { getAdmins, changeUserStatus } from "../service/user.service.js";
import { getStats } from "../models/stats.model.js";
import { handle } from "../utils/handler.js";

import express from "express";
const router = express.Router();

router.post("/admins", authenticate, requireRole("SUPER_ADMIN"), validate(userSchema), registerAdmin);
router.get("/admins", authenticate, requireRole("SUPER_ADMIN"), handle(() => getAdmins(), 200, "admins loaded"));
router.patch(
	"/users/:id/status",
	authenticate,
	requireRole("ADMIN"),
	validate(userStatusSchema),
	handle((req) => changeUserStatus(req.user, req.params.id, req.body.isActive), 200, "account updated"),
);
router.get("/stats", authenticate, requireRole("ADMIN"), handle(() => getStats(), 200, "school overview"));

export default router;

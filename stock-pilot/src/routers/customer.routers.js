import {
	createCustomer,
	getCustomer,
	getCustomerId,
	updateCustomer,
	archiveCustomer,
} from "../controllers/customer.controller.js";

import { authorize } from "../middleware/authorize.middleware.js";
import { verifyToken } from "../middleware/verifyToken.middleware.js";
import { validator } from "../middleware/validator.middleware.js";

import { Router } from "express";
const router = Router();

router.post(
	"/customers",
	verifyToken,
	authorize("admin", "staff"),
	createCustomer,
);
router.get("/customers", verifyToken, authorize("admin", "staff"), getCustomer);
router.get(
	"/customers/:id",
	verifyToken,
	authorize("admin", "staff"),
	getCustomerId,
);
router.patch(
	"/customers/:id",
	verifyToken,
	authorize("admin", "staff"),
	updateCustomer,
);
router.patch(
	"/customers/:id/status",
	verifyToken,
	authorize("admin"),
	archiveCustomer,
);

export default router;

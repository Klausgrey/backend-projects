import {
	createNewStock,
	getInventory,
	getLowStock,
	getStockHistory,
} from "../controllers/inventory.controller.js";

import { authorize } from "../middleware/authorize.middleware.js";
import { verifyToken } from "../middleware/verifyToken.middleware.js";
import { validator } from "../middleware/validator.middleware.js";

import { Router } from "express";
const router = Router();

router.get(
	"/inventory/movements",
	verifyToken,
	authorize("admin"),
	getInventory,
);
router.get(
	"/inventory/low-stock",
	verifyToken,
	authorize("admin", "staff"),
	getLowStock,
);
router.get(
	"/inventory",
	verifyToken,
	authorize("admin", "staff"),
	getStockHistory,
);
router.post(
	"/inventory/stock-in",
	verifyToken,
	authorize("admin"),
	createNewStock,
);

export default router;

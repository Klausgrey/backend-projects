import {
	createSupplier,
	getSupplier,
	getSupplierId,
	updateSupplierInfo,
	linkProductsToSupplier,
	unlinkProductFromSupplier,
} from "../controllers/supplier.controller.js";

import { authorize } from "../middleware/authorize.middleware.js";
import { verifyToken } from "../middleware/verifyToken.middleware.js";
// import { validator } from "../middleware/validator.middleware.js";

import { Router } from "express";
const router = Router();

router.post("/suppliers", verifyToken, authorize("admin"), createSupplier);
router.get("/suppliers", verifyToken, authorize("admin", "staff"), getSupplier);
router.get(
	"/suppliers/:id",
	verifyToken,
	authorize("admin", "staff"),
	getSupplierId,
);
router.patch(
	"/suppliers/:id",
	verifyToken,
	authorize("admin"),
	updateSupplierInfo,
);
router.post(
	"/products/:id/suppliers",
	verifyToken,
	authorize("admin"),
	linkProductsToSupplier,
);

router.delete(
	"/products/:id/suppliers/:supplierId",
	verifyToken,
	authorize("admin"),
	unlinkProductFromSupplier,
);

export default router;

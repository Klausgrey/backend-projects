import { createInvoice, listInvoices, recordPayment } from "../service/invoice.service.js";
import { authenticate } from "../middleware/authenticate.js";
import { requireRole } from "../middleware/requireRoles.js";
import validate from "../middleware/validate.js";
import { invoiceSchema, paymentSchema } from "../validators/invoice.validator.js";
import { handle } from "../utils/handler.js";

import express from "express";
const router = express.Router();
const admin = [authenticate, requireRole("ADMIN")];

router.post("/invoices", ...admin, validate(invoiceSchema), handle((req) => createInvoice(req.body), 201, "invoice created"));
router.get("/invoices", ...admin, handle((req) => listInvoices(req.query), 200, "invoices loaded"));
router.put(
	"/invoices/:id/payment",
	...admin,
	validate(paymentSchema),
	handle((req) => recordPayment(req.params.id, req.body), 200, "payment recorded"),
);

export default router;

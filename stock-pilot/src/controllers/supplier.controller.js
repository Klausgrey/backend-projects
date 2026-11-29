import {
	createSuppliers,
	getSuppliers,
	getSuppliersId,
	updateSuppliersInfo,
	linkProductsToSuppliers,
	unlinkProductFromSuppliers,
} from "../models/supplier.model.js";

export async function createSupplier(req, res) {
	const data = await createSuppliers(req.body);
	res.status(201).json({ message: "supplier created", data });
}

export async function getSupplier(_req, res) {
	const data = await getSuppliers();
	res.status(200).json({ message: "all the suppliers details", data });
}
export async function getSupplierId(req, res) {
	const data = await getSuppliersId(req.params.id);
	res.status(200).json({ message: "all the suppliers by id", data });
}
export async function updateSupplierInfo(req, res) {
	const data = await updateSuppliersInfo(req.params.id, req.body);
	res.status(200).json({ message: "updated supplier info", data });
}
export async function linkProductsToSupplier(req, res) {
	const data = await linkProductsToSuppliers(req.params.id, req.body);
	res.status(200).json({ message: "linked a product to a supplier", data });
}

export async function unlinkProductFromSupplier(req, res) {
	await unlinkProductFromSuppliers(req.params.id, req.params.supplierId);
	res.status(204).json({ message: "nothing to send back" });
}

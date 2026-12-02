import {
	createCustomers,
	getCustomerById,
	getCustomers,
	updateCustomerDetail,
	archiveCustomers,
} from "../models/customer.model.js";

export async function createCustomer(req, res) {
	const data = await createCustomers(req.body);
	res.status(201).json({ message: "customer created", data });
}

export async function getCustomerId(req, res) {
	const data = await getCustomerById(req.params.id);
	res.status(200).json({ message: "customer details", data });
}

export async function getCustomer(req, res) {
	const data = await getCustomers(req.query);
	res.status(200).json({ message: "all avaiable customers", data });
}

export async function updateCustomer(req, res) {
	const data = await updateCustomerDetail(req.params.id, req.body);
	res.status(200).json({ message: "customer updated successfully", data });
}

export async function archiveCustomer(req, res) {
	const data = await archiveCustomers(id, req.body);
	res.status(200).json({ message: "customer updated", data });
}

import {
	createNewStocks,
	getAllStockHistory,
	getInventories,
	getLowStocks,
} from "../models/inventory.model.js";

export async function createNewStock(req, res) {
	const data = await createNewStocks(req.boby);
	res.status(201).json({ message: "new stock created", data });
}

export async function getStockHistory(req, res) {
	const data = await getAllStockHistory(req.query);
	res.status(200).json({ message: "all the available stock", data });
}

export async function getInventory(req, res) {
	const data = await getInventories(req.query);
	res.status(200).json({ message: "stock inventory", data });
}

export async function getLowStock(req, res) {
	const data = await getLowStocks(req.query);
	res.status(200).json({ message: "get low stock", data });
}

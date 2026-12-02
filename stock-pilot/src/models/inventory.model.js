import pool from "../config/db.js";
import { fail } from "../helpers/errors.js";

export async function getInventories({ page, limit }) {
	const pageNumber = Math.max(1, parseInt(page, 10) || 1);
	const pageSize = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));
	const skip = (pageNumber - 1) * pageSize;

	const { rows } = await pool.query(
		`
	select
		p.id as "productId",
		p.name as "productName",
		p.brand,
		pv.id as "variantId",
		pv.sku,
		pv.attributes,
		pv.stock_quantity as "stockQuantity",
		pv.reorder_level as "reorderLevel"
	from products p
	join product_variants pv
		on p.id = pv.product_id
	order by p.name, pv.sku
	limit $1 offset $2
		`,
		[pageSize, skip],
	);

	return rows;
}

export async function getLowStocks({ page, limit }) {
	const pageNumber = Math.max(1, parseInt(page, 10) || 1);
	const pageSize = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));
	const skip = (pageNumber - 1) * pageSize;

	const { rows } = await pool.query(
		`
		select
			p.id as "productId",
			p.name as "productName",
			p.brand,
			pv.id as "variantId",
			pv.sku,
			pv.attributes,
			pv.stock_quantity as "stockQuantity",
			pv.reorder_level as "reorderLevel"
		from products p
		join product_variants pv on p.id = pv.product_id
		where pv.stock_quantity <= pv.reorder_level
		order by pv.stock_quantity - pv.reorder_level, p.name
		limit $1 offset $2
		`,
		[pageSize, skip],
	);

	return rows;
}

export async function createNewStocks({
	variantId,
	performedBy,
	quantity,
	reason,
}) {
	const admin = await pool.connect();
	try {
		await admin.query("BEGIN");
		const {
			rows: [update],
		} = await admin.query(
			`
		update product_variants
		set stock_quantity = stock_quantity + $1
		where id = $2
		returning *
			`,
			[quantity, variantId],
		);

		if (!update) fail("not found", 404);

		const {
			rows: [tx],
		} = await admin.query(
			`
		insert into stock_movements
			(variant_id, performed_by, movement_type, quantity_change, reason)
		values ($1, $2, 'restock', $3, $4)
		returning *
			`,
			[update.id, performedBy, quantity, reason],
		);
		await admin.query("COMMIT");
		return { ...update, tx };
	} catch (error) {
		await admin.query("ROLLBACK");
		throw error;
	} finally {
		admin.release();
	}
}

// {
// 	"productId": "product-uuid",
// 	"quantity": 20,
// 	"reason": "New supplier delivery"
// }

export async function getAllStockHistory({ page, limit }) {
	const pageNumber = Math.max(1, parseInt(page, 10) || 1);
	const pageSize = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));
	const skip = (pageNumber - 1) * pageSize;

	const { rows } = await pool.query(
		`
	SELECT
		SM.id AS "movementId",
		SM.performed_by AS "performedBy",
		SM.sale_item_id AS "saleItemId",
		SM.supplier_id AS "supplierId",
		SM.movement_type AS "movementType",
		SM.quantity_change AS "quantityChange",
		SM.created_at AS "createdAt",
		SM.reason,
		PV.id AS "variantId",
		PV.sku,
		PV.attributes,
		P.id AS "productId",
		P.name AS "productName"
	FROM stock_movements SM
	JOIN product_variants PV ON SM.variant_id = PV.id
	JOIN products P ON PV.product_id = P.id
	ORDER BY SM.created_at DESC
	LIMIT $1 OFFSET $2
		`,
		[pageSize, skip],
	);

	return rows;
}

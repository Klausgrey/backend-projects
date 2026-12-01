import pool from "../config/db.js";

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

		const {
			rows: [tx],
		} = await admin.query(
			`
		insert into stock_movements
			(variant_id, performed_by, movement_type, quantity_change, reason)
		values ($1, $2, 'restock', $3, $4)
		returning *
			`,
			[update.variantId, performedBy, quantity_change, reason],
		);
		await admin.query("COMMIT");
		return tx;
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

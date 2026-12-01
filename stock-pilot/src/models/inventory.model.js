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

// {
// 	"productId": "product-uuid",
// 	"quantity": 20,
// 	"reason": "New supplier delivery"
// }

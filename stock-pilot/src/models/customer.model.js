import pool from "../config/db.js";
import { fail } from "../helpers/errors.js";

export async function createCustomers({ firstName, lastName, email, phone }) {
	const {
		rows: [isExisting],
	} = await pool.query(
		`
	select email
	from customers
	where email = $1
		`,
		[email],
	);

	if (isExisting) fail("customer email already exists", 409);

	const {
		rows: [customer],
	} = await pool.query(
		`
		insert into customers (first_name, last_name, email, phone)
		values ($1, $2, $3, $4)
		returning *
		`,
		[firstName, lastName, email, phone],
	);

	return customer;
}

export async function getCustomers({ page, limit }) {
	const pageNumber = Math.max(1, parseInt(page, 10) || 1);
	const pageSize = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));
	const skip = (pageNumber - 1) * pageSize;

	const { rows } = await pool.query(
		`
		select *
		from customers
		limit $1 offset $2
		`,
		[pageSize, skip],
	);

	return rows;
}

export async function getCustomerById(id) {
	const {
		rows: [customer],
	} = await pool.query(
		`
		select *
		from customers
		where id = $1
		`,
		[id],
	);

	return customer;
}

export async function updateCustomerDetail(
	id,
	{ firstName, lastName, email, phone },
) {
	const {
		rows: [update],
	} = await pool.query(
		`
	update customers
	set first_name = coalesce($1, first_name),
	last_name = coalesce($2, last_name),
	email = coalesce($3, email),
	phone = coalesce($4, phone)
	where id = $5
	returning *
		`,
		[firstName ?? null, lastName ?? null, email ?? null, phone ?? null, id],
	);
	if (!update) fail("customer id does not exists", 404);

	return update;
}

export async function archiveCustomers(id, { isActive }) {
	const {
		rows: [update],
	} = await pool.query(
		`
		update customers
		set is_active = $1
		where id = $2
		returning *
		`,
		[isActive, id],
	);

	if (!update) fail("this customer id does not exists", 404);
	return update;
}

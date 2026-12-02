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

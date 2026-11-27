// Business logic and data: no Express here. The data now lives in the SQLite database, and every function sends SQL.
// Module 4 starter: reset(), validate(), update(), and remove() are complete; list(), get(), and create() are yours.
import { rows, run } from "../db.js";

const CATEGORIES = ["Breakfast", "Main", "Dessert"];

// Deletes every recipe and puts the four sample recipes back (used by npm run db:reset and the tests)
export async function reset() {
  await run("DELETE FROM Recipe");
  await run(`INSERT INTO Recipe (id, name, category, minutes) VALUES
    (1, 'Shakshuka', 'Breakfast', 30),
    (2, 'Black Bean Tacos', 'Main', 25),
    (3, 'Mushroom Risotto', 'Main', 40),
    (4, 'Apple Crumble', 'Dessert', 45)`);
}

// TODO (Core): return every recipe, in order of id, with rows() and a SELECT
export async function list() {
  return await rows("SELECT * FROM Recipe ORDER BY id");
}

// TODO (Core): return the recipe with this id, or null if there is none, with rows() and SELECT ... WHERE id = ?.
// An id like "abc" arrives here as null; "id = NULL" is never true in SQL, so it matches no row.
export async function get(id) {
  const [recipe] = await rows("SELECT * FROM Recipe WHERE id = ?", id);
  return recipe ?? null;
}

// Returns a list of problems; an empty list means the recipe is valid (unchanged from Milestone 2)
export function validate(body) {
  const problems = [];
  if (typeof body?.name !== "string" || body.name.trim() === "") {
    problems.push("name is required");
  }
  if (!CATEGORIES.includes(body?.category)) {
    problems.push(`category must be one of: ${CATEGORIES.join(", ")}`);
  }
  if (!Number.isInteger(body?.minutes) || body.minutes <= 0) {
    problems.push("minutes must be a positive whole number");
  }
  return problems;
}

// TODO (Core): add the recipe and return it, with its new id, with rows() and INSERT ... RETURNING *.
// Please trim the name, as Milestone 2 did.
export async function create({ name, category, minutes }) {
  const [recipe] = await rows(
    "INSERT INTO Recipe (name, category, minutes) VALUES (?, ?, ?) RETURNING *",
    name.trim(), category, minutes);
  return recipe;
}

// update() and remove() are written for you: please read them as examples of rows() and run().

// Changes the recipe and returns it, or returns null if there is no recipe with this id
export async function update(id, { name, category, minutes }) {
  const [recipe] = await rows(
    "UPDATE Recipe SET name = ?, category = ?, minutes = ? WHERE id = ? RETURNING *",
    name.trim(), category, minutes, id);
  return recipe ?? null;
}

// Deletes the recipe and returns true, or returns false if there is no recipe with this id
export async function remove(id) {
  const changed = await run("DELETE FROM Recipe WHERE id = ?", id);
  return changed > 0;
}

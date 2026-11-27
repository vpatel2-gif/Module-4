// Builds the tables from schema.sql and puts the four sample recipes in. Run it with:  npm run db:reset
// Please stop the API first (Ctrl+C), since this deletes the tables and builds them again.
import fs from "node:fs";
import { db, rows } from "../db.js";
import { reset } from "../services/recipeStore.js";

db.exec(fs.readFileSync(new URL("../schema.sql", import.meta.url), "utf8"));   // exec() runs every statement in the file
await reset();
const [{ count }] = await rows("SELECT COUNT(*) AS count FROM Recipe");
console.log(`Database ready: ${count} recipes in dev.db`);

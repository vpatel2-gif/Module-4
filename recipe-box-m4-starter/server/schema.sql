-- The tables for Recipe Box. "npm run db:reset" runs this whole file, and then puts the four sample recipes back.
-- Running it deletes the tables and builds them again, so it also deletes any recipes you added.

DROP TABLE IF EXISTS Recipe;

-- TODO (Core): add CREATE TABLE Recipe here, with the four columns from API-CONTRACT.md
-- (id, name, category, and minutes); see the Module 4 guide.

CREATE TABLE Recipe (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  name     TEXT    NOT NULL,
  category TEXT    NOT NULL CHECK (category IN ('Breakfast', 'Main', 'Dessert')),
  minutes  INTEGER NOT NULL CHECK (minutes > 0)
);
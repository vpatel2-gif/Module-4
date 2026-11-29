# SQL Notes
## Part 1: SQLite Fiddle
### 1. Recipes
```sql
SELECT * From recipe
╭────┬──────────────────┬───────────┬─────────╮
│ id │       name       │ category  │ minutes │
╞════╪══════════════════╪═══════════╪═════════╡
│  1 │ Shakshuka        │ Breakfast │      30 │
│  2 │ Black Bean Tacos │ Main      │      25 │
│  3 │ Mushroom Risotto │ Main      │      40 │
│  4 │ Apple Crumble    │ Dessert   │      45 │
╰────┴──────────────────┴───────────┴─────────╯
```
### 2. Main recipes
```sql
SELECT name, minutes FROM recipe
WHERE category = 'Main'
ORDER BY minutes ASC;
╭──────────────────┬─────────╮
│       name       │ minutes │
╞══════════════════╪═════════╡
│ Black Bean Tacos │      25 │
│ Mushroom Risotto │      40 │
╰──────────────────┴─────────╯
```
### 3. Number of recipes in each category
```sql
SELECT category, COUNT(*) AS recipe
FROM recipe
GROUP BY category;
╭───────────┬────────╮
│ category  │ recipe │
╞═══════════╪════════╡
│ Breakfast │      1 │
│ Dessert   │      1 │
│ Main      │      2 │
╰───────────┴────────╯
```
### 4. Reviews with the recipe name
```sql
SELECT recipe.name, review.comment
FROM review
JOIN recipe ON review.recipe_id = recipe.id;
╭──────────────────┬─────────────────────╮
│       name       │       comment       │
╞══════════════════╪═════════════════════╡
│ Shakshuka        │ Great on a Sunday   │
│ Shakshuka        │ NULL                │
│ Mushroom Risotto │ Worth the stirring  │
│ Mushroom Risotto │ Needed more salt    │
│ Apple Crumble    │ Good with ice cream │
╰──────────────────┴─────────────────────╯
```
### 5. INSERT, UPDATE and DELETE
**INSERT**
```sql
INSERT INTO recipe (name, category, minutes)
VALUES ('Banana Pancakes', 'Breakfast', 20);
SQLite-3.55 fiddle.sqlite3-> SELECT * From recipe;
╭────┬──────────────────┬───────────┬─────────╮
│ id │       name       │ category  │ minutes │
╞════╪══════════════════╪═══════════╪═════════╡
│  1 │ Shakshuka        │ Breakfast │      30 │
│  2 │ Black Bean Tacos │ Main      │      25 │
│  3 │ Mushroom Risotto │ Main      │      40 │
│  4 │ Apple Crumble    │ Dessert   │      45 │
│  5 │ Banana Pancakes  │ Breakfast │      20 │
╰────┴──────────────────┴───────────┴─────────╯
```
**UPDATE**
```sql
UPDATE recipe SET minutes = 25 WHERE name = 'Shakshuka';
SQLite-3.55 fiddle.sqlite3-> SELECT * From recipe;
╭────┬──────────────────┬───────────┬─────────╮
│ id │       name       │ category  │ minutes │
╞════╪══════════════════╪═══════════╪═════════╡
│  1 │ Shakshuka        │ Breakfast │      25 │
│  2 │ Black Bean Tacos │ Main      │      25 │
│  3 │ Mushroom Risotto │ Main      │      40 │
│  4 │ Apple Crumble    │ Dessert   │      45 │
│  5 │ Banana Pancakes  │ Breakfast │      20 │
╰────┴──────────────────┴───────────┴─────────╯
```
**DELETE**
```sql
DELETE FROM recipe WHERE name = 'Shakshuka';
SQLite-3.55 fiddle.sqlite3-> SELECT * From recipe;
╭────┬──────────────────┬───────────┬─────────╮
│ id │       name       │ category  │ minutes │
╞════╪══════════════════╪═══════════╪═════════╡
│  2 │ Black Bean Tacos │ Main      │      25 │
│  3 │ Mushroom Risotto │ Main      │      40 │
│  4 │ Apple Crumble    │ Dessert   │      45 │
│  5 │ Banana Pancakes  │ Breakfast │      20 │
╰────┴──────────────────┴───────────┴─────────╯
```

### 6. Breaking the rules (error)

**Error 1: Review for a recipe 99**

```sql
INSERT INTO review (recipe_id, stars, comment) VALUES (99, 5, 'Great');
Error near line 1: FOREIGN KEY constraint failedINSERT 
```
The rule that stopped the review for recipe 99 is line 19:   “recipe_id INTEGER NOT    NULL REFERENCES recipe(id) ON DELETE CASCADE,”  because the review table has a foreign key pointing to recipe(id). In the database, recipe 99 doesn’t exist, which prevents orphan reviews that point to nothing.

**Error 2: A recipe with the category 'Snack'**

```sql
INSERT INTO recipe (name, category, minutes)
VALUES ('Chips', 'Snack', 1);
Error near line 1: CHECK constraint failed: category IN ('Breakfast', 'Main', 'Dessert')
```
The rule that stopped the category ‘Snack’ is line 13: “category TEXT    NOT NULL CHECK (category IN ('Breakfast', 'Main', 'Dessert')),” because ‘Snack’ is not an allowed category, which keeps categories consistent so filters and counts remain accurate.

## Part 2: Create table

I renamed it to 'Recipe' because recipeStore.js uses that name in its SQL. And I also dropped autoincrement becuase plain integer primay key gives every recipe a unique id.

## Why the added recipe survived after restrat

The recipe is saved in the dev.db file through SQL INSERT , so it exists independently of the running server process but in module 1 it lived only in memory a javascript which delete when the program stops.
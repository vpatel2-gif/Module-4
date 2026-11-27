## Part 1
### Main recipes
```sql
SELECT name, minutes FROM recipe
WHERE category = 'Main'
ORDER BY minutes ASC;
```
(images/main.png)

### Number of recipes in each category , Review with the recipe name and Insert.

```sql
SELECT category, COUNT(*) AS recipe
FROM recipe
GROUP BY category;

SELECT recipe.name, review.comment
FROM review
JOIN recipe ON review.recipe_id = recipe.id;

INSERT INTO recipe (name, category, minutes)
VALUES ('Banana Pancakes', 'Breakfast', 20)
```
(images/count & insert)






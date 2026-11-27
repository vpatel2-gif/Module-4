# Recipe Box

Recipe Box lets a household keep a short list of recipes and find one that fits the time they have. This is the Module 4 **starter**: a React single-page application and an Express API, set up to store the recipes in a SQLite database file through `node:sqlite`, which is built into Node.js. The connection (`server/db.js`) is provided; the Module 4 assignment asks you to write the `CREATE TABLE` statement in `server/schema.sql`, and to write `list()`, `get()`, and `create()` in `server/services/recipeStore.js` with SQL. Until you do, `npm run db:reset` reports "no such table: Recipe", and the API answers `500 SERVER_ERROR`, with its terminal showing which function isn't written yet.

## Where it stands

- Working: `update()` and `remove()` in SQL, the routes, and the React pages; loading and error states on every page; one automated test file.
- Not yet: the `Recipe` table, and `list()`, `get()`, and `create()`; users and authentication.

## Run it from a fresh clone

You need Node.js 22.13 or later; `node --version` shows which one you have. The database uses `node:sqlite`, which is built into Node.js, so there is no database package or server to install. Please use two terminals, both starting in the repository's top folder. `npm ci` installs exactly the versions recorded in `package-lock.json`; this starter has no `package-lock.json` files yet, so please use `npm install` in both folders, which creates them.

    # Terminal 1: the API on http://localhost:3001
    cd server
    npm install
    npm run db:reset                  # builds the tables from schema.sql and puts in the sample recipes
    npm start

    # Terminal 2: the React app; open the URL Vite prints (usually http://localhost:5173)
    cd client
    npm install
    npm run dev

In development, Vite forwards every `/api` request to the API, so the browser sees one origin.

`npm run db:reset` only needs to run once in a fresh clone: it runs `server/schema.sql`, which creates `server/dev.db` and its table, and then puts in the four sample recipes. Please run it again, with the API stopped, whenever `schema.sql` changes; it deletes the tables and builds them again, so it also deletes any recipes you added. Node.js prints "ExperimentalWarning: SQLite is an experimental feature" each time the server starts; this is a warning, not an error.

## Run the tests

    cd server
    npm test

The tests reset the database to the four sample recipes before each test, and they use the same `dev.db` as `npm start`, so please run them when you don't mind losing your own test recipes.

## Project layout

    server/
      app.js                 builds and exports the Express app (tests import this)
      index.js               starts the server
      db.js                  the one database connection: rows() and run()
      schema.sql             the tables, written in SQL
      scripts/reset-db.js    runs schema.sql and puts the four sample recipes in (npm run db:reset)
      routes/recipes.js      HTTP: routes and status codes
      services/recipeStore.js  business logic, and every SQL statement for recipes
      tests/                 Vitest and SuperTest
    client/
      src/api.js             every fetch call, with one place for error handling
      src/pages/             RecipeList, RecipeDetail, RecipeForm
    API-CONTRACT.md          routes, request shapes, and success and error JSON

## API contract

See [API-CONTRACT.md](API-CONTRACT.md). Please update it in the same pull request as any change to a route.

## Known issues

- If two people edit the same recipe at once, the last save wins; there is no conflict detection.

## Handover-gate checklist

- [ ] A classmate cloned the repository into a new folder and ran both tiers using only this README.
- [ ] Create, read, update, and delete all work through the interface.
- [ ] Every route in API-CONTRACT.md matches the code, including status codes and error shapes.
- [ ] `npm test` passes in `server/`.
- [ ] No secrets in the Git history: a search of `git log -p` for words such as secret, password, and api_key finds nothing except lines that only mention those words, e.g., this one. A text search is a quick screen; it can't prove that there are no secrets.

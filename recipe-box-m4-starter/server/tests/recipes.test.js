import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import app from "../app.js";
import { reset } from "../services/recipeStore.js";

// Every test starts from the same four recipes. Note: the tests use the same dev.db as npm start.
beforeEach(async () => {
  await reset();
});

describe("GET /api/recipes", () => {
  it("returns 200 and the list of recipes", async () => {
    const res = await request(app).get("/api/recipes");

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(4);
    expect(res.body[0]).toMatchObject({ id: 1, name: "Shakshuka" });
  });
});

describe("POST /api/recipes", () => {
  it("returns 201 and the created recipe", async () => {
    const res = await request(app)
      .post("/api/recipes")
      .send({ name: "Lentil Soup", category: "Main", minutes: 35 });

    expect(res.status).toBe(201);
    // The id isn't checked: SQLite's AUTOINCREMENT never reuses an id, so it is 5 only on the first run.
    expect(res.body).toMatchObject({ name: "Lentil Soup", category: "Main", minutes: 35 });
    expect(Number.isInteger(res.body.id)).toBe(true);
  });
});

describe("errors follow the contract", () => {
  it("returns 404 for a recipe that doesn't exist", async () => {
    const res = await request(app).get("/api/recipes/99");

    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe("NOT_FOUND");
  });

  it("returns 400 and the problems for an invalid recipe", async () => {
    const res = await request(app).post("/api/recipes").send({ name: "Soup", category: "Main" });

    expect(res.status).toBe(400);
    expect(res.body.error.details).toContain("minutes must be a positive whole number");
  });
});

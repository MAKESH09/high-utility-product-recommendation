const request = require("supertest");
const express = require("express");

const app = express();

// dummy route (safe test)
app.get("/test", (req, res) => {
  res.status(200).json({ message: "API working" });
});

test("GET /test should return 200", async () => {
  const res = await request(app).get("/test");
  expect(res.statusCode).toBe(200);
  expect(res.body.message).toBe("API working");
});
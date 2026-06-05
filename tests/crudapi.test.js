const request = require("supertest");
const app = require("../crudserver");

// GET /crudapi/testdb
describe("Database Connection", () => {
  test("GET /crudapi/testdb", async () => {
    const response = await request(app).get("/crudapi/testdb");

    console.log(response.body);

    expect(response.statusCode).toBe(200);
  });
});

// GET /crudapi/viewing
describe("Read Records", () => {
  test("GET /crudapi/viewing", async () => {
    const response = await request(app).get("/crudapi/viewing");

    expect(response.statusCode).toBe(200);
  });
});

// POST /crudapi/posting
describe("Create Record", () => {
  test("POST /crudapi/posting", async () => {
    const response = await request(app).post("/crudapi/posting").send({
      name: "Tony",
      age: 21,
      city: "Madurai",
    });

    expect(response.statusCode).toBe(200);

    expect(response.body.message).toBe("Data inserted successfully");
  });
});

// PUT /crudapi/updating/1
describe("Update Record", () => {
  test("PUT /crudapi/updating/5", async () => {
    const response = await request(app).put("/crudapi/updating/1").send({
      name: "Updated Tony",
      age: 22,
      city: "Chennai",
    });

    expect(response.statusCode).toBe(200);
  });
});

// DELETE /crudapi/deleting/1
describe("Delete Record", () => {
  test("DELETE /crudapi/deleting/5", async () => {
    const response = await request(app).delete("/crudapi/deleting/1");

    expect(response.statusCode).toBe(200);
  });
});

import mongoose from "mongoose";
import request from "supertest";
import { Task } from "../model/task.js";
import { User } from "../model/student.js";

process.env.JWT_SECRET = process.env.JWT_SECRET || "test-secret";
process.env.MONGODB_URL =
  process.env.MONGODB_URL ||
  "mongodb://127.0.0.1:27017/student-management-test";

let app;
let user;
let token;

beforeAll(async () => {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGODB_URL);
  }

  ({ default: app } = await import("../app.js"));
});

beforeEach(async () => {
  await User.deleteMany({});
  await Task.deleteMany({});

  user = new User({
    name: "Test User",
    email: `testuser+${Date.now()}@example.com`,
    password: "Password123",
  });

  await user.save();
  token = await user.generateAuthToken();
});

afterAll(async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }
});

describe("Task route integration tests", () => {
  test("POST /tasks creates a task for an authenticated user", async () => {
    const response = await request(app)
      .post("/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        description: "Write integration tests",
        completed: false,
      })
      .expect(201);

    expect(response.body).not.toBeNull();
  });

  test("GET /tasks returns the authenticated user tasks", async () => {
    await request(app)
      .post("/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({ description: "First task" })
      .expect(201);

    const response = await request(app)
      .get("/tasks")
      .set("Authorization", `Bearer ${token}`)
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body).toHaveLength(1);
  });

  test("DELETE /tasks/:id removes a task from the database", async () => {
    const createdTask = await Task.create({
      description: "Delete me",
      owner: user._id,
    });

    const response = await request(app)
      .delete(`/tasks/${createdTask._id}`)
      .set("Authorization", `Bearer ${token}`)
      .expect(200);

    expect(response.body).not.toBeNull();

    const deletedTask = await Task.findById(createdTask._id);
    expect(deletedTask).toBeNull();
  });

  test("login refreshes the user token in the database", async () => {
    const loginResponse = await request(app)
      .post("/users/login")
      .send({
        email: user.email,
        password: "Password123",
      })
      .expect(200);

    const updatedUser = await User.findById(user._id);
    const latestToken = updatedUser.tokens[updatedUser.tokens.length - 1].token;

    expect(loginResponse.body.token).toBe(latestToken);
  });
});

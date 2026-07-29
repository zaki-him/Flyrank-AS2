import express from "express";
import swaggerUi from "swagger-ui-express";
import { createRequire } from "module";
import Database from "better-sqlite3";
import { getTasks, getTaskById, createTask } from "./database/tasks.services.js";
const require = createRequire(import.meta.url);
const openapiSpec = require("./openapi.json");

const app = express();
app.use(express.json());

app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapiSpec));

export const db = new Database("tasks.db")

db.exec("CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, done BOOLEAN)")

app.get("/", (req, res) => {
  res.json({
    name: "AS1 API",
    version: "1.0.0",
    description: "API Root Endpoint",
    endpoints: {
      "GET /": "API description JSON",
      "GET /health": "Health check status",
      "GET /tasks": "Get all tasks",
      "GET /tasks/:id": "Get task by ID",
    },
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("/tasks", (req, res) => {
  const tasks = getTasks();
  res.status(200).json(tasks);
});

app.get("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const task = getTaskById(id);

  if (!task) {
    return res.status(404).json({ error: `Task ${id} not found` });
  }

  res.status(200).json(task);
});

app.post("/tasks", (req, res) => {
  const { title, done } = req.body || {};

  if (!title || typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "Title is required and cannot be empty" });
  }

  const newTask = createTask({ title: title.trim(), done: typeof done === "boolean" ? done : false });
  res.status(201).json(newTask);
});

app.put("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: `Task ${id} not found` });
  }

  const { title, done } = req.body || {};

  if (!title || typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "Title is required and cannot be empty" });
  }

  const updatedTask = {
    id,
    title: title.trim(),
    done: typeof done === "boolean" ? done : tasks[taskIndex].done,
  };

  tasks[taskIndex] = updatedTask;
  res.status(200).json(updatedTask);
});

app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: `Task ${id} not found` });
  }

  tasks.splice(taskIndex, 1);
  res.status(204).send();
});


app.listen(3000, () => {
  console.log("Hello world");
});

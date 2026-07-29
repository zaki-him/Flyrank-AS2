import express from "express";
import swaggerUi from "swagger-ui-express";
import { createRequire } from "module";
import Database from "better-sqlite3";
import { getTasks, getTaskById, createTask, updateTask, deleteTask } from "./database/tasks.services.js";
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
  const search = req.query.search;
  const done = req.query.done === "true" ? true : req.query.done === "false" ? false : undefined;

  const tasks = getTasks({ search, done });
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
  const { title, done } = req.body || {};

  const task = getTaskById(id);

  if (!task) return res.status(404).json({ error: `Task ${id} not found` });

  const updatedTask = updateTask(id, { title: title || task.title, done: typeof done === "boolean" ? done : task.done});

  res.status(200).json(updatedTask);
});

app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const task = getTaskById(id);

  if (!task) return res.status(404).json({ error: `Task ${id} not found` });

  deleteTask(id);
  res.status(204).send();
});


app.listen(3000, () => {
  console.log("Hello world");
});

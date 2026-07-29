import { db } from "../server.js";

export const getTasks = () => {
  return db.prepare("SELECT * FROM tasks").all();
};

export const getTaskById = (id) => {
  return db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);
};

export const createTask = (task) => {
  return db
    .prepare("INSERT INTO tasks (title, done) VALUES (?, ?)")
    .run(task.title, task.done ? 1 : 0);
};

export const updateTask = (id, task) => {
  return db
    .prepare("UPDATE tasks SET title = ?, done = ? WHERE id = ?")
    .run(task.title, task.done ? 1 : 0, id);
}

export const deleteTask = (id) => {
  return db.prepare("DELETE FROM tasks WHERE id = ?").run(id);
}
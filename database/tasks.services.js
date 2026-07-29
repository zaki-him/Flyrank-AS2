import { db } from "../server.js";

export const getTasks = ({ search, done } = {}) => {
  let sql = "SELECT * FROM tasks";
  const params = [];

  const clauses = [];
  if (search) {
    clauses.push("title LIKE ?");
    params.push(`%${search}%`);
  }

  if (done !== undefined) {
    clauses.push("done = ?");
    params.push(done ? 1 : 0);
  }

  if (clauses.length > 0) {
    sql += " WHERE " + clauses.join(" AND ");
  }

  return db.prepare(sql).all(...params);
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
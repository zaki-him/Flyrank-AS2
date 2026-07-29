import { db } from "../server.js";

export const getTasks = () => {
  return db.prepare("SELECT * FROM tasks").all();
};

export const getTaskById = (id) => {
  return db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);
};


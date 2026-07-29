## Database

This project uses **SQLite** as its database.

### Why SQLite

SQLite was chosen because it's a zero-config, file-based database — no separate server process to install or run, which keeps local setup to a single command. It's a natural fit for a small project like this, where the goal is to learn relational data and SQL rather than manage database infrastructure.

### Where the database is stored

The database file (`tasks.db`) is created automatically in the project root the first time the server starts, using [`better-sqlite3`](https://github.com/WiseLibs/better-sqlite3) (or `sqlite3` — swap in whichever you used). If the file doesn't exist yet, the app creates it and runs the schema setup automatically — no manual migration step needed.

### How to start the project

```bash
npm install
node index.js
```

The server starts on `http://localhost:3000`, and `tasks.db` is created automatically in the project root on first run.

### Viewing the database

Install the [SQLite Viewer extension](https://marketplace.visualstudio.com/items?itemName=qwtel.sqlite-viewer) in VS Code, then open `tasks.db` directly from the file explorer to browse tables and rows.

![SQLite Viewer screenshot](./db-screenshot.png)

### Example query

```sql
SELECT * FROM tasks WHERE done = 0;
```

This returns all tasks that are not yet marked complete.
const express = require("express");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
const port = 5001;

app.use(cors());
app.use(express.json());

let tasks = [];

app.get("/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/tasks", (req, res) => {
  const { name, status } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({ error: "Task name is required" });
  }

  const newTask = {
    id: uuidv4(),
    name: name.trim(),
    status: status || "Pending",
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.put("/tasks/:id", (req, res) => {
  const { id } = req.params;
  const found = tasks.find((t) => t.id === id);

  if (!found) {
    return res.status(404).json({ error: "Task not found" });
  }

  found.status = found.status === "Pending" ? "Completed" : "Pending";
  res.json(found);
});

app.delete("/tasks/:id", (req, res) => {
  const { id } = req.params;
  const idx = tasks.findIndex((t) => t.id === id);

  if (idx === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  tasks.splice(idx, 1);
  res.json({ message: "Task deleted" });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

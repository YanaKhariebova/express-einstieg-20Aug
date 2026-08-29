import express from "express";

const router = express.Router();

const todos = [
  {
    id: 1,
    title: "Express lernen",
    completed: false,
  },
  {
    id: 2,
    title: "Eine API erstellen",
    completed: false,
  },
  {
    id: 3,
    title: "Routen testen",
    completed: true,
  },
];

router.get("/status", (req, res) => {
  res.json({
    status: "ok",
    message: "Server läuft",
  });
});

router.get("/items", (req, res) => {
  res.json(todos);
});

router.get("/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((item) => item.id === id);

  if (!todo) {
    return res.status(404).json({
      message: "Item nicht gefunden",
    });
  }

  res.json(todo);
});

export default router;

import express from "express";
import prisma from "../prismaClient.js";

const router = express.Router();

// Get all todos for the authenticated user
router.get("/", async (req, res) => {
  const todos = await prisma.todo.findMany({
    where: {
      userId: req.userId,
    },
  });
  res.json(todos);
});

// Create a new todo for the authenticated user
router.post("/", async (req, res) => {
  const { task } = req.body;

  const todo = await prisma.todo.create({
    data: {
      task,
      userId: req.userId,
    },
  });

  res.status(201).json(todo);
});

// Update a todo by ID for the authenticated user
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { task, completed } = req.body;

  const updatedTodo = await prisma.todo.updateMany({
    where: {
      id: parseInt(id),
      userId: req.userId,
    },
    data: {
      task,
      completed: !!completed,
    },
  });

  res.status(201).json(updatedTodo);
});

// Delete a todo by ID for the authenticated user
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  const deleteTodo = await prisma.todo.deleteMany({
    where: {
      id: parseInt(id),
      userId: req.userId,
    },
  });

  res.status(204).send({ message: "Todo deleted" });
});

export default router;

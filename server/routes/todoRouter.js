import { Router } from "express";
import { auth } from "../helper/auth.js";
import * as todoRepo from "../repository/todoRepository.js";

const router = Router();

// GET /
router.get("/", async (req, res, next) => {
  try {
    const tasks = await todoRepo.getAll();
    res.status(200).json(tasks);
  } catch (err) {
    next(err);
  }
});

// POST /create
router.post("/create", auth, async (req, res, next) => {
  try {
    const { task } = req.body;

    if (!task || !task.description) {
      return res.status(400).json({ error: "Task is required" });
    }

    if (task.description.length < 3) {
      return res.status(400).json({ error: "Description too short" });
    }

    const created = await todoRepo.create(task.description);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

// DELETE /:id
router.delete("/:id", async (req, res, next) => {
  try {
    const removed = await todoRepo.remove(req.params.id);

    if (!removed) {
      return res.sendStatus(404);
    }

    return res.sendStatus(204);
  } catch (err) {
    next(err);
  }
});

export { router };
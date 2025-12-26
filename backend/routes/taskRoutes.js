import express from "express";
import {
  getTasks,
  createTaskHandler,
  updateTaskHandler,
  deleteTaskHandler,
} from "../controllers/taskController.js";

const router = express.Router();

router.get("/:userId", getTasks);
router.post("/:userId", createTaskHandler);
router.put("/:userId/:taskId", updateTaskHandler);
router.delete("/:userId/:taskId", deleteTaskHandler);

export default router;


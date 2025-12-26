import mongoose from "mongoose";
import { Task } from "../models/Task.js";

const formatTask = (task) => ({
  id: task._id.toString(),
  userId: task.userId.toString(),
  text: task.text,
  completed: task.completed,
  createdAt: task.createdAt,
  updatedAt: task.updatedAt,
});

export const getTasks = async (req, res) => {
  try {
    const userId = req.params.userId;
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    const tasks = await Task.find({ userId }).sort({ createdAt: -1 });
    res.json({ tasks: tasks.map(formatTask) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createTaskHandler = async (req, res) => {
  try {
    const userId = req.params.userId;
    const { text } = req.body;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    if (!text || !text.trim()) {
      return res.status(400).json({ error: "Task text is required" });
    }

    const newTask = await Task.create({
      userId,
      text: text.trim(),
      completed: false,
    });
    res.status(201).json({ task: formatTask(newTask) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateTaskHandler = async (req, res) => {
  try {
    const userId = req.params.userId;
    const taskId = req.params.taskId;
    const { text, completed } = req.body;

    if (!mongoose.Types.ObjectId.isValid(userId) || !mongoose.Types.ObjectId.isValid(taskId)) {
      return res.status(400).json({ error: "Invalid ID" });
    }

    const updates = {};
    if (text !== undefined) updates.text = text.trim();
    if (completed !== undefined) updates.completed = completed;

    const updatedTask = await Task.findOneAndUpdate(
      { _id: taskId, userId },
      { $set: updates },
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json({ task: formatTask(updatedTask) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteTaskHandler = async (req, res) => {
  try {
    const userId = req.params.userId;
    const taskId = req.params.taskId;

    if (!mongoose.Types.ObjectId.isValid(userId) || !mongoose.Types.ObjectId.isValid(taskId)) {
      return res.status(400).json({ error: "Invalid ID" });
    }

    const deleted = await Task.findOneAndDelete({ _id: taskId, userId });
    if (!deleted) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


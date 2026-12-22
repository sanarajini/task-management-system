const mongoose = require("mongoose");
const Task = require("../models/taskModel");

exports.createTask = async (req, res, next) => {
  try {
    if (!req.body.title || !req.body.title.trim()) return res.status(400).json({ message: "Task title is required" });
    const task = await Task.create(req.body);
    res.status(201).json({ message: "Task created successfully", task });
  } catch (err) { next(err); }
};
exports.getTasks = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.priority) filter.priority = req.query.priority;
    if (req.query.search) filter.title = { $regex: req.query.search, $options: "i" };
    const sort = req.query.sort === "latest" ? { createdAt: -1 } : req.query.sort === "oldest" ? { createdAt: 1 } : {};
    const tasks = await Task.find(filter).sort(sort);
    res.json({ count: tasks.length, tasks });
  } catch (err) { next(err); }
};
exports.getTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid task ID" });
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) { next(err); }
};
exports.updateTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid task ID" });
    const allowed = ["title", "description", "status", "priority", "dueDate"];
    const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    const task = await Task.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task updated successfully", task });
  } catch (err) { next(err); }
};
exports.deleteTask = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid task ID" });
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted successfully" });
  } catch (err) { next(err); }
};
exports.getStats = async (req, res, next) => {
  try {
    const [total, pending, inProgress, completed] = await Promise.all([
      Task.countDocuments(), Task.countDocuments({status:"Pending"}),
      Task.countDocuments({status:"In Progress"}), Task.countDocuments({status:"Completed"})
    ]);
    res.json({ total, pending, inProgress, completed });
  } catch (err) { next(err); }
};

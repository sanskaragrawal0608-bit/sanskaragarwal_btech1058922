const Task = require('../models/Task');

// @desc    Get tasks (Supports filtering by status)
// @route   GET /api/tasks OR /api/tasks?status=pending
// @access  Private
const getTasks = async (req, res) => {
  try {
    // Default filter: Only get tasks for the logged-in user
    const queryObj = { user: req.user.id };

    // If 'status' is provided in the URL (e.g., ?status=completed), add it to the filter
    if (req.query.status) {
      queryObj.status = req.query.status;
    }

    const tasks = await Task.find(queryObj);
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private
const createTask = async (req, res) => {
  if (!req.body.title) {
    return res.status(400).json({ message: 'Please add a title' });
  }

  try {
    const task = await Task.create({
      title: req.body.title,
      description: req.body.description,
      status: req.body.status || 'pending', // Default to pending if not sent
      due_date: req.body.due_date,
      user: req.user.id, // Associate task with the logged-in user
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a task (Status, Title, etc.)
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Check if the user owns this task
    // (req.user.id is a string, task.user is an ObjectId, so we convert strictly)
    if (task.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // Return the updated document
    );

    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Check ownership
    if (task.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await task.deleteOne();

    res.status(200).json({ id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};
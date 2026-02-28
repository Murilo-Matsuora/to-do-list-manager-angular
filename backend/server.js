const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/todo-app');

const taskSchema = new mongoose.Schema({
  priority: String,
  title: String,
  description: String,
  dueDate: Date,
  completed: Boolean
});

const Task = mongoose.model('Task', taskSchema);

// Get all tasks, optionally filtered by priority
app.get('/api/tasks', async (req, res) => {
  try {
    const filter = req.query.priority ? { priority: req.query.priority } : {};
    const tasks = await Task.find(filter);

    const mappedTasks = tasks.map(task => ({
      id: task._id.toString(),
      priority: task.priority,
      title: task.title,
      description: task.description,
      dueDate: task.dueDate? new Date(task.dueDate) : undefined,
      completed: task.completed
    }));

    res.json(mappedTasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create task
app.post('/api/tasks', async (req, res) => {
  const task = new Task(req.body);
  await task.save();
  res.json(task);
});

// Delete task
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update task
app.patch('/api/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    
    task.title = req.body.title || task.title;
    task.description = req.body.description || task.description;
    task.priority = req.body.priority || task.priority;
    task.dueDate = req.body.dueDate || task.dueDate;
    task.completed = req.body.completed !== undefined ? req.body.completed : task.completed;
    
    await task.save();
    
    const response = {
      id: task._id.toString(),
      title: task.title,
      description: task.description,
      priority: task.priority,
      dueDate: task.dueDate,
      completed: task.completed
    };
    
    res.json(response);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, () => console.log('Server running on port 3000'));
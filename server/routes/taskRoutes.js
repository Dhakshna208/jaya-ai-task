const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const { decomposeTask, analyzeDay, parseNaturalLanguageTask } = require('../utils/aiHelper');

// Get all tasks
router.get('/', async (req, res) => {
    try {
        const tasks = await Task.find({}).sort({ createdAt: -1 });
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
// Create task
router.post('/', async (req, res) => {
    const task = new Task({
        userId: req.body.userId || '659695d7f1c1a23b4c5d6e7f',
        title: req.body.title,
        description: req.body.description,
        priority: req.body.priority || 'medium',
        dueDate: req.body.dueDate,
        tags: req.body.tags
    });

    try {
        const newTask = await task.save();
        res.status(201).json(newTask);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// AI Decompose Task
router.post('/:id/decompose', async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ message: 'Task not found' });

        const subtasks = await decomposeTask(task.title);
        task.subTasks = subtasks.map(title => ({ title, completed: false }));
        task.isAiGenerated = true;

        await task.save();
        res.json(task);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Update task (Status or other fields)
router.put('/:id', async (req, res) => {
    try {
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true }
        );
        if (!updatedTask) return res.status(404).json({ message: 'Task not found' });
        res.json(updatedTask);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Delete task
router.delete('/:id', async (req, res) => {
    try {
        const deletedTask = await Task.findByIdAndDelete(req.params.id);
        if (!deletedTask) return res.status(404).json({ message: 'Task not found' });
        res.json({ message: 'Task deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// AI Analyze Day Strategy
router.post('/analyze', async (req, res) => {
    try {
        const tasks = req.body.tasks;
        if (!tasks || tasks.length === 0) return res.status(400).json({ message: 'No tasks to analyze' });

        const insight = await analyzeDay(tasks);
        res.json({ insight });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// AI Quick Parse Task
router.post('/parse', async (req, res) => {
    try {
        const { text } = req.body;
        if (!text) return res.status(400).json({ message: 'No text provided' });

        const extracted = await parseNaturalLanguageTask(text);
        res.json(extracted);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;

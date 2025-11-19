const express = require('express');
const { getAllTasks, addTask, deleteTask, updateTask } = require('../controllers/taskController');
const router = express.Router();

router.get('/all', getAllTasks);
router.post('/add', addTask);
router.put('/update', updateTask);
router.delete('/delete/:taskId', deleteTask);

module.exports = router;
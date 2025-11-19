const pool = require('../models/db');

exports.getAllTasks = async (req, res) => {
  const data = await pool.query('SELECT * FROM Tasks');
  if (!data) {
    return res.status(204).json({ message: "No data"});
  }
   res.json({results: data[0]})
};

exports.addTask = async (req, res) => {
  const { name, email, description, status } = req.body;
  const data = await pool.query('INSERT INTO tasks (name,email,description,status) VALUES (?, ?, ?, ?)', [name, email, description, status]);
  if (!data) {
    return res.status(400).json({ message: "went wrong"});
  }
  console.log(data)
   res.json({message: `task is created`})
};

exports.updateTask = async (req, res) => {
  const {status, email} = req.body
  const data = await pool.query('UPDATE tasks SET status = ? where email = ?', [status, email]);
  if (!data) {
    return res.status(400).json({ message: "went wrong"});
  }
   res.json({message: "updated successfully", result: data})
};

exports.deleteTask = async (req, res) => {
  const {taskId} = req.params
  const data = await pool.query('DELETE FROM tasks where id = ?', [parseInt(taskId)]);
  if (!data) {
    return res.status(400).json({ message: "went wrong"});
  }
   res.json({message: "deleted successfully", result: data})
};
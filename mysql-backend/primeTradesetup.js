const pool = require('./models/db');

const initTables = async () => {
  await pool.query(`CREATE TABLE IF NOT EXISTS Users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(60) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(100) NOT NULL,
    address VARCHAR(400),
    role ENUM('admin', 'user', 'owner') NOT NULL
  )`);

  await pool.query(`CREATE TABLE IF NOT EXISTS Tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(60) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    description VARCHAR(400),
    status ENUM('inprogress', 'completed', 'yet to start') NOT NULL
  )`);

  console.log('Tables initialized');
};

initTables();



/*
instructions:
Start MySQL Server Make sure your MySQL server is running locally or remotely.

Create a Database You can do this via MySQL CLI or a GUI like phpMyAdmin or MySQL Workbench:

option1: 
sql
CREATE DATABASE store_ratings;
Run init.sql to Create Tables You can execute the SQL file using the MySQL CLI:

bash
mysql -u root -p store_ratings < init.sql
Or copy-paste the contents of init.sql into your MySQL GUI and run i

option2:
in terminal, run "node setup"

*/
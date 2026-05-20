CREATE DATABASE student_tasks;

USE student_tasks;

CREATE TABLE users(

id INT AUTO_INCREMENT PRIMARY KEY,

name VARCHAR(100),

email VARCHAR(100) UNIQUE,

password VARCHAR(255)

);


CREATE TABLE tasks(

id INT AUTO_INCREMENT PRIMARY KEY,

user_id INT,

task_name VARCHAR(255),

priority VARCHAR(20),

due_date DATE,

status VARCHAR(20),

FOREIGN KEY(user_id)
REFERENCES users(id)

);
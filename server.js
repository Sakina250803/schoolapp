// --------------------- server.js ---------------------
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',       // your XAMPP MySQL password
  database: 'school_management'
});

db.connect(err => {
  if (err) console.error('DB connection error:', err);
  else console.log('Connected to MySQL DB');
});

// --------------------- Students ---------------------

// Get all students
app.get('/api/students', (req, res) => {
  db.query('SELECT * FROM students', (err, results) => {
    if(err) return res.status(500).json(err);
    res.json(results);
  });
});

// Get student by ID
app.get('/api/students/:id', (req, res) => {
  db.query('SELECT * FROM students WHERE id=?', [req.params.id], (err, result) => {
    if(err) return res.status(500).json(err);
    res.json(result[0]);
  });
});

// Add student
app.post('/api/students', (req, res) => {
  const { name, email, phone, course_id } = req.body;
  db.query(
    'INSERT INTO students (name,email,phone,course_id) VALUES (?,?,?,?)',
    [name, email, phone, course_id],
    (err, result) => {
      if(err) return res.status(500).json(err);
      res.json({ message: 'Student added', id: result.insertId });
    }
  );
});

// Update student
app.put('/api/students/:id', (req, res) => {
  const { name, email, phone, course_id } = req.body;
  db.query(
    'UPDATE students SET name=?, email=?, phone=?, course_id=? WHERE id=?',
    [name, email, phone, course_id, req.params.id],
    (err) => {
      if(err) return res.status(500).json(err);
      res.json({ message: 'Student updated' });
    }
  );
});

// Delete student
app.delete('/api/students/:id', (req, res) => {
  db.query('DELETE FROM students WHERE id=?', [req.params.id], (err) => {
    if(err) return res.status(500).json(err);
    res.json({ message: 'Student deleted' });
  });
});

// Search students by name
app.get('/api/students/search/:name', (req,res) => {
  const searchTerm = `%${req.params.name}%`;
  db.query('SELECT * FROM students WHERE name LIKE ?', [searchTerm], (err, results) => {
    if(err) return res.status(500).json(err);
    res.json(results);
  });
});

// --------------------- Teachers ---------------------

app.get('/api/teachers', (req,res) => {
  db.query('SELECT * FROM teachers', (err, results) => {
    if(err) return res.status(500).json(err);
    res.json(results);
  });
});

app.get('/api/teachers/:id', (req,res) => {
  db.query('SELECT * FROM teachers WHERE id=?', [req.params.id], (err,result) => {
    if(err) return res.status(500).json(err);
    res.json(result[0]);
  });
});

app.post('/api/teachers', (req,res) => {
  const { name, email, subject } = req.body;
  db.query('INSERT INTO teachers (name,email,subject) VALUES (?,?,?)', [name,email,subject], (err,result) => {
    if(err) return res.status(500).json(err);
    res.json({ message:'Teacher added', id: result.insertId });
  });
});

app.put('/api/teachers/:id', (req,res) => {
  const { name, email, subject } = req.body;
  db.query('UPDATE teachers SET name=?,email=?,subject=? WHERE id=?', [name,email,subject,req.params.id], (err) => {
    if(err) return res.status(500).json(err);
    res.json({ message:'Teacher updated' });
  });
});

app.delete('/api/teachers/:id', (req,res) => {
  db.query('DELETE FROM teachers WHERE id=?', [req.params.id], (err) => {
    if(err) return res.status(500).json(err);
    res.json({ message:'Teacher deleted' });
  });
});

// --------------------- Courses ---------------------

app.get('/api/courses', (req,res) => {
  db.query('SELECT * FROM courses', (err, results) => {
    if(err) return res.status(500).json(err);
    res.json(results);
  });
});

app.get('/api/courses/:id', (req,res) => {
  db.query('SELECT * FROM courses WHERE id=?', [req.params.id], (err,result) => {
    if(err) return res.status(500).json(err);
    res.json(result[0]);
  });
});

app.post('/api/courses', (req,res) => {
  const { name, duration } = req.body;
  db.query('INSERT INTO courses (name,duration) VALUES (?,?)', [name,duration], (err,result) => {
    if(err) return res.status(500).json(err);
    res.json({ message:'Course added', id: result.insertId });
  });
});

app.put('/api/courses/:id', (req,res) => {
  const { name, duration } = req.body;
  db.query('UPDATE courses SET name=?,duration=? WHERE id=?', [name,duration,req.params.id], (err) => {
    if(err) return res.status(500).json(err);
    res.json({ message:'Course updated' });
  });
});

app.delete('/api/courses/:id', (req,res) => {
  db.query('DELETE FROM courses WHERE id=?', [req.params.id], (err) => {
    if(err) return res.status(500).json(err);
    res.json({ message:'Course deleted' });
  });
});

// --------------------- Marksheets ---------------------

app.get('/api/marksheets', (req,res) => {
  db.query('SELECT * FROM marksheets', (err, results) => {
    if(err) return res.status(500).json(err);
    res.json(results);
  });
});

app.get('/api/marksheets/:id', (req,res) => {
  db.query('SELECT * FROM marksheets WHERE id=?', [req.params.id], (err,result) => {
    if(err) return res.status(500).json(err);
    res.json(result[0]);
  });
});

app.post('/api/marksheets', (req,res) => {
  const { student_id, course_id, marks } = req.body;
  db.query('INSERT INTO marksheets (student_id,course_id,marks) VALUES (?,?,?)', [student_id,course_id,marks], (err,result) => {
    if(err) return res.status(500).json(err);
    res.json({ message:'Marksheet added', id: result.insertId });
  });
});

app.put('/api/marksheets/:id', (req,res) => {
  const { student_id, course_id, marks } = req.body;
  db.query('UPDATE marksheets SET student_id=?,course_id=?,marks=? WHERE id=?', [student_id,course_id,marks,req.params.id], (err) => {
    if(err) return res.status(500).json(err);
    res.json({ message:'Marksheet updated' });
  });
});

app.delete('/api/marksheets/:id', (req,res) => {
  db.query('DELETE FROM marksheets WHERE id=?', [req.params.id], (err) => {
    if(err) return res.status(500).json(err);
    res.json({ message:'Marksheet deleted' });
  });
});

// --------------------- Fetch All Data ---------------------

app.get('/api/all', (req, res) => {
  const studentsQuery = 'SELECT * FROM students';
  const teachersQuery = 'SELECT * FROM teachers';
  const coursesQuery = 'SELECT * FROM courses';
  const marksheetsQuery = 'SELECT * FROM marksheets';

  Promise.all([
    new Promise((resolve, reject) => db.query(studentsQuery, (err, results) => err ? reject(err) : resolve(results))),
    new Promise((resolve, reject) => db.query(teachersQuery, (err, results) => err ? reject(err) : resolve(results))),
    new Promise((resolve, reject) => db.query(coursesQuery, (err, results) => err ? reject(err) : resolve(results))),
    new Promise((resolve, reject) => db.query(marksheetsQuery, (err, results) => err ? reject(err) : resolve(results))),
  ])
  .then(([students, teachers, courses, marksheets]) => {
    res.json({ students, teachers, courses, marksheets });
  })
  .catch(err => res.status(500).json({ error: err }));
});

// --------------------- Start Server ---------------------
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

// 8. Simple CRUD API
// Create a Student API using an array.
// Implement:
//   GET /students 
//   POST /students 
//   DELETE /students/:id 

let students = [
  { id: 1, name: 'Negaso' },
  { id: 2, name: 'Milkias' }
];

const getStudents = (req, res) => {
  res.json(students);
};

const createStudent = (req, res) => {
  const newStudent = { id: students.length + 1, name: req.body.name };
  students.push(newStudent);
  res.json(newStudent);
};

const deleteStudent = (req, res) => {
  students = students.filter(s => s.id !== Number(req.params.id));
  res.json({ message: 'Student deleted' });
};

module.exports = { getStudents, createStudent, deleteStudent };
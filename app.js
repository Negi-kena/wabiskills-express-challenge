// WabiSkills 8th Round – Express.js Challenge

// 1. Project Setup
// Create a server that runs on port 3000.

const express = require('express');
const app = express();
const PORT = 3000;

const logger = require('./middleware/logger');
const studentRoutes = require('./routes/studentRoutes');
const bookRoutes = require('./routes/bookRoutes');

app.use(express.json());
app.use(logger);


// 2. Basic Route
// Create a route (/) that returns the following message:
// Welcome to WabiSkills Express.js Course

app.get('/', (req, res) => {
  res.send('Welcome to WabiSkills Express.js Course');
});


// 3. Multiple Routes
//Create the following routes:
//   /about 
//   /contact 
//   /services 
// Each route should return a different message.

app.get('/about', (req, res) => {
  res.send('This is the About page.');
});

app.get('/contact', (req, res) => {
  res.send('This is the Contact page.');
});

app.get('/services', (req, res) => {
  res.send('This is the Services page.');
});


//4. Route Parameters
//  Create a route:
//   /student/:id
//  When a user visits /student/101, the server should return: Student ID: 101

app.get('/student/:id', (req, res) => {
  res.send(`Student ID: ${req.params.id}`);
});


// 5. Query Parameters
// Create a route:
//    /add?a=15&b=25
// Return the sum as JSON.
// Example output:
//    {
//       "result": 40
//    }

app.get('/add', (req, res) => {
  const a = Number(req.query.a);
  const b = Number(req.query.b);
  res.json({ result: a + b });
});


// 6. POST Request 
// Create a POST route:
//   /register
// Accept the following JSON:
//   {
//      "name": "Abel",
//      "email": "abel@example.com"
//   }
//  Return a success message along with the submitted data.

app.post('/register', (req, res) => {
  const { name, email } = req.body;
  res.json({
    message: 'Registration successful',
    data: { name, email }
  });
});

// 8 & 10. Mounted route files

app.use('/students', studentRoutes);
app.use('/books', bookRoutes);



// 9. Error Handling 
// Create a custom 404 Not Found route that returns:
//   {
//      "message": "Page Not Found"
//   }
// with the appropriate HTTP status code.

app.use((req, res) => {
  res.status(404).json({ message: 'Page Not Found' }); // Must stay last
});


// Start the Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


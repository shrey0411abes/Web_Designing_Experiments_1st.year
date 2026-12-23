// const express = require('express');
// const fs = require('fs');
// const path = require('path');          // ← add this
// const app = express();
// const PORT = 3000;

// function sendHTML(file, res) {
//   fs.readFile(path.join(__dirname, file), 'utf8', (err, data) => {  // ← fix here
//     if (err) return res.status(500).send('Error reading HTML file');
//     res.type('html').send(data);
//   });
// }

// app.get('/',        (req, res) => sendHTML('index.html',   res));
// app.get('/about',   (req, res) => sendHTML('about.html',   res));
// app.get('/contact', (req, res) => sendHTML('contact.html', res));

// app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

const express = require('express');

const app = express();

const PORT = 3000;

//Middleware

app.use(express.json());

//In-memory data

let students = [
  {
    id: 1,
    name: "Rahul",
    course: "B.Tech",
    branch: "IT"
  }
];


app.get('/student', (req , res) =>{
  res.json(students);
});


















//Start server
app.listen(PORT, () => {

  console.log(
    `Server running on https://localhost:${PORT}`
  );
});
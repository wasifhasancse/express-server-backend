// const express = require('express')
// const app = express()
// const port = process.env.PORT || 8000

// app.get('/', (req, res) => {
//   res.send('hello')
// })

// app.listen(port, () => {
//   console.log("Server is running");
// })

const express = require("express");
const app = express();
const cors = require('cors')
const port = process.env.PORT || 8000;

// middleware
app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
  res.send("npm i -g nodemon, npm i cors");
});


app.get("/result", (req, res) => {
  res.send("run: nodemon index.js");
});

const users = [
  {
    id: 1,
    name: "Mobile",
    email: "a@gmail.com",
    bio: "lorem post successfullypost successfully",
  },
  {
    id: 2,
    name: "Mobile",
    email: "a@gmail.com",
    bio: "lorem post successfullypost successfully",
  },
];

app.get("/users", (req, res) => {
  res.send(users);
});

app.post('/users', (req, res) => {
  console.log('post successfully', req.body);
  const newUser = req.body
  newUser.id = users.length + 1
  users.push(newUser)
  res.send({success: true, message:'post is running'})
})


app.get('/post', (req, res) => {
  res.send([
    { id: 1, title: "Tom" },
    { id: 2, title: "Tim" },
    { id: 3, title: "Lap" },
  ]);
})

app.listen(port, () => {
  console.log(`Server is running pn prot ${port}`);
});

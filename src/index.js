// import express from "express";
// import cors from "cors";

// const app = express();
// app.use(express.json())
// app.use(cors())
// const PORT = 5000

// // Dummy data
// let users = [
//     { id: 1, name: "ucup"},
//     { id: 2, name: "kucup"},
// ]

// app.get('/', (req, res) => {
//     res.json({ message: "halo", id : 2})
// })

// // GET Method
// app.get("/users", (req, res) => {
//     res.json(users);
// })

// app.post('/users', (req, res) => {
//     const data = req.body;

//     users.push(data)
// })

// // POST Method
// app.post("/users", (req, res) => {
//     const { name } = req.body;
//     const newUsers = { id: users.length + 1, name: name };
//     users.push(newUsers);
//     res.status(201).json(newUsers)
// })

// // app.get("/apasioh", (req, res) => {
// //     res.send("Welcome my server......");
// // })

// app.listen(PORT, () => console.log(
//     `Server running on http://localhost:${PORT}`
// ));
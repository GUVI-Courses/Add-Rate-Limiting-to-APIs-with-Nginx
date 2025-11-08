const express = require("express");
const morgan = require("morgan");
const bodyParser = require("body-parser");

const app = express();

app.use(morgan("dev"));
app.use(bodyParser.json());

let users = [{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }];
let posts = [{ id: 1, title: "First Post" }, { id: 2, title: "Second Post" }];
let comments = [{ id: 1, text: "Nice!" }, { id: 2, text: "Thanks!" }];

app.get("/api/users", (req, res) => res.json(users));
app.get("/api/posts", (req, res) => res.json(posts));
app.get("/api/comments", (req, res) => res.json(comments));

app.post("/api/users", (req, res) => {
    const newUser = { id: users.length + 1, name: req.body.name };
    users.push(newUser);
    res.status(201).json(newUser);
});


app.listen(3000, () => console.log("Server running on http://localhost:3000"));


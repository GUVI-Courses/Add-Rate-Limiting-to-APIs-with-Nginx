const express = require("express");
const app = express();
app.get("/api/test", (req, res) => {
    console.log("Server 2 received request");
    res.send("Hello from Server 2");
});

app.listen(3001, () => console.log("server running on 3001"));
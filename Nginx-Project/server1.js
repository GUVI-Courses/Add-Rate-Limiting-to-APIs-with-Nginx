const express = require("express");
const app = express();
app.get("/api/test", (req, res) => {
    console.log("Server 1 received request");
    res.send("Hello from Server 1");
});

app.listen(3000, () => console.log("server running on 3000"));
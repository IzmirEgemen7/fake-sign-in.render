const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Fake Test Sign-in/Create is running!");
});

app.listen(process.env.PORT || 3000);

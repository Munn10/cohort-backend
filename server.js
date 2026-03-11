const express = require("express");
const app = express();

const port = 3003;

app.get("/", (req, res) => {
  res.send("Welcome to Express Basic Server......");
});

app.get("/about", (req, res) => {
  res.send("Welcome to about page!!");
});

app.get("/contact", (req, res) => {
  res.send("<h2>Welcome to Contact page</h2>");
});

app.listen(port, () => {
  console.log(`Server running at port -- http//localhost:${port}`);
});

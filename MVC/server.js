const express = require("express");
const fs = require("fs");
const path = require("path");
const router = require("./routers/Users/userRoutes");
const prouter = require("./routers/Posts/postRoutes");
const app = express();

app.use(express.json());

app.use("/users", router);
app.use("/posts", prouter);

app.listen(3000, () => {
  console.log("server is running");
});

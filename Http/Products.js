const http = require("http");
const path = require("path");
const fs = require("fs");

const dataPath = path.join(__dirname, "db.json");

const server = http.createServer((req, res) => {
  if (req.url == "/" && req.method == "GET") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.write("HELLO WELCOME!!!");
    res.write("WANT TO CHECK PRODUCTS DATA???");
    res.write("click here");
    res.write('<a href="/products">Products</a>');
    res.end();
  } else if (req.url == "/products" && req.method == "GET") {
    fs.readFile(dataPath, "utf-8", (err, data) => {
      if (err) throw err;
      res.end(data);
    });
  } else {
    res.end("else");
  }
});

server.listen(3000, () => {
  console.log("server is running on port --> ", "http://localhost:3000");
});

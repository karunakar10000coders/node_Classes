const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url == "/get" && req.method == "GET") {
    res.end("GET");
  } else if (req.url == "/post" && req.method == "POST") {
    res.end("POST");
  } else if (req.url == "/patch" && req.method == "PATCH") {
    res.end("PATCH");
  } else if (req.url == "/put" && req.method == "PUT") {
    res.end("PUT");
  } else if (req.url == "/delete" && req.method == "DELETE") {
    res.end("DELETE");
  } else {
    res.end("else page");
  }
});
server.listen(3000);

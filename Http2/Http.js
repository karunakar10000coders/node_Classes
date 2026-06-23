const http = require("http");
const fs = require("fs");
const path = require("path");
const PORT = 3000;

const dataFile = path.join(__dirname, "db.json");

const server = http.createServer((req, res) => {
  if (req.url == "/" && req.method == "POST") {
    let body = "";
    req.on("data", (chunk) => {
      body = body + chunk.toString();
    });

    req.on("end", () => {
      fs.readFile(dataFile, "utf-8", (err, data) => {
        console.log("data", data);
        if (err) throw err;
        const jsonArray = JSON.parse(data); //[{}]
        console.log("parsedjsonarray", jsonArray);
        const incomingBody = JSON.parse(body); //{}
        console.log("incom", incomingBody);
        jsonArray.push(incomingBody); //[{},{}]
        console.log("final array", jsonArray);
        fs.writeFileSync(dataFile, JSON.stringify(jsonArray));
        res.end("data added successfully");
      });
    });
  } else if (req.url == "/" && req.method == "GET") {
    const data = fs.readFileSync(dataFile, "utf-8");
    res.end(data);
  } else {
    res.end("hello");
  }
});
server.listen(PORT, () => {
  console.log(`server is running on port --> http://localhost:${PORT}`);
});

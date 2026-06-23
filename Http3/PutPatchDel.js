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

    // mvc, -> model view controller

    req.on("end", () => {
      fs.readFile(dataFile, "utf-8", (err, data) => {
        console.log("data", data);
        if (err) throw err;
        const jsonArray = JSON.parse(data); //[{}]
        console.log("parsedjsonarray", jsonArray);
        const incomingBody = JSON.parse(body); //{}
        console.log("incom", incomingBody);
        const id = jsonArray.length + 1;
        jsonArray.push({ id, ...incomingBody }); //[{},{}]
        console.log("final array", jsonArray);
        fs.writeFileSync(dataFile, JSON.stringify(jsonArray));
        res.end("data added successfully");
      });
    });
  } else if (req.url == "/" && req.method == "GET") {
    const data = fs.readFileSync(dataFile, "utf-8");
    res.end(data);
  } else if (req.url.startsWith("/") && req.method == "PUT") {
    let body = "";
    req.on("data", (chunk) => {
      body = body + chunk.toString();
    });

    req.on("end", () => {
      fs.readFile(dataFile, "utf-8", (err, data) => {
        if (err) throw err;
        const jsonArray = JSON.parse(data);
        const incomingBody = JSON.parse(body);
        const id = parseInt(req.url.split("/")[1]);
        const matchedId = jsonArray.findIndex((user) => user.id == id);
        jsonArray[matchedId] = { id, ...incomingBody };
        fs.writeFileSync(dataFile, JSON.stringify(jsonArray));
        res.end("data added successfully");
      });
    });
  } else if (req.url.startsWith("/") && req.method == "PATCH") {
    let body = "";
    req.on("data", (chunk) => {
      body = body + chunk.toString();
    });

    req.on("end", () => {
      fs.readFile(dataFile, "utf-8", (err, data) => {
        if (err) throw err;
        const jsonArray = JSON.parse(data);
        const incomingBody = JSON.parse(body);
        const id = parseInt(req.url.split("/")[1]);
        const matchedId = jsonArray.findIndex((user) => user.id == id);
        jsonArray[matchedId] = { ...jsonArray[matchedId], ...incomingBody };
        fs.writeFileSync(dataFile, JSON.stringify(jsonArray));
        res.end("updated added successfully");
      });
    });
  } else if (req.url.startsWith("/") && req.method == "DELETE") {
    fs.readFile(dataFile, "utf-8", (err, data) => {
      if (err) throw err;
      const jsonArray = JSON.parse(data);
      const id = parseInt(req.url.split("/")[1]);
      const filteredArray = jsonArray.filter((user) => user.id != id);
      fs.writeFileSync(dataFile, JSON.stringify(filteredArray));
      res.end("deleted successfully");
    });
  } else if (req.url.startsWith("/") && req.method == "GET") {
    const data = fs.readFileSync(dataFile, "utf-8");
    const jsonArray = JSON.parse(data);
    const id = parseInt(req.url.split("/")[1]);
    const matchedObj = jsonArray.find((user) => user.id == id);
    if (matchedObj) {
      res.end(JSON.stringify(matchedObj));
    } else {
      res.end("no data avaiable");
    }
  } else {
    res.end("invalid req...");
  }
});
server.listen(PORT, () => {
  console.log(`server is running on port --> http://localhost:${PORT}`);
});

const path = require("path");
const fs = require("fs");
const filePath = path.join(__dirname, "../../", "posts.json");
exports.postModel = () => {
  const data = fs.readFileSync(filePath, "utf-8");
  return data;
};

const fs = require("fs");
const path = require("path");

// fs.mkdir("FS/minnie", { recursive: true }, (err, pa) => {
//   console.log(pa);
// });

// const newObj = {
//   name: "Joe",
// };
//rename()

// const str = "Asdasd";
const filePath = path.join(path.dirname(__dirname), "FS", "jennie");

// fs.rm(filePath, { recursive: true }, () => {
//   console.log("deleted");
// });

fs.rmdir(filePath, { recursive: true }, () => {
  console.log(filePath);
  console.log("deleted");
});

// fs.readdir(filePath, (err, files) => {
//   files.forEach((file, index) => {
//     console.log(file, "-->", index);
//   });
// });
// fs.stat(filePath, (err, stats) => {
//   console.log(stats.isDirectory());
//   console.log(stats.isFile());
// });

// fs.rename(filePath, "karunakar", (err) => {
//   if (err) throw err;
//   console.log("renamed");
// });
// if (fs.existsSync(filePath)) {
//   console.log("exist");
// } else {
//   console.log("not exist");
// }

// fs.unlink(filePath, (err) => {
//   if (err) throw err;
//   console.log("file delected");
// });

// fs.appendFile(filePath, str, (err) => {
//   if (err) throw err;
//   console.log("upate");
// });

// fs.readFile(filePath, "utf-8", (err, data) => {
//   if (err) throw err;
//   const parsedArr = JSON.parse(data);
//   parsedArr.push(newObj);
//   console.log(parsedArr);
//   const strObj = JSON.stringify(parsedArr);
//   fs.writeFile(filePath, strObj, (err) => {
//     if (err) throw err;
//     console.log("file saved");
//   });
// });

// modules :- {
//     es modules --> import, export ecma script
//     cjs module => common js ==> require() ==> import
//     module.export
// }
// const ch = require("chalk");

import ch from "chalk";
import { sumOfNumbers } from "./common.js";
import path from "path";

console.log(ch.blue("Hello world"));
console.log(ch.red("Hello", ch.underline.bgBlue("world") + "!"));
const res = sumOfNumbers(100);
console.log(res);

const filepath = path.isAbsolute("./index.txt");
console.log(filepath); //true

const express = require("express");
const { getPosts } = require("../../controllers/Postcontroller/postcontroller");

const prouter = express.Router();

prouter.get("/", getPosts);

module.exports = prouter;

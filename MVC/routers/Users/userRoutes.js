const express = require("express");
const { getUsers } = require("../../controllers/userController/userController");

const router = express.Router();

router.get("/", getUsers);

module.exports = router;

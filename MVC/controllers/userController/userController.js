const { userModel } = require("../../models/usermodel/userModel");

exports.getUsers = (req, res) => {
  res.send(userModel());
};

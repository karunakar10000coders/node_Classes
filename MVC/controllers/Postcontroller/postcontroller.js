const { postModel } = require("../../models/postModel/postModel");

exports.getPosts = (req, res) => {
  res.send(postModel());
};

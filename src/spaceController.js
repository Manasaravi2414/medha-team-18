const Space = require("../models/Space");

exports.createSpace = async (req, res) => {
  const space = await Space.create({
    ...req.body,
    image: req.file.filename
  });

  res.json(space);
};

exports.getSpaces = async (req, res) => {
  const { location, purpose } = req.query;

  let filter = {};

  if (location) filter.location = location;
  if (purpose) filter.purpose = purpose;

  const spaces = await Space.find(filter);

  res.json(spaces);
};

exports.getSpaceById = async (req, res) => {
  const space = await Space.findById(req.params.id);
  res.json(space);
};
const Space = require("../models/Space");

// ✅ CREATE
exports.createSpace = async (req, res) => {
  try {
    const space = new Space({
      ...req.body,
      image: req.file?.filename
    });

    await space.save();
    res.json(space);
  } catch (err) {
    res.status(500).json({ message: "Error creating space" });
  }
};

// ✅ GET ALL
exports.getSpaces = async (req, res) => {
  try {
    const spaces = await Space.find();
    res.json(spaces);
  } catch (err) {
    res.status(500).json({ message: "Error fetching spaces" });
  }
};

// ✅ GET BY ID
exports.getSpaceById = async (req, res) => {
  try {
    const space = await Space.findById(req.params.id);
    res.json(space);
  } catch (err) {
    res.status(500).json({ message: "Error fetching space" });
  }
};
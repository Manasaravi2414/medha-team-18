const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const {
  createSpace,
  getSpaces,
  getSpaceById
} = require("../controllers/spaceController");

router.post("/", upload.single("image"), createSpace);
router.get("/", getSpaces);
router.get("/:id", getSpaceById);

module.exports = router;
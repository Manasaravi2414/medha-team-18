const express = require("express");
const router = express.Router();

const {
  createSpace,
  getSpaces,
  getSpaceById
} = require("../controllers/spaceController");

const upload = require("../middleware/upload");

router.post("/", upload.single("image"), createSpace);
router.get("/", getSpaces);   
router.get("/:id", getSpaceById);


module.exports = router;
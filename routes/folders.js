const express = require("express");
const auth = require("../middleware/auth");
const {
  getFolders,
  createFolder,
  updateFolder,
  deleteFolder,
} = require("../controllers/foldercontroller");

const router = express.Router();
router.use(auth);

router.route("/").get(getFolders).post(createFolder);
router.route("/:id").put(updateFolder).delete(deleteFolder);

module.exports = router;
const express = require("express");
const auth = require("../middleware/auth");
const { register, login, getMe } = require("../controllers/authcontroller");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", auth, getMe);

module.exports = router;
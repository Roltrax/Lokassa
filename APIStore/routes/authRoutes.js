const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

// ruta registro
router.post("/register", authController.register);

// ruta login
router.post("/login", authController.login);

module.exports = router;
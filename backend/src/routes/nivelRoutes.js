const express = require("express");
const router = express.Router();
const { getNiveles } = require("../controllers/nivelController");

router.get("/", getNiveles);

module.exports = router;
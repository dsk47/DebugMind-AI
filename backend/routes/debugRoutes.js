const express = require("express");
const router = express.Router();

const { analyzeCode } = require("../controllers/debugController");

router.post("/debug", analyzeCode);

module.exports = router;
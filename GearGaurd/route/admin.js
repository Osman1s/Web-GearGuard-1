const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");

router.post("/repair/:id", adminController.repairItem);

module.exports = router;

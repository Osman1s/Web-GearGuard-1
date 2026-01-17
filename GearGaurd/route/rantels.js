const express = require("express");
const router = express.Router();
const rentalController = require("../controllers/rentalController");

router.post("/checkout", rentalController.checkoutItem);
router.post("/return", rentalController.returnItem);
router.get("/history/:username", rentalController.getHistory);

module.exports = router;

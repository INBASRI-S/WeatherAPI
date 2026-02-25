const express = require("express");
const router = express.Router();
const controller = require("../controllers/weather.controller");
const Weather = require("../models/weather.model");
router.get("/date", controller.getWeatherByDate);
router.get("/month", controller.getWeatherByMonth);
router.get("/stats/:year", controller.getMonthlyStats);
router.get("/count", async (req, res) => {
  try {
    const count = await Weather.countDocuments();
    res.status(200).json({ totalRecords: count });
  } catch (error) {
    console.error("Error counting documents:", error);
    res.status(500).json({ message: "Server Error" });
  }
});
router.get("/all", async (req, res) => {
  try {
    const data = await Weather.find();
    res.status(200).json(data);
  } catch (error) {
    console.error("Error fetching data:", error);
    res.status(500).json({ message: "Server Error" });
  }
});
module.exports = router;
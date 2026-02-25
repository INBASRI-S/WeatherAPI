const Weather = require("../models/weather.model");
const weatherService = require("../services/weather.service");
exports.getWeatherByDate = async (req, res) => {
  try {
    const { date } = req.query;
    if (!date) {
      return res.status(400).json({ message: "Date query is required" });
    }
    const start = new Date(date);
    const end = new Date(date);
    end.setDate(end.getDate() + 1);
    const weather = await Weather.findOne({
      date: { $gte: start, $lt: end }
    });
    if (!weather) {
      return res.status(404).json({ message: "No data found for this date" });
    }
    res.status(200).json(weather);
  } catch (error) {
    console.error("Error in getWeatherByDate:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.getWeatherByMonth = async (req, res) => {
  try {
    const data = await weatherService.getByMonth(req.query.month);
    res.status(200).json(data);
  } catch (err) {
    console.error("Error in getWeatherByMonth:", err);
    res.status(500).json({ error: err.message });
  }
};
exports.getMonthlyStats = async (req, res) => {
  try {
    const data = await weatherService.getMonthlyStats(req.params.year);
    res.status(200).json(data);
  } catch (err) {
    console.error("Error in getMonthlyStats:", err);
    res.status(500).json({ error: err.message });
  }
};
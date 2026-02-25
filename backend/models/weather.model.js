const mongoose = require("mongoose");
const weatherSchema = new mongoose.Schema({
  date: Date,
  year: Number,
  month: Number,
  day: Number,
  temperature: Number,
  humidity: Number,
  pressure: Number,
  heatIndex: Number,
  weatherCondition: String
});
module.exports = mongoose.model("Weather", weatherSchema);
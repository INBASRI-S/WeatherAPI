const mongoose = require("mongoose");
const fs = require("fs");
const csv = require("csv-parser");
require("dotenv").config();
const connectDB = require("./config/db");
const Weather = require("./models/weather.model");
connectDB();
const results = [];
const path = require("path");
fs.createReadStream(
  path.join(__dirname, "data", "delhi_weather_20years.csv")
)
  .pipe(csv())
  .on("data", (data) => {
    const rawDate = data.datetime_utc;
    if (!rawDate) return;
    const year = parseInt(rawDate.substring(0, 4));
    const month = parseInt(rawDate.substring(4, 6));
    const day = parseInt(rawDate.substring(6, 8));
    const hour = rawDate.substring(9, 11);
    const formattedDate = new Date(`${year}-${month}-${day}T${hour}:00:00Z`);
    results.push({
      date: formattedDate,
      year: year,
      month: month,
      day: day,
      temperature: parseFloat(data._tempm) || null,
      humidity: parseFloat(data._hum) || null,
      pressure: parseFloat(data._pressurem) || null,
      heatIndex: parseFloat(data._heatindexm) || null,
      weatherCondition: data._conds || null
    });
  })
  .on("end", async () => {
    try {
      await Weather.deleteMany({});
      await Weather.insertMany(results);
      console.log("CSV Data Uploaded Successfully");
      console.log("Total inserted:", results.length);
      process.exit();
    } catch (err) {
      console.error(err);
      process.exit(1);
    }
  });
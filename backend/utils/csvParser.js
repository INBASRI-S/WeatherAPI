const fs = require("fs");
const csv = require("csv-parser");
const Weather = require("../models/weather.model");
const uploadCSV = async (filePath) => {
  const results = [];
  return new Promise((resolve, reject) => {
    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (row) => {
        const dateObj = new Date(row.date);
        results.push({
          date: dateObj,
          year: dateObj.getFullYear(),
          month: dateObj.getMonth() + 1,
          day: dateObj.getDate(),
          temperature: parseFloat(row.temperature),
          humidity: parseFloat(row.humidity),
          pressure: parseFloat(row.pressure),
          heatIndex: parseFloat(row.heatIndex),
          weatherCondition: row.weatherCondition
        });
      })
      .on("end", async () => {
        await Weather.insertMany(results);
        console.log("CSV Data Uploaded");
        resolve();
      })
      .on("error", reject);
  });
};
module.exports = uploadCSV;
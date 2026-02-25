const Weather = require("../models/weather.model");
exports.getByDate = async (date) => {
  if (!date) return null;
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const end = new Date(date);
  end.setHours(23, 59, 59, 999);
  return await Weather.findOne({
    date: {
      $gte: start,
      $lte: end
    }
  });
};
exports.getByMonth = async (month) => {
  if (!month) return [];

  return await Weather.find({ month: Number(month) }).sort({ date: 1 });
};
exports.getMonthlyStats = async (year) => {
  if (!year) return [];
  const data = await Weather.aggregate([
    { $match: { year: Number(year) } },
    {
      $group: {
        _id: "$month",
        maxTemp: { $max: "$temperature" },
        minTemp: { $min: "$temperature" },
        temps: { $push: "$temperature" }
      }
    },
    { $sort: { _id: 1 } }
  ]);
  return data.map((item) => {
    const sorted = item.temps.sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    const median =
      sorted.length % 2 !== 0
        ? sorted[mid]
        : (sorted[mid - 1] + sorted[mid]) / 2;
    return {
      month: item._id,
      maxTemp: item.maxTemp,
      minTemp: item.minTemp,
      medianTemp: median
    };
  });
};
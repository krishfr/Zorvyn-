import Record from "../models/Record.js";
import mongoose from "mongoose";

export const getSummary = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await Record.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(userId) } },
      {
        $group: {
          _id: "$type",
          total: { $sum: "$amount" }
        }
      }
    ]);

    let income = 0;
    let expense = 0;

    result.forEach(item => {
      if (item._id === "income") income = item.total;
      if (item._id === "expense") expense = item.total;
    });

    res.json({
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getCategoryTotals = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await Record.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(userId) } },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" }
        }
      }
    ]);

    res.json(result);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getRecent = async (req, res) => {
  try {
    const records = await Record.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
  success: true,
  count: records.length,
  data: records
});

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
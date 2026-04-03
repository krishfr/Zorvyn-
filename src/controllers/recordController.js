import Record from "../models/Record.js";

// Create record
export const createRecord = async (req, res) => {
  try {
    const { amount, type, category, date, note } = req.body;

    // validation
    if (!amount || !type || !category) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    if (!["income", "expense"].includes(type)) {
      return res.status(400).json({ message: "Invalid type" });
    }

    const record = await Record.create({
      userId: req.user.id,
      amount,
      type,
      category,
      date,
      note
    });

    res.status(201).json({
      success: true,
      data: record
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get records with filters
export const getRecords = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
const limit = parseInt(req.query.limit) || 5;
  try {
    const { type, category } = req.query;

    let filter = { userId: req.user.id };

    if (type) filter.type = type;
    if (category) filter.category = category;

    const records = await Record.find(filter)
  .skip((page - 1) * limit)
  .limit(limit)
  .sort({ date: -1 });

    res.json({
  success: true,
  message: "Records fetched",
  data: records
});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update record
export const updateRecord = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    if (record.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not allowed" });
    }

    Object.assign(record, req.body);

    await record.save();

    res.json(record);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete record
export const deleteRecord = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    if (record.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await record.deleteOne();

    res.json({ message: "Record deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
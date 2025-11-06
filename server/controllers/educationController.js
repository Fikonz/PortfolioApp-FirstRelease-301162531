const Education = require('../models/Education');

exports.getAll = async (req, res) => {
  const list = await Education.find().sort({ createdAt: -1 });
  res.json(list);
};

exports.create = async (req, res) => {
  const item = await Education.create({ ...req.body, userId: req.user.id });
  res.status(201).json(item);
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const updated = await Education.findByIdAndUpdate(id, req.body, { new: true });
  res.json(updated);
};

exports.remove = async (req, res) => {
  const { id } = req.params;
  await Education.findByIdAndDelete(id);
  res.json({ ok: true });
};

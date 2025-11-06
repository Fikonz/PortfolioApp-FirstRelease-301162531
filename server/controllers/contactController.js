const Contact = require('../models/Contact');

exports.getAll = async (req, res) => {
  const list = await Contact.find().sort({ createdAt: -1 });
  res.json(list);
};

exports.create = async (req, res) => {
  const msg = await Contact.create(req.body);
  res.status(201).json(msg);
};

exports.remove = async (req, res) => {
  const { id } = req.params;
  await Contact.findByIdAndDelete(id);
  res.json({ ok: true });
};

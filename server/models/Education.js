const mongoose = require('mongoose');

const educationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  school: { type: String, required: true },
  program: { type: String, required: true },
  startDate: { type: String, required: true },
  endDate: { type: String },
  description: { type: String }
}, { timestamps: true });

// 👇 THIS LINE IS THE IMPORTANT PART
module.exports = mongoose.models.Education || mongoose.model('Education', educationSchema);

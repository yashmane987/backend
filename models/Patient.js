const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  profilePic: { type: String },
  name: { type: String, required: true },
  age: { type: Number, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true, unique: true },
  surgeryHistory: { type: String }, // comma-separated
  illnessHistory: { type: String }, // comma-separated
  password: { type: String, required: true },
});

module.exports = mongoose.model('Patient', patientSchema);
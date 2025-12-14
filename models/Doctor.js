const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  profilePic: { type: String },
  name: { type: String, required: true },
  specialty: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true, unique: true },
  experience: { type: Number, required: true }, 
  password: { type: String, required: true },
});

module.exports = mongoose.model('Doctor', doctorSchema);
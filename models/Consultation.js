const mongoose = require('mongoose');

const consultationSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  currentIllness: { type: String },
  recentSurgery: { type: String },
  familyDiabetes: { type: String, enum: ['Diabetic', 'Non-Diabetic'] },
  allergies: { type: String },
  others: { type: String },
  transactionId: { type: String, required: true },
  submittedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Consultation', consultationSchema);
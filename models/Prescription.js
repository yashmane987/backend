const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({
  consultationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Consultation', required: true, unique: true},
  care: { type: String, required: true },
  medicines: { type: String },
  pdfPath: { type: String, required: true },
  sentAt: { type: Date },
});

module.exports = mongoose.model('Prescription', prescriptionSchema);
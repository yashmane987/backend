const Consultation = require('../models/Consultation');

const submitConsultation = async (req, res) => {
  try {
    const { patientId, doctorId, currentIllness, recentSurgery, familyDiabetes, allergies, others, transactionId } = req.body;

    const consultation = new Consultation({
      patientId,
      doctorId,
      currentIllness,
      recentSurgery,
      familyDiabetes,
      allergies,
      others,
      transactionId,
    });

    await consultation.save();
    res.status(201).json({ message: 'Consultation submitted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { submitConsultation };
const express = require('express');
const { getConsultationsForDoctor, createOrUpdatePrescription,getPrescriptionByConsultation } = require('../controllers/prescriptionController');

const router = express.Router();

router.get('/consultations/:doctorId', getConsultationsForDoctor);
router.get('/prescriptions/:consultationId', getPrescriptionByConsultation);
router.post('/', createOrUpdatePrescription); 

module.exports = router;
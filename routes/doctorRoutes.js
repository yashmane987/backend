const express = require('express');
const { getDoctors, getDoctorProfile } = require('../controllers/doctorController');

const router = express.Router();

router.get('/', getDoctors);
router.get('/:id', getDoctorProfile);

module.exports = router;
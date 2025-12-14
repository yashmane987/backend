const express = require('express');
const upload = require('../middleware/upload');
const { signupDoctor, signinDoctor, signupPatient, signinPatient } = require('../controllers/authController');

const router = express.Router();

router.post('/doctor/signup', upload.single('profilePic'), signupDoctor);
router.post('/doctor/signin', signinDoctor);
router.post('/patient/signup', upload.single('profilePic'), signupPatient);
router.post('/patient/signin', signinPatient);

module.exports = router;
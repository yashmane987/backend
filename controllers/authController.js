const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');

const JWT_SECRET = 'your_jwt_secret_key'; // Change in production

// Doctor Signup
const signupDoctor = async (req, res) => {
  try {
    const { name, specialty, email, phone, experience, password } = req.body;
    const profilePic = req.file ? req.file.path : null;

    const existing = await Doctor.findOne({ $or: [{ email }, { phone }] });
    if (existing) return res.status(400).json({ message: 'Email or phone already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const doctor = new Doctor({ profilePic, name, specialty, email, phone, experience, password: hashedPassword });
    await doctor.save();

    res.status(201).json({ message: 'Doctor registered successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Doctor Signin
const signinDoctor = async (req, res) => {
  try {
    const { email, password } = req.body;
    const doctor = await Doctor.findOne({ email });
    if (!doctor || !(await bcrypt.compare(password, doctor.password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: doctor._id, role: 'doctor' }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, doctor: { id: doctor._id, name: doctor.name, email: doctor.email } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Patient Signup
const signupPatient = async (req, res) => {
  try {
    const { name, age, email, phone, surgeryHistory, illnessHistory, password } = req.body;
    const profilePic = req.file ? req.file.path : null;

    const existing = await Patient.findOne({ $or: [{ email }, { phone }] });
    if (existing) return res.status(400).json({ message: 'Email or phone already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const patient = new Patient({ profilePic, name, age, email, phone, surgeryHistory, illnessHistory, password: hashedPassword });
    await patient.save();

    res.status(201).json({ message: 'Patient registered successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Patient Signin
const signinPatient = async (req, res) => {
  try {
    const { email, password } = req.body;
    const patient = await Patient.findOne({ email });
    if (!patient || !(await bcrypt.compare(password, patient.password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: patient._id, role: 'patient' }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, patient: { id: patient._id, name: patient.name, email: patient.email } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { signupDoctor, signinDoctor, signupPatient, signinPatient };
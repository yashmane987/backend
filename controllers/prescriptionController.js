const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");
const Consultation = require("../models/Consultation");
const Prescription = require("../models/Prescription");

const getConsultationsForDoctor = async (req, res) => {
  try {
    const consultations = await Consultation.find({
      doctorId: req.params.doctorId,
    })
      .populate("patientId", "name age")
      .sort({ submittedAt: -1 });
    res.json(consultations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createOrUpdatePrescription = async (req, res) => {
  try {
    const { consultationId, care, medicines } = req.body;

    let prescription = await Prescription.findOne({ consultationId });

    const pdfFileName = `${consultationId}.pdf`;
    const pdfPath = path.join(__dirname, "..", "uploads", pdfFileName);

    const doc = new PDFDocument();
    doc.pipe(fs.createWriteStream(pdfPath));

    doc.fontSize(18).text("Prescription", { align: "center" });
    doc.moveDown();

    doc.fontSize(12).text(`Care Instructions:\n${care || "N/A"}`);
    doc.moveDown();
    doc.text(`Medicines:\n${medicines || "N/A"}`);
    doc.moveDown();

    doc.text(`Updated On: ${new Date().toLocaleString()}`);
    doc.end();

    if (prescription) {
      prescription.care = care;
      prescription.medicines = medicines;
      prescription.pdfPath = pdfPath;
      prescription.sentAt = new Date();
    } else {
      prescription = new Prescription({
        consultationId,
        care,
        medicines,
        pdfPath,
        sentAt: new Date(),
      });
    }

    await prescription.save();

    res.status(200).json({
      message: "Prescription saved and sent to patient",
      pdfUrl: `/uploads/${pdfFileName}`,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

const getPrescriptionByConsultation = async (req, res) => {
  try {
    const prescription = await Prescription.findOne({
      consultationId: req.params.consultationId,
    });

    res.json(prescription);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getConsultationsForDoctor,
  createOrUpdatePrescription,
  getPrescriptionByConsultation,
};

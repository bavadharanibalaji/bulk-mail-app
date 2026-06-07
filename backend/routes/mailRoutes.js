const express = require("express");
const nodemailer = require("nodemailer");
const Email = require("../models/Email");

const router = express.Router();

router.post("/send", async (req, res) => {
  try {

    const { subject, body, recipients } = req.body;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: recipients.join(","),
      subject: subject,
      text: body,
    });

    const emailRecord = new Email({
      subject,
      body,
      recipients,
      status: "Sent",
    });

    await emailRecord.save();

    res.status(200).json({
      success: true,
      message: "Emails sent successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to send email",
    });
  }
});

router.get("/history", async (req, res) => {
  try {
    const emails = await Email.find().sort({ sentAt: -1 });

    res.status(200).json(emails);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch email history",
    });
  }
});

module.exports = router;
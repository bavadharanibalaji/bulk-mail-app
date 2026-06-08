const express = require("express");
const nodemailer = require("nodemailer");

const router = express.Router();

let emailHistory = [];


router.post("/send", async (req, res) => {
  try {
    const { subject, body, recipients } = req.body;

    if (!subject || !body || !recipients) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

   
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: recipients.join(","),
      subject: subject,
      text: body,
    };

    await transporter.sendMail(mailOptions);


    const newEmail = {
      subject,
      body,
      recipients,
      status: "Sent",
      sentAt: new Date(),
    };

    emailHistory.push(newEmail);

    res.json({
      message: "Email sent successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Error sending email",
    });
  }
});

router.get("/history", (req, res) => {
  res.json(emailHistory);
});

module.exports = router;
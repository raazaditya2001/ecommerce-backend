const nodemailer = require("nodemailer");

const sendEmail = async (to, subject, html) => {
  try {
    if (!to || !subject || !html) {
      throw new Error("to, subject and html are required.");
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      family: 4,
      auth: {
        user: process.env.EMAIL_USERNAME,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Optional: Verify SMTP connection
    await transporter.verify();

    const mailOptions = {
      from: process.env.EMAIL_USERNAME,
      to,
      subject,
      html,
    };

    const info = await transporter.sendMail(mailOptions);

    console.log("✅ Email sent successfully");
    console.log("Message ID:", info.messageId);

    return info;
  } catch (error) {
    console.error("========== EMAIL ERROR ==========");
    console.error("Message :", error.message);
    console.error("Code    :", error.code);
    console.error("Stack   :", error.stack);
    console.error("=================================");

    // Reject the promise so caller can catch it
    throw error;
  }
};

module.exports = sendEmail;
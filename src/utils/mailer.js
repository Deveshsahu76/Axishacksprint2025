const nodemailer = require('nodemailer');

const createTransport = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_EMAIL,
      pass: process.env.SMTP_PASSWORD
    }
  });
};

const sendMail = async (options) => {
  const transporter = createTransport();
  const mailOptions = {
    from: process.env.SMTP_EMAIL,
    to: options.to,
    subject: options.subject,
    html: options.html,
    text: options.text
  };
  await transporter.sendMail(mailOptions);
};

module.exports = { sendMail };

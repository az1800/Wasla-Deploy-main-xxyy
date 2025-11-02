// const nodemailer = require('nodemailer');

// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: "nottificationsa@gmail.com",      // replace with your Gmail
//     pass: "gcgjaetypmdxkpcm" // replace with your password or app password
//   },
// });

// exports.sendEmail = async (to, subject, text) => {
//   try {
//     await transporter.sendMail({
//       from: `"AccountLink Notifications" <notificationsa@gmail.com>`,
//       to: to,
//       subject: subject,
//       text: text,
//     });
//   } catch (err) {
//     console.error("Failed to send email:", err);
//   }
// };

const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: "pro.turbo-smtp.com",
  port: 2525,
  auth: {
        user: "9192d28a1fd9f9fa6e6c044ab113788f", // Correct, // literally the word 'apikey'
    pass: process.env.SENDGRID_API_KEY,
  },
});

exports.sendEmail = async (to, subject, text) => {
  try {
    await transporter.sendMail({
      from: `"AccountLink Notifications" <7mod.5257@gmail.com>`,
      to,
      subject,
      text,
    });
  } catch (err) {
    console.error("Failed to send email:", err);
  }
};











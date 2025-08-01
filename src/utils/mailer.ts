/* eslint-disable prettier/prettier */
import * as nodemailer from 'nodemailer';

export async function sendResetPasswordEmail(to: string, token: string) {

  
const useremail = process.env.EMAIL_USER;
const pass = process.env.EMAIL_PASS;

console.log(useremail);
console.log(pass);

  const transporter = nodemailer.createTransport({
    service: 'Gmail', // You can use other services or SMTP configs
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  // const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${token}`;
  const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${token}`;

  await transporter.sendMail({
    from: `"Support" <${process.env.EMAIL_USER}>`,
    to,
    subject: 'Reset Your Password',
    html: `
      <p>You requested to reset your password.</p>
      <p>Click <a href="${resetLink}">here</a> to reset it. This link is valid for 15 minutes.</p>
    `,
  });
}

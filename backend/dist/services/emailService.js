"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = sendEmail;
const nodemailer_1 = __importDefault(require("nodemailer"));
// Generate SMTP service account from ethereal.email or use real SMTP
let transporter = null;
async function initTransporter() {
    if (!transporter) {
        if (process.env.SMTP_USER && process.env.SMTP_PASS) {
            // Use real SMTP config if provided
            transporter = nodemailer_1.default.createTransport({
                host: process.env.SMTP_HOST || 'smtp.gmail.com',
                port: Number(process.env.SMTP_PORT) || 587,
                secure: process.env.SMTP_PORT === '465', // true for 465, false for other ports
                auth: {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASS,
                },
            });
            console.log('Real Email Transporter Ready. User:', process.env.SMTP_USER);
        }
        else {
            try {
                const testAccount = await nodemailer_1.default.createTestAccount();
                transporter = nodemailer_1.default.createTransport({
                    host: 'smtp.ethereal.email',
                    port: 587,
                    secure: false,
                    auth: {
                        user: testAccount.user,
                        pass: testAccount.pass,
                    },
                });
                console.log('Ethereal Email Ready. User:', testAccount.user);
                console.log('WARNING: Using test email account. Emails will not be delivered to real inboxes. Set SMTP_USER and SMTP_PASS in .env to send real emails.');
            }
            catch (err) {
                console.error('Failed to create Ethereal test account', err);
            }
        }
    }
    return transporter;
}
async function sendEmail(to, subject, text, html, isRetry = false) {
    const t = await initTransporter();
    if (!t)
        return null;
    try {
        const fromAddress = process.env.SMTP_USER ? `"UrbanBliss System" <${process.env.SMTP_USER}>` : '"UrbanBliss System" <noreply@urbanbliss.com>';
        const info = await t.sendMail({
            from: fromAddress,
            to,
            subject,
            text,
            html, // Add HTML support
        });
        console.log('Message sent: %s', info.messageId);
        if (!process.env.SMTP_USER) {
            const testUrl = nodemailer_1.default.getTestMessageUrl(info);
            console.log('Preview URL: %s', testUrl || 'N/A');
            return testUrl || null;
        }
        return null;
    }
    catch (err) {
        // If it's a test account and it failed (likely expired), retry once with a fresh account
        if (!process.env.SMTP_USER && !isRetry) {
            console.log('Ethereal connection failed or expired, retrying with a fresh account...');
            transporter = null;
            return sendEmail(to, subject, text, html, true);
        }
        console.error('Error sending email:', err);
        throw err;
    }
}

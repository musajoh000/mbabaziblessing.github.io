require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs-extra');
const path = require('path');
const PDFDocument = require('pdfkit');
const nodemailer = require('nodemailer');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const DATA_DIR = path.join(__dirname, 'data');
fs.ensureDirSync(DATA_DIR);

app.post('/api/newsletter', async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'email required' });
  const file = path.join(DATA_DIR, 'newsletter.json');
  const list = fs.existsSync(file) ? await fs.readJson(file) : [];
  list.push({ email, date: new Date().toISOString() });
  await fs.writeJson(file, list, { spaces: 2 });
  res.json({ ok: true });
});

app.post('/api/contact', async (req, res) => {
  const { name, email, phone = '', subject, message } = req.body;
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'name, email, subject, and message are required' });
  }

  const file = path.join(DATA_DIR, 'contacts.json');
  const list = fs.existsSync(file) ? await fs.readJson(file) : [];
  const record = { name, email, phone, subject, message, date: new Date().toISOString() };
  list.push(record);
  await fs.writeJson(file, list, { spaces: 2 });

  const businessEmail = process.env.BUSINESS_EMAIL || 'info@blessfashionhouse.com';
  const fromEmail = process.env.MAIL_FROM || process.env.SMTP_USER;
  const businessSubject = `Website Contact Form - ${subject}`;
  const businessHtml = `
    <h2>New contact form submission</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
    <p><strong>Subject:</strong> ${subject}</p>
    <p><strong>Message:</strong></p>
    <p>${message.replace(/\n/g, '<br>')}</p>
  `;

  const customerSubject = 'Thank you for contacting Bless Fashion House';
  const customerHtml = `
    <div style="font-family: Arial, sans-serif; color: #222; line-height: 1.5;">
      <h2>Hello ${name},</h2>
      <p>Thank you for contacting Bless Fashion House.</p>
      <p>We have received your message and one of our team members will reply within a short time.</p>
      <p>Regards,</p>
      <p><strong>Bless Fashion House</strong><br>Style Confidence. Wear Bless.</p>
      <p><strong>Website</strong><br><a href="https://www.blessfashionhouse.com">www.blessfashionhouse.com</a></p>
      <p><strong>Business email</strong><br><a href="mailto:info@blessfashionhouse.com">info@blessfashionhouse.com</a></p>
    </div>
  `;

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : undefined,
      secure: process.env.SMTP_SECURE === 'true',
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    });

    await transporter.sendMail({
      from: fromEmail,
      to: businessEmail,
      subject: businessSubject,
      html: businessHtml,
      replyTo: email,
    });

    await transporter.sendMail({
      from: fromEmail,
      to: email,
      subject: customerSubject,
      html: customerHtml,
    });

    res.json({ ok: true });
  } catch (err) {
    console.error('Contact email error:', err);
    res.status(500).json({ error: 'Unable to send contact emails' });
  }
});

app.get('/api/invoice/:id', async (req, res) => {
  const { id } = req.params;
  const doc = new PDFDocument();
  const filename = `invoice-${id || 'demo'}.pdf`;
  res.setHeader('Content-disposition', `attachment; filename=${filename}`);
  res.setHeader('Content-type', 'application/pdf');
  doc.fontSize(20).text('Bless Fashion House', { align: 'center' });
  doc.moveDown();
  doc.fontSize(12).text(`Invoice ID: ${id}`);
  doc.text(`Date: ${new Date().toLocaleDateString()}`);
  doc.moveDown();
  doc.text('Itemized details go here...');
  doc.end();
  doc.pipe(res);
});

app.post('/api/send', async (req, res) => {
  // Placeholder: configure via environment variables
  const { to, subject, html } = req.body;
  if (!to || !subject) return res.status(400).json({ error: 'to and subject required' });
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : undefined,
      secure: process.env.SMTP_SECURE === 'true',
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined
    });
    const info = await transporter.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to,
      subject,
      html
    });
    res.json({ ok: true, info });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const port = process.env.PORT || 3030;
app.listen(port, () => console.log(`Bless backend running on http://localhost:${port}`));

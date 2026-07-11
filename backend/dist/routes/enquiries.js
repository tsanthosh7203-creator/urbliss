"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const supabase_1 = require("../services/supabase");
const emailService_1 = require("../services/emailService");
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const emailTemplates_1 = require("../services/emailTemplates");
const router = (0, express_1.Router)();
// Setup multer storage to save proof files
const uploadsDir = path_1.default.join(__dirname, '..', '..', 'uploads');
if (!fs_1.default.existsSync(uploadsDir)) {
    fs_1.default.mkdirSync(uploadsDir, { recursive: true });
}
const storage = multer_1.default.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadsDir),
    filename: (_req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, uniqueSuffix + path_1.default.extname(file.originalname));
    }
});
const upload = (0, multer_1.default)({
    storage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max
    fileFilter: (_req, file, cb) => {
        const allowed = /jpeg|jpg|png|gif|pdf|webp/;
        const ext = allowed.test(path_1.default.extname(file.originalname).toLowerCase());
        const mime = allowed.test(file.mimetype);
        if (ext && mime) {
            cb(null, true);
        }
        else {
            cb(new Error('Only images and PDF files are allowed!'));
        }
    }
});
// GET all enquiries
router.get('/', async (_req, res) => {
    try {
        const { data: enquiries, error } = await supabase_1.supabase
            .from('enquiries')
            .select('*')
            .order('id', { ascending: false });
        if (error)
            throw error;
        res.status(200).json(enquiries);
    }
    catch (err) {
        res.status(500).json({ message: 'Error fetching enquiries', error: err.message });
    }
});
// POST a new enquiry (with optional proof file upload)
router.post('/', upload.single('proofFile'), async (req, res) => {
    try {
        const { propertyName, guestName, email, contact, numPersons, checkIn, checkOut, price } = req.body;
        // proof can be a file upload or empty
        const proofFile = req.file;
        const proofUrl = proofFile ? `http://localhost:5000/uploads/${proofFile.filename}` : '';
        const newEnquiry = {
            propertyName: propertyName || 'Unknown Property',
            guestName: guestName || 'Guest User',
            email: email || '',
            contact: contact || '',
            numPersons: numPersons ? parseInt(numPersons, 10) : 1,
            checkIn: checkIn || '',
            checkOut: checkOut || '',
            proof: proofUrl,
            dates: checkIn && checkOut ? `${checkIn.split('T')[0]} to ${checkOut.split('T')[0]}` : 'Flexible Dates',
            status: 'Pending',
            price: price || 'TBD'
        };
        const { data: createdEnquiry, error } = await supabase_1.supabase
            .from('enquiries')
            .insert([newEnquiry])
            .select()
            .single();
        if (error)
            throw error;
        // Automatically mark the property as sold out to prevent double bookings only if it is a booking reservation
        const isBooking = checkIn && /^\d{4}-\d{2}-\d{2}/.test(checkIn);
        if (isBooking) {
            await supabase_1.supabase
                .from('properties')
                .update({ isSold: true })
                .eq('title', propertyName);
        }
        // Send detailed email to admin
        const emailText = `A new visiting/booking request has been received for ${createdEnquiry.propertyName}.\n\n` +
            `Details:\n` +
            `- Guest Name: ${createdEnquiry.guestName}\n` +
            `- Email: ${createdEnquiry.email}\n` +
            `- Contact: ${createdEnquiry.contact}\n` +
            `- Persons: ${createdEnquiry.numPersons}\n` +
            `- Check-In: ${createdEnquiry.checkIn}\n` +
            `- Check-Out: ${createdEnquiry.checkOut}\n` +
            `- ID Proof: ${proofUrl || 'Not provided'}\n`;
        (0, emailService_1.sendEmail)('admin@urbanbliss.com', 'New Visiting Mail Request', emailText).catch((err) => console.error('Failed to send notification email:', err));
        // Send Thank You email to the user
        if (createdEnquiry.email) {
            const thankYouText = `Hello ${createdEnquiry.guestName},\n\nThank you for your booking request for ${createdEnquiry.propertyName}!\n\nWe have received your enquiry and our host is currently reviewing it. You will receive another email once your request is approved.`;
            const thankYouHtml = (0, emailTemplates_1.generateBookingReceivedEmail)(createdEnquiry.guestName, createdEnquiry.propertyName);
            (0, emailService_1.sendEmail)(createdEnquiry.email, 'Thank You for Your Booking Request - UrbanBliss', thankYouText, thankYouHtml).catch((err) => console.error('Failed to send notification email:', err));
        }
        res.status(201).json(createdEnquiry);
    }
    catch (err) {
        res.status(500).json({ message: 'Error creating enquiry', error: err.message });
    }
});
// PUT update status
router.put('/:id/status', async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        const { status } = req.body;
        const { data: existing, error: fetchError } = await supabase_1.supabase
            .from('enquiries')
            .select('*')
            .eq('id', id)
            .single();
        if (fetchError || !existing) {
            res.status(404).json({ message: `Enquiry with ID ${id} not found.` });
            return;
        }
        const { data: updatedEnquiry, error: updateError } = await supabase_1.supabase
            .from('enquiries')
            .update({ status })
            .eq('id', id)
            .select()
            .single();
        if (updateError)
            throw updateError;
        // Send email to user if approved
        if (status === 'Approved') {
            const userEmail = updatedEnquiry.email || 'guest@example.com';
            const textVersion = `Hello ${updatedEnquiry.guestName},\n\nGreat news! Thanks for booking ${updatedEnquiry.propertyName}. Your reservation for ${updatedEnquiry.dates} has been approved by the host.\n\nEnjoy your stay!`;
            const bookingId = `#UB-${updatedEnquiry.id.toString().padStart(6, '0')}`;
            const htmlVersion = (0, emailTemplates_1.generateBookingApprovalEmail)(updatedEnquiry.guestName, updatedEnquiry.propertyName, updatedEnquiry.dates, bookingId);
            (0, emailService_1.sendEmail)(userEmail, 'Booking Approved! - UrbanBliss', textVersion, htmlVersion).catch((err) => console.error('Failed to send notification email:', err));
        }
        res.status(200).json(updatedEnquiry);
    }
    catch (err) {
        res.status(500).json({ message: 'Error updating enquiry', error: err.message });
    }
});
// POST reply to an enquiry
router.post('/:id/reply', async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        const { message } = req.body;
        const { data: enquiry, error } = await supabase_1.supabase
            .from('enquiries')
            .select('*')
            .eq('id', id)
            .single();
        if (error || !enquiry) {
            res.status(404).json({ message: 'Enquiry not found' });
            return;
        }
        if (!enquiry.email) {
            res.status(400).json({ message: 'Enquiry does not have an email address' });
            return;
        }
        const subject = `Reply regarding your enquiry for ${enquiry.propertyName}`;
        const testUrl = await (0, emailService_1.sendEmail)(enquiry.email, subject, message);
        res.status(200).json({ message: 'Email sent successfully', testUrl });
    }
    catch (err) {
        res.status(500).json({ message: 'Error sending email', error: err.message });
    }
});
exports.default = router;

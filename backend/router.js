import express from 'express';
import rateLimit from 'express-rate-limit';
import authcontroller from './controller/AuthController.js';
import blogcontroller from './controller/BlogController.js';
import testimonialcontroller from './controller/TestimonialController.js';
import partnercontroller from './controller/PartnerController.js';
import { upload, uploadImage, deleteImage } from './controller/UploadController.js';
import CMSController from './controller/CMSController.js';
import clientcontroller from './controller/ClientController.js';
import techcontroller from './controller/TechController.js';
import { requireAuth } from './middleware/authMiddleware.js';
import { responsedata } from './methods.js';

import jwt from 'jsonwebtoken';

const router = express.Router();

const cms = new CMSController();

const optionalAuth = (req, res, next) => {
    let token = req.cookies?.auth_token;
    
    if (!token) {
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer ')) {
            token = authHeader.split(' ')[1];
        }
    }

    if (token) {
        try {
            req.admin = jwt.verify(token, process.env.JWT_SECRET);
        } catch (error) {
            // ignore invalid token for optional routes
        }
    }
    next();
};

// Initialize controllers
const auth = new authcontroller();
const blogs = new blogcontroller();
const testimonials = new testimonialcontroller();
const partners = new partnercontroller();
const clients = new clientcontroller();
const techs = new techcontroller();

// Aggressive Auth Limiter
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 5, // 5 attempts per 15 minutes
    message: { success: false, status: 429, message: 'Too many login attempts. Locked out for 15 minutes.' },
    standardHeaders: true,
    legacyHeaders: false
});

// --- Auth Routes ---
router.post('/auth/login', loginLimiter, auth.loginAdmin.bind(auth), responsedata);
router.post('/auth/logout', auth.logoutAdmin.bind(auth), responsedata);
router.post('/auth/setup', auth.createInitialAdmin.bind(auth), responsedata);

// --- Blog Routes ---
router.post('/blogs/list', optionalAuth, blogs.getBlogs.bind(blogs), responsedata);
router.post('/blogs/get', optionalAuth, blogs.getBlogBySlug.bind(blogs), responsedata);
router.post('/blogs/create', requireAuth, blogs.createBlog.bind(blogs), responsedata);
router.post('/blogs/update', requireAuth, blogs.updateBlog.bind(blogs), responsedata);
router.post('/blogs/delete', requireAuth, blogs.deleteBlog.bind(blogs), responsedata);

// --- Testimonial Routes ---
router.post('/testimonials/list', optionalAuth, testimonials.getTestimonials.bind(testimonials), responsedata);
router.post('/testimonials/create', requireAuth, testimonials.createTestimonial.bind(testimonials), responsedata);
router.post('/testimonials/update', requireAuth, testimonials.updateTestimonial.bind(testimonials), responsedata);
router.post('/testimonials/delete', requireAuth, testimonials.deleteTestimonial.bind(testimonials), responsedata);

// --- Partner Routes ---
router.post('/partners/list', optionalAuth, partners.getPartners.bind(partners), responsedata);
router.post('/partners/create', requireAuth, partners.createPartner.bind(partners), responsedata);
router.post('/partners/update', requireAuth, partners.updatePartner.bind(partners), responsedata);
router.post('/partners/delete', requireAuth, partners.deletePartner.bind(partners), responsedata);

// --- Trusted Clients Routes ---
router.post('/clients/list', optionalAuth, clients.getClients.bind(clients), responsedata);
router.post('/clients/create', requireAuth, clients.createClient.bind(clients), responsedata);
router.post('/clients/update', requireAuth, clients.updateClient.bind(clients), responsedata);
router.post('/clients/delete', requireAuth, clients.deleteClient.bind(clients), responsedata);

// --- Tech Stack Routes ---
router.post('/tech/list', optionalAuth, techs.getTechs.bind(techs), responsedata);
router.post('/tech/create', requireAuth, techs.createTech.bind(techs), responsedata);
router.post('/tech/update', requireAuth, techs.updateTech.bind(techs), responsedata);
router.post('/tech/delete', requireAuth, techs.deleteTech.bind(techs), responsedata);

// --- Cloudinary Upload Routes ---
// multipart/form-data with field name 'file'
router.post('/upload', requireAuth, upload.single('file'), uploadImage, responsedata);
router.post('/upload/delete', requireAuth, deleteImage, responsedata);

// --- Dynamic Frontend CMS ---
router.post('/cms/list', optionalAuth, cms.getItems.bind(cms), responsedata);
router.post('/cms/create', requireAuth, cms.createItem.bind(cms), responsedata);
router.post('/cms/update', requireAuth, cms.updateItem.bind(cms), responsedata);
router.post('/cms/delete', requireAuth, cms.deleteItem.bind(cms), responsedata);

// 404 handler for API
router.use((req, res, next) => {
    if (!req.responseData) {
        req.responseData = { status: 404, success: false, message: 'API Route Not Found' };
    }
    next();
}, responsedata);

export default router;

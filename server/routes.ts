import type { Express } from "express";
import { createServer, type Server } from "http";
import express from "express";
import multer from "multer";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import path from "path";
import fs from "fs";
import { storage } from "./storage";
import {
  insertExperienceSchema,
  updateExperienceSchema,
  insertImageSchema,
  insertPageSchema,
  insertPageBlockSchema,
  insertBlockTemplateSchema,
  insertHotelSchema,
  updateHotelSchema,
  hotelRequestSchema
} from "@shared/schema";
import { sendEmail, generateHotelRequestEmail } from "./sendgrid";

// Simple rate limiting store
interface RateLimit {
  count: number;
  lastReset: number;
}

const rateLimitStore = new Map<string, RateLimit>();
const RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 3; // Max 3 requests per IP per window

// Rate limiting middleware
function rateLimitMiddleware(req: any, res: any, next: any) {
  const clientIP = req.ip || req.connection.remoteAddress || 'unknown';
  const now = Date.now();

  let rateLimit = rateLimitStore.get(clientIP);

  // Reset counter if window has passed
  if (!rateLimit || (now - rateLimit.lastReset) > RATE_LIMIT_WINDOW) {
    rateLimit = {
      count: 0,
      lastReset: now
    };
  }

  rateLimit.count++;
  rateLimitStore.set(clientIP, rateLimit);

  if (rateLimit.count > RATE_LIMIT_MAX_REQUESTS) {
    return res.status(429).json({
      success: false,
      message: 'Too many requests. Please wait 15 minutes before trying again.',
      retryAfter: Math.ceil((rateLimit.lastReset + RATE_LIMIT_WINDOW - now) / 1000)
    });
  }

  next();
}

// Additional validation for hotel requests
function validateHotelRequest(req: any, res: any, next: any) {
  const { name, email, message } = req.body;

  // Check for suspicious patterns (basic spam detection)
  const spamKeywords = ['viagra', 'casino', 'lottery', 'winner', 'congratulations', 'click here', 'free money'];
  const suspiciousPatterns = [
    /http[s]?:\/\/[^\s]+/gi, // URLs in name or message
    /[A-Z]{10,}/, // Too many consecutive capitals
    /(.)\1{5,}/, // Repeated characters (aaaaaa)
  ];

  const textToCheck = `${name || ''} ${message || ''}`.toLowerCase();

  // Check for spam keywords
  const hasSpamKeywords = spamKeywords.some(keyword => textToCheck.includes(keyword));

  // Check for suspicious patterns
  const hasSuspiciousPatterns = suspiciousPatterns.some(pattern =>
    pattern.test(name || '') || pattern.test(message || '')
  );

  if (hasSpamKeywords || hasSuspiciousPatterns) {
    return res.status(400).json({
      success: false,
      message: 'Your request contains invalid content. Please review and try again.'
    });
  }

  // Additional validation
  if (name && name.length > 100) {
    return res.status(400).json({
      success: false,
      message: 'Name is too long. Please use less than 100 characters.'
    });
  }

  if (message && message.length > 2000) {
    return res.status(400).json({
      success: false,
      message: 'Message is too long. Please use less than 2000 characters.'
    });
  }

  next();
}

// JWT Secret (in production, this should be an environment variable)
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

// Multer configuration for file uploads
const uploadDir = 'uploads';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const multerStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: multerStorage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|mp4|webm|mov/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image and video files are allowed'));
    }
  }
});

// Admin authentication middleware
const authenticateAdmin = async (req: any, res: any, next: any) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any;
    const admin = await storage.getAdmin(decoded.adminId);

    if (!admin) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    req.admin = admin;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Serve uploaded files
  app.use('/uploads', (req, res, next) => {
    // Enable CORS for uploads
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
  }, express.static(uploadDir));

  // Public API: Get all experiences
  app.get('/api/experiences', async (req, res) => {
    try {
      const experiences = await storage.getExperiences();
      res.json(experiences);
    } catch (error) {
      console.error('Error fetching experiences:', error);
      res.status(500).json({ message: 'Failed to fetch experiences' });
    }
  });

  // Public API: Get experience by title
  app.get('/api/experiences/:title', async (req, res) => {
    try {
      const urlTitle = req.params.title;
      let experience;

      // First try exact match with URL format
      const titleFromUrl = urlTitle.replace(/-/g, ' ');
      console.log('Looking for experience with title:', titleFromUrl);

      experience = await storage.getExperienceByTitle(titleFromUrl);

      // If not found, try case-insensitive search
      if (!experience) {
        const experiences = await storage.getExperiences();
        console.log('Available experiences:', experiences.map(exp => exp.title));
        experience = experiences.find(exp =>
          exp.title.toLowerCase() === titleFromUrl.toLowerCase()
        );
      }

      if (!experience) {
        return res.status(404).json({ message: 'Experience not found' });
      }

      res.json(experience);
    } catch (error) {
      console.error('Error fetching experience:', error);
      res.status(500).json({ message: 'Failed to fetch experience' });
    }
  });

  // Public API: Get all hotels
  app.get('/api/hotels', async (req, res) => {
    try {
      const destination = req.query.destination as string;
      let hotels;

      // Load hotels data from JSON files
      const siwaHotels = JSON.parse(
        fs.readFileSync(path.join(__dirname, "../client/src/data/siwa-hotels.json"), "utf-8")
      );
      const luxorHotels = JSON.parse(
        fs.readFileSync(path.join(__dirname, "../client/src/data/luxor-hotels.json"), "utf-8")
      );
      const alexandriaHotels = JSON.parse(
        fs.readFileSync(path.join(__dirname, "../client/src/data/alexandria-hotels.json"), "utf-8")
      );
      const cairoHotels = JSON.parse(
        fs.readFileSync(path.join(__dirname, "../client/src/data/cairo-hotels.json"), "utf-8")
      );
      const aswanHotels = JSON.parse(
        fs.readFileSync(path.join(__dirname, "../client/src/data/aswan-hotels.json"), "utf-8")
      );

      let allHotels = [
        ...siwaHotels,
        ...luxorHotels,
        ...alexandriaHotels,
        ...cairoHotels,
        ...aswanHotels
      ];

      if (destination) {
        const lowerCaseDestination = destination.toLowerCase();
        hotels = allHotels.filter(hotel =>
          hotel.destination.toLowerCase().includes(lowerCaseDestination)
        );
      } else {
        hotels = allHotels;
      }

      res.json(hotels);
    } catch (error) {
      console.error('Error fetching hotels:', error);
      res.status(500).json({ message: 'Failed to fetch hotels' });
    }
  });

  // Public API: Get hotel by slug
  app.get('/api/hotels/:slug', async (req, res) => {
    try {
      const slug = req.params.slug;
      console.log('Looking for hotel with slug:', slug);

      const hotel = await storage.getHotelBySlug(slug);

      if (!hotel) {
        return res.status(404).json({ message: 'Hotel not found' });
      }

      res.json(hotel);
    } catch (error) {
      console.error('Error fetching hotel:', error);
      res.status(500).json({ message: 'Failed to fetch hotel' });
    }
  });

  // Admin login
  app.post('/api/admin/login', async (req, res) => {
    try {
      const { username, password } = req.body;

      const admin = await storage.getAdminByUsername(username);
      if (!admin) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const isValidPassword = await bcrypt.compare(password, admin.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = jwt.sign({ adminId: admin.id }, JWT_SECRET, { expiresIn: '24h' });

      res.json({
        token,
        admin: {
          id: admin.id,
          username: admin.username,
          email: admin.email
        }
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ message: 'Login failed' });
    }
  });

  // Public API: Get all videos
  app.get('/api/videos', async (req, res) => {
    try {
      const category = req.query.category as string;
      let videos;

      if (category) {
        videos = await storage.getVideosByCategory(category);
      } else {
        videos = await storage.getVideos();
      }

      res.json(videos);
    } catch (error) {
      console.error('Error fetching videos:', error);
      res.status(500).json({ message: 'Failed to fetch videos' });
    }
  });

  // Public API: Get video by slug
  app.get('/api/videos/:slug', async (req, res) => {
    try {
      const slug = req.params.slug;
      console.log('Looking for video with slug:', slug);

      const video = await storage.getVideoBySlug(slug);

      if (!video) {
        return res.status(404).json({ message: 'Video not found' });
      }

      res.json(video);
    } catch (error) {
      console.error('Error fetching video:', error);
      res.status(500).json({ message: 'Failed to fetch video' });
    }
  });

  // Public API: Hotel Request (Send Email)
  app.post('/api/hotel-requests', rateLimitMiddleware, validateHotelRequest, async (req, res) => {
    try {
      console.log('Received hotel request:', req.body);

      // Validate request data with Zod schema
      const validatedData = hotelRequestSchema.parse(req.body);

      // Generate email content
      const emailParams = generateHotelRequestEmail(validatedData);

      // Send email
      const emailSent = await sendEmail(emailParams);

      if (emailSent) {
        console.log('Hotel request email sent successfully');
        res.json({
          success: true,
          message: 'Your hotel request has been sent successfully. We will contact you within 24 hours.'
        });
      } else {
        console.error('Failed to send hotel request email');
        res.status(500).json({
          success: false,
          message: 'Failed to send your request. Please try again or contact us directly.'
        });
      }
    } catch (error) {
      // Enhanced error handling
      if (error instanceof Error) {
        if (error.name === 'ZodError') {
          console.error('Hotel request validation error:', error.message);
          return res.status(400).json({
            success: false,
            message: 'Please check your information and ensure all required fields are filled correctly.'
          });
        }

        if (error.message.includes('email')) {
          console.error('Email service error:', error.message);
          return res.status(503).json({
            success: false,
            message: 'Email service is temporarily unavailable. Please try again in a few minutes or contact us directly.'
          });
        }
      }

      console.error('Hotel request error:', error);
      res.status(500).json({
        success: false,
        message: 'An unexpected error occurred. Please try again or contact us directly if the problem persists.'
      });
    }
  });

  // Get all experiences (admin)
  app.get('/api/admin/experiences', authenticateAdmin, async (req, res) => {
    try {
      const experiences = await storage.getExperiences();
      res.json(experiences);
    } catch (error) {
      console.error('Error fetching experiences:', error);
      res.status(500).json({ message: 'Failed to fetch experiences' });
    }
  });

  // Update experience (admin)
  app.put('/api/admin/experiences/:id', authenticateAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);

      // Remove updatedAt from the request body as it will be set automatically
      const { updatedAt, ...updateData } = req.body;
      const validatedData = updateExperienceSchema.parse(updateData);

      const updatedExperience = await storage.updateExperience(id, validatedData);
      if (!updatedExperience) {
        return res.status(404).json({ message: 'Experience not found' });
      }

      res.json(updatedExperience);
    } catch (error) {
      console.error('Error updating experience:', error);
      res.status(500).json({ message: 'Failed to update experience' });
    }
  });

  // === ADMIN HOTEL MANAGEMENT ROUTES ===

  // Get all hotels (admin)
  app.get('/api/admin/hotels', authenticateAdmin, async (req, res) => {
    try {
      const hotels = await storage.getHotels();
      res.json(hotels);
    } catch (error) {
      console.error('Error fetching hotels:', error);
      res.status(500).json({ message: 'Failed to fetch hotels' });
    }
  });

  // Create hotel (admin)
  app.post('/api/admin/hotels', authenticateAdmin, async (req, res) => {
    try {
      const validatedData = insertHotelSchema.parse(req.body);
      const hotel = await storage.createHotel(validatedData);
      res.json(hotel);
    } catch (error) {
      console.error('Error creating hotel:', error);
      res.status(500).json({ message: 'Failed to create hotel' });
    }
  });

  // Update hotel (admin)
  app.put('/api/admin/hotels/:id', authenticateAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { updatedAt, ...updateData } = req.body;
      const validatedData = updateHotelSchema.parse(updateData);

      const updatedHotel = await storage.updateHotel(id, validatedData);
      if (!updatedHotel) {
        return res.status(404).json({ message: 'Hotel not found' });
      }

      res.json(updatedHotel);
    } catch (error) {
      console.error('Error updating hotel:', error);
      res.status(500).json({ message: 'Failed to update hotel' });
    }
  });

  // Delete hotel (admin)
  app.delete('/api/admin/hotels/:id', authenticateAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteHotel(id);

      if (!deleted) {
        return res.status(404).json({ message: 'Hotel not found' });
      }

      res.json({ message: 'Hotel deleted successfully' });
    } catch (error) {
      console.error('Error deleting hotel:', error);
      res.status(500).json({ message: 'Failed to delete hotel' });
    }
  });

  // Get all images (admin)
  app.get('/api/admin/images', authenticateAdmin, async (req, res) => {
    try {
      const { category, pageId } = req.query;
      const images = await storage.getImages(
        category as string,
        pageId as string
      );
      res.json(images);
    } catch (error) {
      console.error('Error fetching images:', error);
      res.status(500).json({ message: 'Failed to fetch images' });
    }
  });

  // Upload images (admin)
  app.post('/api/admin/upload', authenticateAdmin, upload.array('images', 10), async (req: any, res) => {
    try {
      if (!req.files || req.files.length === 0) {
        return res.status(400).json({ message: 'No files uploaded' });
      }

      const { category = 'general', pageId = '', sectionId = '', description = '' } = req.body;
      const uploadedImages = [];

      for (const file of req.files) {
        const imageData = {
          filename: file.filename,
          originalName: file.originalname,
          path: `/uploads/${file.filename}`,
          size: file.size,
          mimeType: file.mimetype,
          category,
          pageId: pageId || null,
          sectionId: sectionId || null,
          description: description || null,
          uploadedBy: req.admin.id,
        };

        const uploadedImage = await storage.uploadImage(imageData);
        uploadedImages.push(uploadedImage);
      }

      res.json({ images: uploadedImages });
    } catch (error) {
      console.error('Error uploading images:', error);
      res.status(500).json({ message: 'Failed to upload images' });
    }
  });

  // Delete image (admin)
  app.delete('/api/admin/images/:id', authenticateAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const image = await storage.getImage(id);

      if (!image) {
        return res.status(404).json({ message: 'Image not found' });
      }

      // Delete file from filesystem
      const filePath = path.join(uploadDir, path.basename(image.path));
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }

      const deleted = await storage.deleteImage(id);
      if (!deleted) {
        return res.status(404).json({ message: 'Image not found' });
      }

      res.json({ message: 'Image deleted successfully' });
    } catch (error) {
      console.error('Error deleting image:', error);
      res.status(500).json({ message: 'Failed to delete image' });
    }
  });

  // Public API to get experiences
  app.get('/api/experiences', async (req, res) => {
    try {
      const experiences = await storage.getExperiences();
      res.json(experiences);
    } catch (error) {
      console.error('Error fetching experiences:', error);
      res.status(500).json({ message: 'Failed to fetch experiences' });
    }
  });

  // Get specific experience by ID
  app.get('/api/experiences/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const experience = await storage.getExperience(id);

      if (!experience) {
        return res.status(404).json({ message: 'Experience not found' });
      }

      res.json(experience);
    } catch (error) {
      console.error('Error fetching experience:', error);
      res.status(500).json({ message: 'Failed to fetch experience' });
    }
  });

  // PAGE BUILDER API ROUTES

  // Pages
  app.get('/api/admin/pages', authenticateAdmin, async (req, res) => {
    try {
      const pages = await storage.getPages();
      res.json(pages);
    } catch (error) {
      console.error('Error fetching pages:', error);
      res.status(500).json({ message: 'Failed to fetch pages' });
    }
  });

  app.get('/api/admin/pages/:id', authenticateAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const page = await storage.getPage(id);

      if (!page) {
        return res.status(404).json({ message: 'Page not found' });
      }

      res.json(page);
    } catch (error) {
      console.error('Error fetching page:', error);
      res.status(500).json({ message: 'Failed to fetch page' });
    }
  });

  app.post('/api/admin/pages', authenticateAdmin, async (req, res) => {
    try {
      const validatedData = insertPageSchema.parse(req.body);
      const page = await storage.createPage(validatedData);
      res.json(page);
    } catch (error) {
      console.error('Error creating page:', error);
      res.status(500).json({ message: 'Failed to create page' });
    }
  });

  app.put('/api/admin/pages/:id', authenticateAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const page = await storage.updatePage(id, req.body);

      if (!page) {
        return res.status(404).json({ message: 'Page not found' });
      }

      res.json(page);
    } catch (error) {
      console.error('Error updating page:', error);
      res.status(500).json({ message: 'Failed to update page' });
    }
  });

  app.delete('/api/admin/pages/:id', authenticateAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deletePage(id);

      if (!deleted) {
        return res.status(404).json({ message: 'Page not found' });
      }

      res.json({ message: 'Page deleted successfully' });
    } catch (error) {
      console.error('Error deleting page:', error);
      res.status(500).json({ message: 'Failed to delete page' });
    }
  });

  // Page Blocks
  app.get('/api/admin/page-blocks/:pageId', authenticateAdmin, async (req, res) => {
    try {
      const pageId = parseInt(req.params.pageId);
      const blocks = await storage.getPageBlocks(pageId);
      res.json(blocks);
    } catch (error) {
      console.error('Error fetching page blocks:', error);
      res.status(500).json({ message: 'Failed to fetch page blocks' });
    }
  });

  app.post('/api/admin/page-blocks', authenticateAdmin, async (req, res) => {
    try {
      const validatedData = insertPageBlockSchema.parse(req.body);
      const block = await storage.createPageBlock(validatedData);
      res.json(block);
    } catch (error) {
      console.error('Error creating page block:', error);
      res.status(500).json({ message: 'Failed to create page block' });
    }
  });

  app.put('/api/admin/page-blocks/:id', authenticateAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const block = await storage.updatePageBlock(id, req.body);

      if (!block) {
        return res.status(404).json({ message: 'Page block not found' });
      }

      res.json(block);
    } catch (error) {
      console.error('Error updating page block:', error);
      res.status(500).json({ message: 'Failed to update page block' });
    }
  });

  app.delete('/api/admin/page-blocks/:id', authenticateAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deletePageBlock(id);

      if (!deleted) {
        return res.status(404).json({ message: 'Page block not found' });
      }

      res.json({ message: 'Page block deleted successfully' });
    } catch (error) {
      console.error('Error deleting page block:', error);
      res.status(500).json({ message: 'Failed to delete page block' });
    }
  });

  app.post('/api/admin/page-blocks/reorder', authenticateAdmin, async (req, res) => {
    try {
      const { pageId, blockIds } = req.body;
      await storage.reorderPageBlocks(pageId, blockIds);
      res.json({ message: 'Page blocks reordered successfully' });
    } catch (error) {
      console.error('Error reordering page blocks:', error);
      res.status(500).json({ message: 'Failed to reorder page blocks' });
    }
  });

  // Block Templates
  app.get('/api/admin/block-templates', authenticateAdmin, async (req, res) => {
    try {
      const templates = await storage.getBlockTemplates();
      res.json(templates);
    } catch (error) {
      console.error('Error fetching block templates:', error);
      res.status(500).json({ message: 'Failed to fetch block templates' });
    }
  });

  app.post('/api/admin/block-templates', authenticateAdmin, async (req, res) => {
    try {
      const validatedData = insertBlockTemplateSchema.parse(req.body);
      const template = await storage.createBlockTemplate(validatedData);
      res.json(template);
    } catch (error) {
      console.error('Error creating block template:', error);
      res.status(500).json({ message: 'Failed to create block template' });
    }
  });

  app.put('/api/admin/block-templates/:id', authenticateAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const template = await storage.updateBlockTemplate(id, req.body);

      if (!template) {
        return res.status(404).json({ message: 'Block template not found' });
      }

      res.json(template);
    } catch (error) {
      console.error('Error updating block template:', error);
      res.status(500).json({ message: 'Failed to update block template' });
    }
  });

  app.delete('/api/admin/block-templates/:id', authenticateAdmin, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteBlockTemplate(id);

      if (!deleted) {
        return res.status(404).json({ message: 'Block template not found' });
      }

      res.json({ message: 'Block template deleted successfully' });
    } catch (error) {
      console.error('Error deleting block template:', error);
      res.status(500).json({ message: 'Failed to delete block template' });
    }
  });

  // Public API to get published pages
  app.get('/api/pages', async (req, res) => {
    try {
      const pages = await storage.getPages();
      const publishedPages = pages.filter(page => page.isPublished);
      res.json(publishedPages);
    } catch (error) {
      console.error('Error fetching published pages:', error);
      res.status(500).json({ message: 'Failed to fetch published pages' });
    }
  });

  app.get('/api/pages/:slug', async (req, res) => {
    try {
      const slug = req.params.slug;
      const page = await storage.getPageBySlug(slug);

      if (!page || !page.isPublished) {
        return res.status(404).json({ message: 'Page not found' });
      }

      const blocks = await storage.getPageBlocks(page.id);
      const visibleBlocks = blocks.filter(block => block.isVisible);

      res.json({ page, blocks: visibleBlocks });
    } catch (error) {
      console.error('Error fetching published page:', error);
      res.status(500).json({ message: 'Failed to fetch published page' });
    }
  });

  // Quote request endpoint
  app.post('/api/send-quote-request', rateLimitMiddleware, async (req, res) => {
    try {
      const {
        fullName,
        email,
        phone,
        contactMethod,
        dateFrom,
        dateTo,
        destinations,
        experienceType,
        numberOfTravelers,
        accommodationPreference,
        specialRequests,
        budget
      } = req.body;

      if (!fullName || !email || !contactMethod || !dateFrom || !dateTo || !destinations || !experienceType?.length || !numberOfTravelers || !accommodationPreference?.length) {
        return res.status(400).json({
          success: false,
          message: 'Please fill in all required fields'
        });
      }

      // Create email content
      const emailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #2c5530; border-bottom: 2px solid #2c5530; padding-bottom: 10px;">
            New Quote Request from ${fullName}
          </h2>

          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #2c5530; margin-top: 0;">Contact Information</h3>
            <p><strong>Name:</strong> ${fullName}</p>
            <p><strong>Email:</strong> ${email}</p>
            ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
            <p><strong>Preferred Contact Method:</strong> ${contactMethod}</p>
          </div>

          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #2c5530; margin-top: 0;">Travel Details</h3>
            <p><strong>Travel Dates:</strong> ${dateFrom} to ${dateTo}</p>
            <p><strong>Destination(s):</strong> ${destinations}</p>
            <p><strong>Number of Travelers:</strong> ${numberOfTravelers}</p>
            ${budget ? `<p><strong>Budget:</strong> ${budget}</p>` : ''}
          </div>

          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #2c5530; margin-top: 0;">Experience Preferences</h3>
            <p><strong>Experience Type(s):</strong></p>
            <ul>
              ${experienceType.map((exp: string) => `<li>${exp}</li>`).join('')}
            </ul>
            <p><strong>Accommodation Preference(s):</strong></p>
            <ul>
              ${accommodationPreference.map((acc: string) => `<li>${acc}</li>`).join('')}
            </ul>
          </div>

          ${specialRequests ? `
            <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #2c5530; margin-top: 0;">Special Requests</h3>
              <p>${specialRequests}</p>
            </div>
          ` : ''}

          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 12px;">
            <p>This quote request was submitted through the Soléi Travel website on ${new Date().toLocaleString()}.</p>
          </div>
        </div>
      `;

      // Send email
      await sendEmail({
        to: 'hello@solei.com',
        from: 'noreply@solei.com',
        subject: `New Quote Request from ${fullName}`,
        html: emailHtml
      });

      res.json({
        success: true,
        message: 'Quote request submitted successfully'
      });

    } catch (error) {
      console.error('Error processing quote request:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to process quote request'
      });
    }
  });

  // Initialize Salt Sanctuary image
  try {
    const saltSanctuaryImage = {
      filename: 'solei-salt-sanctuary.jpg',
      originalName: 'Soléi-old -own_1758458592075.jpg',
      path: '/attached_assets/solei-salt-sanctuary.jpg',
      size: 170844,
      mimeType: 'image/jpeg',
      category: 'experience',
      pageId: 'homepage',
      sectionId: 'salt-sanctuary',
      description: 'Salt Sanctuary hero image showing luxury interior with traditional design',
      uploadedBy: null,
    };
    await storage.uploadImage(saltSanctuaryImage);
  } catch (error) {
    console.log('Salt Sanctuary image already exists or error adding:', error.message);
  }

  const httpServer = createServer(app);
  return httpServer;
}
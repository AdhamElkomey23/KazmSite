import type { Express } from "express";
import { createServer, type Server } from "http";
import express from "express";
import multer from "multer";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import path from "path";
import fs from "fs";
import { storage } from "./storage";
import { insertExperienceSchema, updateExperienceSchema, insertImageSchema } from "@shared/schema";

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

  const httpServer = createServer(app);
  return httpServer;
}

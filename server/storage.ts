import {
  users,
  admins,
  uploadedImages,
  experiences,
  type User,
  type InsertUser,
  type Admin,
  type InsertAdmin,
  type UploadedImage,
  type InsertImage,
  type Experience,
  type InsertExperience,
  type UpdateExperience,
} from "@shared/schema";

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Admin operations
  getAdmin(id: number): Promise<Admin | undefined>;
  getAdminByUsername(username: string): Promise<Admin | undefined>;
  createAdmin(admin: InsertAdmin): Promise<Admin>;
  
  // Image operations
  uploadImage(image: InsertImage): Promise<UploadedImage>;
  getImages(category?: string, pageId?: string): Promise<UploadedImage[]>;
  getImage(id: number): Promise<UploadedImage | undefined>;
  deleteImage(id: number): Promise<boolean>;
  
  // Experience operations
  getExperiences(): Promise<Experience[]>;
  getExperience(id: number): Promise<Experience | undefined>;
  getExperienceByTitle(title: string): Promise<Experience | undefined>;
  createExperience(experience: InsertExperience): Promise<Experience>;
  updateExperience(id: number, updates: UpdateExperience): Promise<Experience | undefined>;
  deleteExperience(id: number): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private admins: Map<number, Admin>;
  private images: Map<number, UploadedImage>;
  private experiencesMap: Map<number, Experience>;
  private currentUserId: number;
  private currentAdminId: number;
  private currentImageId: number;
  private currentExperienceId: number;

  constructor() {
    this.users = new Map();
    this.admins = new Map();
    this.images = new Map();
    this.experiencesMap = new Map();
    this.currentUserId = 1;
    this.currentAdminId = 1;
    this.currentImageId = 1;
    this.currentExperienceId = 1;
    
    // Create default admin user
    this.createDefaultAdmin();
    
    // Initialize with default experiences
    this.initializeDefaultExperiences();
  }

  private async createDefaultAdmin() {
    const bcrypt = await import('bcryptjs');
    const hashedPassword = await bcrypt.hash('admin123', 10);
    
    const defaultAdmin: Admin = {
      id: this.currentAdminId++,
      username: 'admin',
      password: hashedPassword,
      email: 'admin@solei.com',
      createdAt: new Date(),
    };
    
    this.admins.set(defaultAdmin.id, defaultAdmin);
  }

  private async initializeDefaultExperiences() {
    const defaultExperiences: Omit<Experience, 'id'>[] = [
      {
        title: "Salt Lake Float Therapy",
        category: "Salt Lakes",
        pricePerPerson: "65",
        duration: "90 mins",
        maxGuests: 8,
        minAge: 12,
        difficulty: "Easy",
        summary: "Float effortlessly in mineral-rich salt lakes with therapeutic properties.",
        description: "Immerse yourself in the healing waters of Siwa's famous salt lakes. The high mineral content allows you to float effortlessly while absorbing beneficial salts and minerals through your skin. This natural therapy has been used for centuries to treat skin conditions and promote relaxation.",
        imageUrl: "/attached_assets/Salt Lake Float Therapy_1751926016176.mp4",
        videoUrl: "/attached_assets/Salt Lake Float Therapy_1751926016176.mp4",
        mediaType: "video",
        eco: true,
        luxury: false,
        wellness: true,
        isActive: true,
        updatedAt: new Date(),
      },
      {
        title: "Oracle Temple Pilgrimage",
        category: "Culture & History",
        pricePerPerson: "75",
        duration: "3 hrs",
        maxGuests: 12,
        minAge: 8,
        difficulty: "Easy",
        summary: "Explore the ancient Oracle Temple where Alexander the Great sought divine guidance.",
        description: "Visit the legendary Temple of the Oracle, one of the most important religious sites in ancient Egypt. Walk in the footsteps of Alexander the Great and learn about the sacred rituals that took place here.",
        imageUrl: "/attached_assets/Siwa Oracle Temple_1751926882739.jpg",
        videoUrl: null,
        mediaType: "image",
        eco: true,
        luxury: false,
        wellness: false,
        isActive: true,
        updatedAt: new Date(),
      },
    ];

    for (const experience of defaultExperiences) {
      const experienceWithId: Experience = {
        ...experience,
        id: this.currentExperienceId++,
      };
      this.experiencesMap.set(experienceWithId.id, experienceWithId);
    }
  }

  // User operations
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Admin operations
  async getAdmin(id: number): Promise<Admin | undefined> {
    return this.admins.get(id);
  }

  async getAdminByUsername(username: string): Promise<Admin | undefined> {
    return Array.from(this.admins.values()).find(
      (admin) => admin.username === username,
    );
  }

  async createAdmin(insertAdmin: InsertAdmin): Promise<Admin> {
    const bcrypt = await import('bcryptjs');
    const hashedPassword = await bcrypt.hash(insertAdmin.password, 10);
    
    const id = this.currentAdminId++;
    const admin: Admin = {
      ...insertAdmin,
      password: hashedPassword,
      id,
      createdAt: new Date(),
    };
    this.admins.set(id, admin);
    return admin;
  }

  // Image operations
  async uploadImage(insertImage: InsertImage): Promise<UploadedImage> {
    const id = this.currentImageId++;
    const image: UploadedImage = {
      ...insertImage,
      pageId: insertImage.pageId || null,
      sectionId: insertImage.sectionId || null,
      description: insertImage.description || null,
      uploadedBy: insertImage.uploadedBy || null,
      id,
      uploadedAt: new Date(),
    };
    this.images.set(id, image);
    return image;
  }

  async getImages(category?: string, pageId?: string): Promise<UploadedImage[]> {
    const allImages = Array.from(this.images.values());
    
    if (category && pageId) {
      return allImages.filter(img => img.category === category && img.pageId === pageId);
    }
    if (category) {
      return allImages.filter(img => img.category === category);
    }
    if (pageId) {
      return allImages.filter(img => img.pageId === pageId);
    }
    
    return allImages;
  }

  async getImage(id: number): Promise<UploadedImage | undefined> {
    return this.images.get(id);
  }

  async deleteImage(id: number): Promise<boolean> {
    return this.images.delete(id);
  }

  // Experience operations
  async getExperiences(): Promise<Experience[]> {
    return Array.from(this.experiencesMap.values()).filter(exp => exp.isActive);
  }

  async getExperience(id: number): Promise<Experience | undefined> {
    return this.experiencesMap.get(id);
  }

  async getExperienceByTitle(title: string): Promise<Experience | undefined> {
    return Array.from(this.experiencesMap.values()).find(
      (experience) => experience.title === title,
    );
  }

  async createExperience(insertExperience: InsertExperience): Promise<Experience> {
    const id = this.currentExperienceId++;
    const experience: Experience = {
      maxGuests: 8,
      minAge: 12,
      difficulty: 'Easy',
      eco: false,
      luxury: false,
      wellness: false,
      isActive: true,
      mediaType: 'image',
      ...insertExperience,
      imageUrl: insertExperience.imageUrl || null,
      videoUrl: insertExperience.videoUrl || null,
      id,
      updatedAt: new Date(),
    };
    this.experiencesMap.set(id, experience);
    return experience;
  }

  async updateExperience(id: number, updates: UpdateExperience): Promise<Experience | undefined> {
    const existing = this.experiencesMap.get(id);
    if (!existing) return undefined;

    const updated: Experience = {
      ...existing,
      ...updates,
      id,
      updatedAt: new Date(),
    };
    
    this.experiencesMap.set(id, updated);
    return updated;
  }

  async deleteExperience(id: number): Promise<boolean> {
    const experience = this.experiencesMap.get(id);
    if (!experience) return false;
    
    // Soft delete
    const updated = {
      ...experience,
      isActive: false,
      updatedAt: new Date(),
    };
    
    this.experiencesMap.set(id, updated);
    return true;
  }
}

export const storage = new MemStorage();

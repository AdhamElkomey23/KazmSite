import {
  users,
  admins,
  uploadedImages,
  experiences,
  pages,
  pageBlocks,
  blockTemplates,
  hotels,
  videos,
  type User,
  type InsertUser,
  type Admin,
  type InsertAdmin,
  type UploadedImage,
  type InsertImage,
  type Experience,
  type InsertExperience,
  type UpdateExperience,
  type Page,
  type InsertPage,
  type PageBlock,
  type InsertPageBlock,
  type BlockTemplate,
  type InsertBlockTemplate,
  type Hotel,
  type InsertHotel,
  type UpdateHotel,
  type Video,
  type InsertVideo,
  type UpdateVideo,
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
  
  // Page Builder operations
  getPages(): Promise<Page[]>;
  getPage(id: number): Promise<Page | undefined>;
  getPageBySlug(slug: string): Promise<Page | undefined>;
  createPage(page: InsertPage): Promise<Page>;
  updatePage(id: number, updates: Partial<InsertPage>): Promise<Page | undefined>;
  deletePage(id: number): Promise<boolean>;
  
  // Page Block operations
  getPageBlocks(pageId: number): Promise<PageBlock[]>;
  getPageBlock(id: number): Promise<PageBlock | undefined>;
  createPageBlock(block: InsertPageBlock): Promise<PageBlock>;
  updatePageBlock(id: number, updates: Partial<InsertPageBlock>): Promise<PageBlock | undefined>;
  deletePageBlock(id: number): Promise<boolean>;
  reorderPageBlocks(pageId: number, blockIds: number[]): Promise<void>;
  
  // Block Template operations
  getBlockTemplates(): Promise<BlockTemplate[]>;
  getBlockTemplate(id: number): Promise<BlockTemplate | undefined>;
  createBlockTemplate(template: InsertBlockTemplate): Promise<BlockTemplate>;
  updateBlockTemplate(id: number, updates: Partial<InsertBlockTemplate>): Promise<BlockTemplate | undefined>;
  deleteBlockTemplate(id: number): Promise<boolean>;
  
  // Hotel operations
  getHotels(): Promise<Hotel[]>;
  getHotel(id: number): Promise<Hotel | undefined>;
  getHotelBySlug(slug: string): Promise<Hotel | undefined>;
  getHotelsByDestination(destination: string): Promise<Hotel[]>;
  createHotel(hotel: InsertHotel): Promise<Hotel>;
  updateHotel(id: number, updates: UpdateHotel): Promise<Hotel | undefined>;
  deleteHotel(id: number): Promise<boolean>;
  
  // Video operations
  getVideos(): Promise<Video[]>;
  getVideo(id: number): Promise<Video | undefined>;
  getVideoBySlug(slug: string): Promise<Video | undefined>;
  getVideosByCategory(category: string): Promise<Video[]>;
  createVideo(video: InsertVideo): Promise<Video>;
  updateVideo(id: number, updates: UpdateVideo): Promise<Video | undefined>;
  deleteVideo(id: number): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private admins: Map<number, Admin>;
  private images: Map<number, UploadedImage>;
  private experiencesMap: Map<number, Experience>;
  private pagesMap: Map<number, Page>;
  private pageBlocksMap: Map<number, PageBlock>;
  private blockTemplatesMap: Map<number, BlockTemplate>;
  private hotelsMap: Map<number, Hotel>;
  private videosMap: Map<number, Video>;
  private currentUserId: number;
  private currentAdminId: number;
  private currentImageId: number;
  private currentExperienceId: number;
  private currentPageId: number;
  private currentPageBlockId: number;
  private currentBlockTemplateId: number;
  private currentHotelId: number;
  private currentVideoId: number;

  constructor() {
    this.users = new Map();
    this.admins = new Map();
    this.images = new Map();
    this.experiencesMap = new Map();
    this.pagesMap = new Map();
    this.pageBlocksMap = new Map();
    this.blockTemplatesMap = new Map();
    this.hotelsMap = new Map();
    this.videosMap = new Map();
    this.currentUserId = 1;
    this.currentAdminId = 1;
    this.currentImageId = 1;
    this.currentExperienceId = 1;
    this.currentPageId = 1;
    this.currentPageBlockId = 1;
    this.currentBlockTemplateId = 1;
    this.currentHotelId = 1;
    this.currentVideoId = 1;
    
    // Create default admin user
    this.createDefaultAdmin();
    
    // Initialize with default experiences
    this.initializeDefaultExperiences();
    
    // Initialize page builder templates
    this.initializeBlockTemplates();
    
    // Initialize with default hotels
    this.initializeDefaultHotels();
    
    // Initialize with default videos
    this.initializeDefaultVideos();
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
      // North Coast Experiences
      {
        title: "Sunset Yacht Charter",
        category: "Water Sports",
        pricePerPerson: "200",
        priceFor2: null,
        priceFor3: null,
        priceFor4: null,
        priceFor5: null,
        priceFor6: null,
        priceFor7: null,
        priceFor8: null,
        duration: "4 hours",
        maxGuests: 8,
        minAge: 12,
        difficulty: "Easy",
        summary: "Private yacht experience along the pristine coastline",
        description: "Sail along Egypt's stunning North Coast aboard a luxury yacht as the sun sets over the Mediterranean. Enjoy premium refreshments, water activities, and breathtaking coastal views on this unforgettable maritime adventure.",
        imageUrl: "/attached_assets/sunset-yacht-ride_1754269442675.mp4",
        videoUrl: "/attached_assets/sunset-yacht-ride_1754269442675.mp4",
        mediaType: "video",
        eco: false,
        luxury: true,
        wellness: false,
        isActive: true,
        updatedAt: new Date(),
      },
      {
        title: "Beach Club Experience",
        category: "Relaxation",
        pricePerPerson: "150",
        priceFor2: null,
        priceFor3: null,
        priceFor4: null,
        priceFor5: null,
        priceFor6: null,
        priceFor7: null,
        priceFor8: null,
        duration: "Full day",
        maxGuests: 8,
        minAge: 12,
        difficulty: "Easy",
        summary: "Exclusive access to premium beach clubs",
        description: "Relax in style at the North Coast's most exclusive beach clubs. Enjoy VIP cabana service, gourmet cuisine, refreshing cocktails, and access to pristine private beaches with crystal-clear waters.",
        imageUrl: "/attached_assets/Beach Club Experience_1754270187133.mp4",
        videoUrl: "/attached_assets/Beach Club Experience_1754270187133.mp4",
        mediaType: "video",
        eco: false,
        luxury: true,
        wellness: false,
        isActive: true,
        updatedAt: new Date(),
      },
      {
        title: "Water Sports Adventure",
        category: "Water Sports",
        pricePerPerson: "120",
        priceFor2: null,
        priceFor3: null,
        priceFor4: null,
        priceFor5: null,
        priceFor6: null,
        priceFor7: null,
        priceFor8: null,
        duration: "Half day",
        maxGuests: 8,
        minAge: 12,
        difficulty: "Easy",
        summary: "Thrilling water activities for adventure seekers",
        description: "Experience the Mediterranean's crystal waters through exciting activities including jet skiing, parasailing, windsurfing, and diving. Professional instructors ensure safety while maximizing the thrill.",
        imageUrl: "/attached_assets/water-sport-adventure_1754269930685.mp4",
        videoUrl: "/attached_assets/water-sport-adventure_1754269930685.mp4",
        mediaType: "video",
        eco: false,
        luxury: false,
        wellness: false,
        isActive: true,
        updatedAt: new Date(),
      },
      {
        title: "Coastal Dining Experience",
        category: "Dining",
        pricePerPerson: "80",
        priceFor2: null,
        priceFor3: null,
        priceFor4: null,
        priceFor5: null,
        priceFor6: null,
        priceFor7: null,
        priceFor8: null,
        duration: "2-3 hours",
        maxGuests: 8,
        minAge: 12,
        difficulty: "Easy",
        summary: "Gourmet Mediterranean cuisine with ocean views",
        description: "Savor fresh seafood and Mediterranean specialties at beachfront restaurants. Experience culinary excellence while dining with your toes in the sand and the sound of waves as your soundtrack.",
        imageUrl: "/attached_assets/beach_1754271424219.mp4",
        videoUrl: "/attached_assets/beach_1754271424219.mp4",
        mediaType: "video",
        eco: false,
        luxury: true,
        wellness: false,
        isActive: true,
        updatedAt: new Date(),
      },
      {
        title: "Spa & Wellness Retreat",
        category: "Wellness",
        pricePerPerson: "180",
        priceFor2: null,
        priceFor3: null,
        priceFor4: null,
        priceFor5: null,
        priceFor6: null,
        priceFor7: null,
        priceFor8: null,
        duration: "2-4 hours",
        maxGuests: 8,
        minAge: 12,
        difficulty: "Easy",
        summary: "Rejuvenating treatments with sea-inspired therapies",
        description: "Indulge in world-class spa treatments featuring marine-based therapies, aromatherapy massages, and wellness rituals designed to refresh your body and mind in luxurious beachfront settings.",
        imageUrl: "/attached_assets/Spa & Wellness Retreat_1754271102938.mp4",
        videoUrl: "/attached_assets/Spa & Wellness Retreat_1754271102938.mp4",
        mediaType: "video",
        eco: false,
        luxury: true,
        wellness: true,
        isActive: true,
        updatedAt: new Date(),
      },
      {
        title: "Marina Nightlife",
        category: "Nightlife",
        pricePerPerson: "100",
        priceFor2: null,
        priceFor3: null,
        priceFor4: null,
        priceFor5: null,
        priceFor6: null,
        priceFor7: null,
        priceFor8: null,
        duration: "Evening",
        maxGuests: 8,
        minAge: 18,
        difficulty: "Easy",
        summary: "Vibrant evening entertainment at luxury marinas",
        description: "Experience the North Coast's sophisticated nightlife scene at world-class marinas. Enjoy craft cocktails, live music, and dancing under the stars with stunning yacht-filled harbor views.",
        imageUrl: "/attached_assets/el gouna nightlife_1754270925465.mp4",
        videoUrl: "/attached_assets/el gouna nightlife_1754270925465.mp4",
        mediaType: "video",
        eco: false,
        luxury: true,
        wellness: false,
        isActive: true,
        updatedAt: new Date(),
      },
      // Siwa Oasis Experiences
      {
        title: "Sunset Sand-Surfing",
        category: "Desert & Dunes",
        pricePerPerson: "85",
        priceFor2: null,
        priceFor3: null,
        priceFor4: null,
        priceFor5: null,
        priceFor6: null,
        priceFor7: null,
        priceFor8: null,
        duration: "2 hrs",
        maxGuests: 8,
        minAge: 12,
        difficulty: "Medium",
        summary: "Ride down golden dunes on custom boards as the sun dips behind the Great Sand Sea.",
        description: "Experience the thrill of sand surfing down the massive dunes of the Great Sand Sea. Our expert guides provide custom sand boards and safety equipment for an unforgettable desert adventure. Watch the sunset paint the dunes in golden hues while you glide down the soft sand slopes.",
        imageUrl: "/attached_assets/siwa_1751042722081.mp4",
        videoUrl: "/attached_assets/siwa_1751042722081.mp4",
        mediaType: "video",
        eco: false,
        luxury: true,
        wellness: false,
        isActive: true,
        updatedAt: new Date(),
      },
      {
        title: "Salt Lake Float Therapy",
        category: "Salt Lakes",
        pricePerPerson: "65",
        priceFor2: null,
        priceFor3: null,
        priceFor4: null,
        priceFor5: null,
        priceFor6: null,
        priceFor7: null,
        priceFor8: null,
        duration: "90 mins",
        maxGuests: 8,
        minAge: 12,
        difficulty: "Easy",
        summary: "Float effortlessly in mineral-rich salt lakes with therapeutic properties.",
        description: "Immerse yourself in the healing waters of Siwa's famous salt lakes. The high mineral content allows you to float effortlessly while absorbing beneficial salts and minerals through your skin. This natural therapy has been used for centuries to treat skin conditions and promote relaxation.",
        imageUrl: "/attached_assets/floating-in-spring_1753576589836.jpeg",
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
        priceFor2: null,
        priceFor3: null,
        priceFor4: null,
        priceFor5: null,
        priceFor6: null,
        priceFor7: null,
        priceFor8: null,
        duration: "3 hrs",
        maxGuests: 12,
        minAge: 8,
        difficulty: "Easy",
        summary: "Explore the ancient Oracle Temple where Alexander the Great sought divine guidance.",
        description: "Visit the legendary Temple of the Oracle, one of the most important religious sites in ancient Egypt. Walk in the footsteps of Alexander the Great and learn about the sacred rituals that took place here. Our expert guides share the fascinating history and mythology of this UNESCO World Heritage site.",
        imageUrl: "/attached_assets/Siwa Oracle Temple_1751926882739.jpg",
        videoUrl: null,
        mediaType: "image",
        eco: true,
        luxury: false,
        wellness: false,
        isActive: true,
        updatedAt: new Date(),
      },
      {
        title: "Desert Stargazing Experience",
        category: "Romance & Adventure",
        pricePerPerson: "120",
        priceFor2: null,
        priceFor3: null,
        priceFor4: null,
        priceFor5: null,
        priceFor6: null,
        priceFor7: null,
        priceFor8: null,
        duration: "4 hrs",
        maxGuests: 8,
        minAge: 12,
        difficulty: "Easy",
        summary: "Where the infinite sky becomes your evening's entertainment.",
        description: "Far from city lights, the desert opens up into a celestial theatre. As you recline on soft cushions or settle into wicker chairs, the cool night air brushes against your skin. The first stars twinkle shyly before the heavens erupt into a dazzling display—the Milky Way stretching like a luminous river across the inky black.",
        imageUrl: "/attached_assets/IMG_7483_1754739536174.JPG",
        videoUrl: null,
        mediaType: "image",
        eco: false,
        luxury: true,
        wellness: false,
        isActive: true,
        updatedAt: new Date(),
      },
      {
        title: "Cleopatra Spring Soak",
        category: "Wellness",
        pricePerPerson: "75",
        priceFor2: null,
        priceFor3: null,
        priceFor4: null,
        priceFor5: null,
        priceFor6: null,
        priceFor7: null,
        priceFor8: null,
        duration: "2 hrs",
        maxGuests: 8,
        minAge: 12,
        difficulty: "Easy",
        summary: "Bathe in the legendary spring where Cleopatra once relaxed.",
        description: "Nestled among fragrant date palms and sun-bleached palm fronds, Cleopatra Spring offers a serene oasis experience where ancient royalty once bathed. The naturally warm, mineral-rich waters bubble up from deep underground, creating a perfect circular pool surrounded by lush greenery.",
        imageUrl: "/attached_assets/cleopatra-spring-soak.jpg",
        videoUrl: null,
        mediaType: "image",
        eco: true,
        luxury: true,
        wellness: true,
        isActive: true,
        updatedAt: new Date(),
      },
      {
        title: "Desert Breathwork Meditation",
        category: "Wellness",
        pricePerPerson: "90",
        priceFor2: null,
        priceFor3: null,
        priceFor4: null,
        priceFor5: null,
        priceFor6: null,
        priceFor7: null,
        priceFor8: null,
        duration: "2.5 hrs",
        maxGuests: 8,
        minAge: 12,
        difficulty: "Easy",
        summary: "Guided breathwork sessions in the heart of the Western Desert.",
        description: "Immerse yourself in the stillness of the Western Desert with guided breathwork meditation sessions. Connect with ancient wisdom traditions while practicing conscious breathing techniques surrounded by the vast silence of the Sahara.",
        imageUrl: "/attached_assets/meditation_1753577650273.jpg",
        videoUrl: null,
        mediaType: "image",
        eco: true,
        luxury: false,
        wellness: true,
        isActive: true,
        updatedAt: new Date(),
      },
      {
        title: "Sleeping Under the Stars",
        category: "Adventure & Romance",
        pricePerPerson: "150",
        priceFor2: null,
        priceFor3: null,
        priceFor4: null,
        priceFor5: null,
        priceFor6: null,
        priceFor7: null,
        priceFor8: null,
        duration: "Overnight (6 PM - 8 AM)",
        maxGuests: 6,
        minAge: 12,
        difficulty: "Easy",
        summary: "Experience the magic of the Siwa Oasis night sky in an intimate desert camping adventure.",
        description: "Under the vast Siwa Oasis sky, sleeping beneath the stars is nothing short of magical. As the desert night embraces you, the air turns cool and still, carrying only the soft whisper of the wind through the dunes. Above, the Milky Way stretches like a river of diamonds, so vivid it feels close enough to touch.",
        imageUrl: "/attached_assets/siwa-desert_1754736103389.jpg",
        videoUrl: null,
        mediaType: "image",
        eco: false,
        luxury: true,
        wellness: false,
        isActive: true,
        updatedAt: new Date(),
      },
      {
        title: "Sunset Horseback Ride",
        category: "Romance & Adventure",
        pricePerPerson: "95",
        priceFor2: null,
        priceFor3: null,
        priceFor4: null,
        priceFor5: null,
        priceFor6: null,
        priceFor7: null,
        priceFor8: null,
        duration: "2.5 hrs",
        maxGuests: 8,
        minAge: 14,
        difficulty: "Medium",
        summary: "A private horseback ride at sunset in Siwa is pure desert poetry.",
        description: "Your journey begins beneath the swaying palms, where the scent of date trees mingles with the warm desert breeze. As you ride out of the oasis, the golden light softens, and the horizon begins to glow with the colours of an approaching sunset.",
        imageUrl: "/attached_assets/sunset-horse riding_1754739000614.jpg",
        videoUrl: null,
        mediaType: "image",
        eco: true,
        luxury: false,
        wellness: false,
        isActive: true,
        updatedAt: new Date(),
      },
      {
        title: "Flamingo Watching Experience",
        category: "Nature & Wildlife",
        pricePerPerson: "85",
        priceFor2: null,
        priceFor3: null,
        priceFor4: null,
        priceFor5: null,
        priceFor6: null,
        priceFor7: null,
        priceFor8: null,
        duration: "3 hrs",
        maxGuests: 8,
        minAge: 8,
        difficulty: "Easy",
        summary: "A serene encounter with nature's elegance.",
        description: "At dawn or dusk, when the desert sky blushes in shades of gold and rose, the salt lakes of Siwa transform into a living mirror. Here, flocks of graceful flamingos gather, their long necks arching in perfect harmony as they wade through shimmering waters.",
        imageUrl: "/attached_assets/Experience-flamengo_1754739953638.jpg",
        videoUrl: null,
        mediaType: "image",
        eco: true,
        luxury: false,
        wellness: false,
        isActive: true,
        updatedAt: new Date(),
      },
      // Additional Siwa Experiences from siwaExperiences.json
      {
        title: "Traditional Sand Bath Healing",
        category: "Wellbeing",
        pricePerPerson: "55",
        priceFor2: null,
        priceFor3: null,
        priceFor4: null,
        priceFor5: null,
        priceFor6: null,
        priceFor7: null,
        priceFor8: null,
        duration: "45 mins",
        maxGuests: 6,
        minAge: 16,
        difficulty: "Easy",
        summary: "Ancient therapeutic practice using naturally heated desert sand.",
        description: "Experience this traditional healing method where you're buried in naturally heated sand that has absorbed the sun's energy. The therapy improves circulation, relieves joint pain, and detoxifies the body. This ancient practice has been used by desert peoples for centuries.",
        imageUrl: "/attached_assets/Hotel-Beach.jpeg (1)_1751327157755.webp",
        videoUrl: null,
        mediaType: "image",
        eco: true,
        luxury: false,
        wellness: true,
        isActive: true,
        updatedAt: new Date(),
      },
      {
        title: "Date Palm Grove Trek",
        category: "Desert & Dunes",
        pricePerPerson: "70",
        priceFor2: null,
        priceFor3: null,
        priceFor4: null,
        priceFor5: null,
        priceFor6: null,
        priceFor7: null,
        priceFor8: null,
        duration: "2.5 hrs",
        maxGuests: 10,
        minAge: 8,
        difficulty: "Easy",
        summary: "Explore ancient date palm groves and learn traditional cultivation methods.",
        description: "Walk through Siwa's famous date palm groves, some over 1000 years old. Learn about traditional cultivation techniques, taste fresh dates and palm honey, and discover how these trees have sustained life in the oasis for millennia. Perfect for nature lovers and cultural enthusiasts.",
        imageUrl: "/attached_assets/Hotel-Beach.jpeg (1)_1751327157755.webp",
        videoUrl: null,
        mediaType: "image",
        eco: true,
        luxury: false,
        wellness: false,
        isActive: true,
        updatedAt: new Date(),
      },
      {
        title: "Berber Cultural Immersion",
        category: "Culture & History",
        pricePerPerson: "120",
        priceFor2: null,
        priceFor3: null,
        priceFor4: null,
        priceFor5: null,
        priceFor6: null,
        priceFor7: null,
        priceFor8: null,
        duration: "5 hrs",
        maxGuests: 6,
        minAge: 12,
        difficulty: "Easy",
        summary: "Learn traditional crafts and customs with local Berber families.",
        description: "Spend time with local Berber families to learn traditional crafts like basket weaving, pottery, and embroidery. Participate in cooking traditional dishes, learn about Berber customs and language, and gain insight into the authentic desert lifestyle that has endured for generations.",
        imageUrl: "/attached_assets/Hotel-Beach.jpeg (1)_1751327157755.webp",
        videoUrl: null,
        mediaType: "image",
        eco: true,
        luxury: false,
        wellness: false,
        isActive: true,
        updatedAt: new Date(),
      }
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
      priceFor2: null,
      priceFor3: null,
      priceFor4: null,
      priceFor5: null,
      priceFor6: null,
      priceFor7: null,
      priceFor8: null,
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

  // Initialize default block templates
  private async initializeBlockTemplates() {
    const templates = [
      {
        name: "Hero Section",
        blockType: "hero",
        preview: null,
        defaultContent: {
          title: "Welcome to Our Site",
          subtitle: "Discover amazing experiences",
          backgroundImage: "",
          backgroundVideo: "",
          buttonText: "Get Started",
          buttonLink: "#",
          textColor: "#ffffff",
          overlayOpacity: 0.5
        },
        category: "layout"
      },
      {
        name: "Text Block",
        blockType: "text",
        preview: null,
        defaultContent: {
          content: "<p>Your content here...</p>",
          textAlign: "left",
          fontSize: "16px",
          textColor: "#333333",
          backgroundColor: "transparent"
        },
        category: "content"
      },
      {
        name: "Image Block",
        blockType: "image",
        preview: null,
        defaultContent: {
          imageUrl: "",
          alt: "",
          caption: "",
          alignment: "center",
          width: "100%",
          height: "auto"
        },
        category: "media"
      },
      {
        name: "Gallery Block",
        blockType: "gallery",
        preview: null,
        defaultContent: {
          images: [],
          layout: "grid",
          columns: 3,
          spacing: "10px",
          showCaptions: true
        },
        category: "media"
      },
      {
        name: "Video Block",
        blockType: "video",
        preview: null,
        defaultContent: {
          videoUrl: "",
          poster: "",
          autoplay: false,
          controls: true,
          loop: false,
          muted: false
        },
        category: "media"
      }
    ];

    for (const template of templates) {
      const id = this.currentBlockTemplateId++;
      const blockTemplate: BlockTemplate = {
        ...template,
        id,
        createdAt: new Date(),
      };
      this.blockTemplatesMap.set(id, blockTemplate);
    }
  }

  // Page operations
  async getPages(): Promise<Page[]> {
    return Array.from(this.pagesMap.values());
  }

  async getPage(id: number): Promise<Page | undefined> {
    return this.pagesMap.get(id);
  }

  async getPageBySlug(slug: string): Promise<Page | undefined> {
    return Array.from(this.pagesMap.values()).find(page => page.slug === slug);
  }

  async createPage(insertPage: InsertPage): Promise<Page> {
    const id = this.currentPageId++;
    const page: Page = {
      metaDescription: null,
      isPublished: false,
      ...insertPage,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.pagesMap.set(id, page);
    return page;
  }

  async updatePage(id: number, updates: Partial<InsertPage>): Promise<Page | undefined> {
    const existing = this.pagesMap.get(id);
    if (!existing) return undefined;

    const updated: Page = {
      ...existing,
      ...updates,
      id,
      updatedAt: new Date(),
    };
    
    this.pagesMap.set(id, updated);
    return updated;
  }

  async deletePage(id: number): Promise<boolean> {
    const deleted = this.pagesMap.delete(id);
    if (deleted) {
      // Also delete all blocks for this page
      Array.from(this.pageBlocksMap.entries()).forEach(([blockId, block]) => {
        if (block.pageId === id) {
          this.pageBlocksMap.delete(blockId);
        }
      });
    }
    return deleted;
  }

  // Page Block operations
  async getPageBlocks(pageId: number): Promise<PageBlock[]> {
    return Array.from(this.pageBlocksMap.values())
      .filter(block => block.pageId === pageId)
      .sort((a, b) => a.position - b.position);
  }

  async getPageBlock(id: number): Promise<PageBlock | undefined> {
    return this.pageBlocksMap.get(id);
  }

  async createPageBlock(insertBlock: InsertPageBlock): Promise<PageBlock> {
    const id = this.currentPageBlockId++;
    const block: PageBlock = {
      position: 0,
      isVisible: true,
      ...insertBlock,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.pageBlocksMap.set(id, block);
    return block;
  }

  async updatePageBlock(id: number, updates: Partial<InsertPageBlock>): Promise<PageBlock | undefined> {
    const existing = this.pageBlocksMap.get(id);
    if (!existing) return undefined;

    const updated: PageBlock = {
      ...existing,
      ...updates,
      id,
      updatedAt: new Date(),
    };
    
    this.pageBlocksMap.set(id, updated);
    return updated;
  }

  async deletePageBlock(id: number): Promise<boolean> {
    return this.pageBlocksMap.delete(id);
  }

  async reorderPageBlocks(pageId: number, blockIds: number[]): Promise<void> {
    blockIds.forEach((blockId, index) => {
      const block = this.pageBlocksMap.get(blockId);
      if (block && block.pageId === pageId) {
        const updated = {
          ...block,
          position: index,
          updatedAt: new Date(),
        };
        this.pageBlocksMap.set(blockId, updated);
      }
    });
  }

  // Block Template operations
  async getBlockTemplates(): Promise<BlockTemplate[]> {
    return Array.from(this.blockTemplatesMap.values());
  }

  async getBlockTemplate(id: number): Promise<BlockTemplate | undefined> {
    return this.blockTemplatesMap.get(id);
  }

  async createBlockTemplate(insertTemplate: InsertBlockTemplate): Promise<BlockTemplate> {
    const id = this.currentBlockTemplateId++;
    const template: BlockTemplate = {
      category: "general",
      preview: null,
      ...insertTemplate,
      id,
      createdAt: new Date(),
    };
    this.blockTemplatesMap.set(id, template);
    return template;
  }

  async updateBlockTemplate(id: number, updates: Partial<InsertBlockTemplate>): Promise<BlockTemplate | undefined> {
    const existing = this.blockTemplatesMap.get(id);
    if (!existing) return undefined;

    const updated: BlockTemplate = {
      ...existing,
      ...updates,
      id,
    };
    
    this.blockTemplatesMap.set(id, updated);
    return updated;
  }

  async deleteBlockTemplate(id: number): Promise<boolean> {
    return this.blockTemplatesMap.delete(id);
  }

  // Hotel operations
  async getHotels(): Promise<Hotel[]> {
    return Array.from(this.hotelsMap.values()).filter(hotel => hotel.isActive);
  }

  async getHotel(id: number): Promise<Hotel | undefined> {
    return this.hotelsMap.get(id);
  }

  async getHotelBySlug(slug: string): Promise<Hotel | undefined> {
    return Array.from(this.hotelsMap.values()).find(hotel => hotel.slug === slug);
  }

  async getHotelsByDestination(destination: string): Promise<Hotel[]> {
    return Array.from(this.hotelsMap.values())
      .filter(hotel => hotel.destination === destination && hotel.isActive);
  }

  async createHotel(insertHotel: InsertHotel): Promise<Hotel> {
    const id = this.currentHotelId++;
    const hotel: Hotel = {
      eco: false,
      luxury: false,
      isActive: true,
      ...insertHotel,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.hotelsMap.set(id, hotel);
    return hotel;
  }

  async updateHotel(id: number, updates: UpdateHotel): Promise<Hotel | undefined> {
    const existing = this.hotelsMap.get(id);
    if (!existing) return undefined;

    const updated: Hotel = {
      ...existing,
      ...updates,
      id,
      updatedAt: new Date(),
    };
    
    this.hotelsMap.set(id, updated);
    return updated;
  }

  async deleteHotel(id: number): Promise<boolean> {
    return this.hotelsMap.delete(id);
  }

  // Video operations
  async getVideos(): Promise<Video[]> {
    return Array.from(this.videosMap.values()).filter(video => video.isActive);
  }

  async getVideo(id: number): Promise<Video | undefined> {
    return this.videosMap.get(id);
  }

  async getVideoBySlug(slug: string): Promise<Video | undefined> {
    return Array.from(this.videosMap.values()).find(video => video.slug === slug);
  }

  async getVideosByCategory(category: string): Promise<Video[]> {
    return Array.from(this.videosMap.values()).filter(video => 
      video.isActive && video.category.toLowerCase() === category.toLowerCase()
    );
  }

  async createVideo(insertVideo: InsertVideo): Promise<Video> {
    const id = this.currentVideoId++;
    const video: Video = {
      autoplay: false,
      muted: true,
      loop: false,
      controls: false,
      isActive: true,
      ...insertVideo,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.videosMap.set(id, video);
    return video;
  }

  async updateVideo(id: number, updates: UpdateVideo): Promise<Video | undefined> {
    const existing = this.videosMap.get(id);
    if (!existing) return undefined;

    const updated: Video = {
      ...existing,
      ...updates,
      id,
      updatedAt: new Date(),
    };
    
    this.videosMap.set(id, updated);
    return updated;
  }

  async deleteVideo(id: number): Promise<boolean> {
    return this.videosMap.delete(id);
  }

  // Initialize hotel data from JSON files
  private initializeDefaultHotels() {
    const hotelData = [
      // North Coast hotels from resorts.json
      { name: "Address Beach Resort", img: "/attached_assets/Address beach Resort _1758144493080.jpg", blurb: "Chic, beachfront serenity with panoramic sea views and private pool suites", coords: [30.947, 28.461], category: "flagship", description: "Experience unparalleled luxury at Address Beach Resort, where contemporary design meets Mediterranean elegance. Our beachfront sanctuary offers pristine white sand beaches, world-class amenities, and breathtaking sunset views.", amenities: ["Private Pool Suites", "Panoramic Sea Views", "Spa & Wellness", "Fine Dining", "Beach Service"], destination: "north-coast" },
      { name: "Rixos Premium Alamein", img: "/attached_assets/Rixos Premium Alamein_1758143858817.png", blurb: "All-inclusive opulence, gourmet dining, and world-class entertainment", coords: [30.952, 28.468], category: "flagship", description: "A flagship all-inclusive resort offering the pinnacle of luxury with gourmet restaurants, premium entertainment, and exceptional service in an stunning beachfront setting.", amenities: ["All-Inclusive Luxury", "Gourmet Dining", "World-Class Entertainment", "Premium Suites", "Multiple Pools"], destination: "north-coast" },
      { name: "Casa Cook North Coast", img: "/attached_assets/Casa Cook North Coast _001_1758143858816.png", blurb: "Boho-luxe lifestyle haven for design lovers and soulful escapists", coords: [30.943, 28.455], category: "flagship", description: "A design-forward retreat combining bohemian aesthetics with luxury comfort, perfect for travelers seeking authentic style and soulful experiences.", amenities: ["Boho-Luxe Design", "Adults Only", "Lifestyle Experiences", "Artisan Cuisine", "Wellness Programs"], destination: "north-coast" },
      { name: "The G Hotel Seashell", img: "/attached_assets/The G Hotel Seashell_1758142922930.png", blurb: "Glamorous seaside living with a fashion-forward edge", coords: [30.938, 28.449], category: "flagship", description: "Sophisticated beachfront glamour meets contemporary design in this fashion-forward resort offering stylish accommodations and trendy seaside living.", amenities: ["Fashion-Forward Design", "Glamorous Suites", "Trendy Beach Club", "Rooftop Dining", "Designer Shopping"], destination: "north-coast" },
      { name: "JAZ Almaza Beach Resort", img: "/attached_assets/JAZ Almaza Beach-Resort_1758143858816.jpg", blurb: "Family-friendly comfort on one of the coast's most pristine stretches", coords: [30.941, 28.453], category: "flagship", description: "Exceptional family resort on pristine beachfront, offering comfort, entertainment, and memorable experiences for travelers of all ages.", amenities: ["Family-Friendly", "Pristine Beach", "Kids Club", "Water Activities", "All-Inclusive Options"], destination: "north-coast" },
      { name: "Vida Marina Marassi", img: "/attached_assets/Vida Marina Resort Marassi _1758142322079.jpg", blurb: "Contemporary, connected, and steps from the region's liveliest marina", coords: [30.944, 28.456], category: "marassi", description: "Modern lifestyle hotel in the heart of Marassi, offering contemporary comfort steps away from the vibrant marina, restaurants, and entertainment.", amenities: ["Marina Location", "Contemporary Design", "Vibrant Nightlife", "Restaurant Access", "Modern Amenities"], destination: "north-coast" },
      { name: "Al Alamein Hotel", img: "/attached_assets/Al Alamein Hotel__1758143858816.png", blurb: "A heritage icon reimagined for modern comfort and timeless style", coords: [30.948, 28.462], category: "marassi", description: "Historic hotel reimagined with modern luxury while preserving its heritage character, offering timeless elegance and contemporary comfort.", amenities: ["Heritage Character", "Modern Luxury", "Timeless Style", "Historic Significance", "Elegant Design"], destination: "north-coast" },
      { name: "Address Golf Resort", img: "/attached_assets/Address Golf Resort_1758143858790.jpg", blurb: "For those who pair waves with world-class greens", coords: [30.946, 28.459], category: "marassi", description: "Premier golf resort combining championship greens with beachfront luxury, perfect for golfers seeking the ultimate coastal sporting experience.", amenities: ["Championship Golf", "Beachfront Location", "Golf Packages", "Pro Shop", "Golfer's Paradise"], destination: "north-coast" },
      
      // Siwa hotels from siwa-hotels.json
      { name: "Adrère Amellal", img: "/attached_assets/Hotel-Beach.jpeg (1)_1751327157755.webp", blurb: "World-famous earth-brick ecolodge facing a shimmering salt lake", coords: [29.205, 25.519], category: "eco-luxury", description: "Built entirely from salt rock and clay by hand, this legendary ecolodge offers an authentic desert experience without sacrificing luxury. Wake to sunrise over the salt lake and dine by candlelight under star-filled skies.", amenities: ["Salt Lake Views", "Candlelit Dining", "Eco-Architecture", "Star Gazing", "Desert Spa"], eco: true, luxury: true, destination: "siwa" },
      { name: "Soléi Siwa Sanctuary", img: "/attached_assets/Hotel-Beach.jpeg (1)_1751327157755.webp", blurb: "Contemporary desert retreat blending modern luxury with ancient wisdom", coords: [29.203, 25.517], category: "luxury", description: "Our flagship Siwa property combines modern amenities with traditional desert architecture. Experience world-class wellness treatments using ancient Egyptian healing methods in a contemporary luxury setting.", amenities: ["Ancient Healing Spa", "Infinity Pool", "Oracle Temple Views", "Gourmet Dining", "Private Desert Tours"], eco: false, luxury: true, destination: "siwa" },
      { name: "Talist Eco Lodge", img: "/attached_assets/Hotel-Beach.jpeg (1)_1751327157755.webp", blurb: "Sustainable palm grove hideaway with solar power and organic gardens", coords: [29.208, 25.521], category: "eco-boutique", description: "Nestled in ancient palm groves, this eco-friendly lodge operates entirely on solar power. Enjoy organic meals from the on-site garden while staying in beautifully crafted mud-brick accommodations.", amenities: ["Solar Powered", "Organic Gardens", "Palm Grove Setting", "Mud-Brick Architecture", "Sustainable Practices"], eco: true, luxury: false, destination: "siwa" },
      { name: "Desert Rose Camp", img: "/attached_assets/Hotel-Beach.jpeg (1)_1751327157755.webp", blurb: "Luxury desert camping under the clearest night skies in Egypt", coords: [29.201, 25.523], category: "glamping", description: "Experience the romance of desert camping with luxury amenities. Each tent features comfortable bedding, private bathrooms, and unobstructed views of the Milky Way in one of the world's darkest sky areas.", amenities: ["Dark Sky Reserve", "Luxury Tents", "Stargazing Deck", "Desert Excursions", "Bedouin Dining"], eco: true, luxury: true, destination: "siwa" },
      { name: "Shali Lodge", img: "/attached_assets/Hotel-Beach.jpeg (1)_1751327157755.webp", blurb: "Historic lodge built within the ancient ruins of Shali fortress", coords: [29.207, 25.519], category: "heritage", description: "Stay within the ancient walls of Shali, the 13th-century fortress that once protected Siwa. This unique lodge preserves historical architecture while offering modern comfort and cultural immersion.", amenities: ["Historic Setting", "Cultural Tours", "Traditional Architecture", "Museum Access", "Local Crafts"], eco: false, luxury: false, destination: "siwa" }
    ];

    hotelData.forEach(data => {
      const slug = data.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
      
      const hotel: Hotel = {
        id: this.currentHotelId++,
        name: data.name,
        slug,
        imageUrl: data.img,
        blurb: data.blurb,
        description: data.description || data.blurb,
        latitude: data.coords[0]?.toString() || null,
        longitude: data.coords[1]?.toString() || null,
        category: data.category,
        pricePerNight: null,
        amenities: data.amenities,
        destination: data.destination,
        eco: data.eco || false,
        luxury: data.luxury || false,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      this.hotelsMap.set(hotel.id, hotel);
    });
  }

  // Initialize video data from attached assets
  private initializeDefaultVideos() {
    const videoData = [
      // North Coast Videos
      { title: "Sunset Yacht Charter", slug: "sunset-yacht-charter", videoUrl: "/attached_assets/sunset-yacht-ride_1754269442675.mp4", category: "Water Sports", description: "Experience luxury yacht charter at sunset along Egypt's stunning North Coast. Premium refreshments and breathtaking coastal views included.", autoplay: true, muted: true, loop: true, controls: false },
      { title: "Beach Club Experience", slug: "beach-club-experience", videoUrl: "/attached_assets/Beach Club Experience_1754270187133.mp4", category: "Relaxation", description: "Exclusive access to premium beach clubs with VIP cabana service, gourmet cuisine, and pristine private beaches.", autoplay: true, muted: true, loop: true, controls: false },
      { title: "Water Sports Adventure", slug: "water-sports-adventure", videoUrl: "/attached_assets/water-sport-adventure_1754269930685.mp4", category: "Water Sports", description: "Thrilling water sports activities including jet skiing, parasailing, and windsurfing along the Mediterranean coast.", autoplay: true, muted: true, loop: true, controls: false },
      { title: "North Coast Beach", slug: "north-coast-beach", videoUrl: "/attached_assets/beach_1754271424219.mp4", category: "Beach", description: "Stunning views of the pristine beaches and crystal-clear waters of Egypt's North Coast.", autoplay: true, muted: true, loop: true, controls: false },
      { title: "North Coast Overview", slug: "north-coast-overview", videoUrl: "/attached_assets/northcoast_1751038997736.mp4", category: "Destination", description: "Comprehensive overview of Egypt's North Coast destination showcasing luxury resorts and Mediterranean beauty.", autoplay: true, muted: true, loop: true, controls: false },
      { title: "Spa & Wellness Retreat", slug: "spa-wellness-retreat", videoUrl: "/attached_assets/Spa & Wellness Retreat_1754271102938.mp4", category: "Wellness", description: "Luxury spa and wellness experiences featuring holistic treatments and peaceful relaxation environments.", autoplay: true, muted: true, loop: true, controls: false },
      { title: "El Gouna Nightlife", slug: "el-gouna-nightlife", videoUrl: "/attached_assets/el gouna nightlife_1754270925465.mp4", category: "Entertainment", description: "Vibrant nightlife and entertainment scene in El Gouna with world-class dining and socializing.", autoplay: true, muted: true, loop: true, controls: false },

      // Siwa Videos  
      { title: "Siwa Oasis Desert", slug: "siwa-oasis-desert", videoUrl: "/attached_assets/siwa_1751042722081.mp4", category: "Desert", description: "Breathtaking desert landscapes and ancient oasis views in the mystical Siwa region.", autoplay: true, muted: true, loop: true, controls: false },
      { title: "Salt Lake Float Therapy", slug: "salt-lake-float-therapy", videoUrl: "/attached_assets/Salt Lake Float Therapy_1751926016176.mp4", category: "Wellness", description: "Therapeutic floating experience in Siwa's natural salt lakes with healing properties and tranquil environment.", autoplay: true, muted: true, loop: true, controls: false },
      { title: "Old Town Shali Fortress", slug: "old-town-shali-fortress", videoUrl: "/attached_assets/Old Town- Shali Fortress _1751636630449.mp4", category: "Heritage", description: "Explore the ancient Shali Fortress and historic Old Town of Siwa with its unique mud-brick architecture.", autoplay: true, muted: true, loop: true, controls: false }
    ];

    videoData.forEach(data => {
      const video: Video = {
        id: this.currentVideoId++,
        title: data.title,
        slug: data.slug,
        videoUrl: data.videoUrl,
        posterUrl: null,
        webmUrl: null,
        mp4Url: data.videoUrl,
        category: data.category,
        description: data.description,
        duration: null,
        autoplay: data.autoplay,
        muted: data.muted,
        loop: data.loop,
        controls: data.controls,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      this.videosMap.set(video.id, video);
    });
  }
}

export const storage = new MemStorage();

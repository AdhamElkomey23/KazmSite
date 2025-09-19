import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { 
  Upload, 
  Image, 
  DollarSign, 
  Edit3, 
  Trash2, 
  Plus, 
  LogOut, 
  Settings,
  Save,
  X,
  FileImage,
  Video,
  MapPin,
  Clock,
  Users,
  Star,
  Layout,
  ExternalLink,
  Building
} from 'lucide-react';

interface Experience {
  id: number;
  title: string;
  category: string;
  pricePerPerson: string;
  duration: string;
  maxGuests: number;
  minAge: number;
  difficulty: string;
  summary: string;
  description: string;
  imageUrl?: string;
  videoUrl?: string;
  mediaType: string;
  eco: boolean;
  luxury: boolean;
  wellness: boolean;
  isActive: boolean;
  updatedAt: Date;
}

interface Hotel {
  id: number;
  name: string;
  slug: string;
  imageUrl?: string;
  blurb: string;
  description?: string;
  latitude?: string;
  longitude?: string;
  category: string;
  pricePerNight?: string;
  amenities: string[];
  destination: string;
  eco: boolean;
  luxury: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface UploadedImage {
  id: number;
  filename: string;
  originalName: string;
  path: string;
  size: number;
  mimeType: string;
  category: string;
  pageId?: string;
  sectionId?: string;
  description?: string;
  uploadedAt: Date;
}

interface Page {
  id: number;
  title: string;
  slug: string;
  metaDescription?: string;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Page Builder Management Component
function PageBuilderManagement() {
  const [location, setLocation] = useLocation();
  const [newPageDialogOpen, setNewPageDialogOpen] = useState(false);
  const [newPageTitle, setNewPageTitle] = useState('');
  const [newPageSlug, setNewPageSlug] = useState('');
  const [newPageMeta, setNewPageMeta] = useState('');
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch pages
  const { data: pages = [], isLoading } = useQuery({
    queryKey: ['/api/admin/pages'],
    retry: false,
  });

  // Create page mutation
  const createPageMutation = useMutation({
    mutationFn: async (pageData: { title: string; slug: string; metaDescription?: string }) => {
      const response = await apiRequest('POST', '/api/admin/pages', pageData);
      return response.json();
    },
    onSuccess: (newPage) => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/pages'] });
      toast({
        title: "Page created",
        description: `Page "${newPage.title}" has been created successfully.`,
      });
      setNewPageDialogOpen(false);
      setNewPageTitle('');
      setNewPageSlug('');
      setNewPageMeta('');
    },
    onError: (error) => {
      toast({
        title: "Error creating page",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Delete page mutation
  const deletePageMutation = useMutation({
    mutationFn: async (pageId: number) => {
      await apiRequest('DELETE', `/api/admin/pages/${pageId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/pages'] });
      toast({
        title: "Page deleted",
        description: "Page has been deleted successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error deleting page",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Toggle publish mutation
  const togglePublishMutation = useMutation({
    mutationFn: async ({ pageId, isPublished }: { pageId: number; isPublished: boolean }) => {
      const response = await apiRequest('PUT', `/api/admin/pages/${pageId}`, { isPublished });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/pages'] });
      toast({
        title: "Page updated",
        description: "Page publish status has been updated.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error updating page",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleCreatePage = () => {
    if (!newPageTitle.trim()) return;
    
    const slug = newPageSlug.trim() || newPageTitle.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    
    createPageMutation.mutate({
      title: newPageTitle.trim(),
      slug,
      metaDescription: newPageMeta.trim() || undefined,
    });
  };

  const handleEditPage = (pageId: number) => {
    setLocation(`/admin/page-builder/${pageId}`);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Page Builder</h2>
          <p className="text-gray-600">Create and manage dynamic pages with drag-and-drop content blocks</p>
        </div>
        <Dialog open={newPageDialogOpen} onOpenChange={setNewPageDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Create New Page
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Page</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="page-title">Page Title</Label>
                <Input
                  id="page-title"
                  value={newPageTitle}
                  onChange={(e) => setNewPageTitle(e.target.value)}
                  placeholder="Enter page title"
                />
              </div>
              <div>
                <Label htmlFor="page-slug">Page Slug</Label>
                <Input
                  id="page-slug"
                  value={newPageSlug}
                  onChange={(e) => setNewPageSlug(e.target.value)}
                  placeholder="page-slug (auto-generated if empty)"
                />
              </div>
              <div>
                <Label htmlFor="page-meta">Meta Description</Label>
                <Textarea
                  id="page-meta"
                  value={newPageMeta}
                  onChange={(e) => setNewPageMeta(e.target.value)}
                  placeholder="Enter meta description for SEO"
                  rows={3}
                />
              </div>
              <Button 
                onClick={handleCreatePage}
                disabled={!newPageTitle.trim() || createPageMutation.isPending}
                className="w-full"
              >
                {createPageMutation.isPending ? 'Creating...' : 'Create Page'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {pages.map((page: Page) => (
          <Card key={page.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Layout className="w-5 h-5" />
                    {page.title}
                  </CardTitle>
                  <p className="text-sm text-gray-600 mt-1">
                    /{page.slug}
                  </p>
                  {page.metaDescription && (
                    <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                      {page.metaDescription}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEditPage(page.id)}
                  >
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                  <Button
                    variant={page.isPublished ? "default" : "outline"}
                    size="sm"
                    onClick={() => togglePublishMutation.mutate({ 
                      pageId: page.id, 
                      isPublished: !page.isPublished 
                    })}
                  >
                    {page.isPublished ? 'Published' : 'Draft'}
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => deletePageMutation.mutate(page.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>
                  Created: {new Date(page.createdAt).toLocaleDateString()}
                </span>
                <span>
                  Updated: {new Date(page.updatedAt).toLocaleDateString()}
                </span>
                {page.isPublished && (
                  <a 
                    href={`/pages/${page.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-blue-600 hover:text-blue-800"
                  >
                    <ExternalLink className="w-3 h-3" />
                    View Live
                  </a>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
        
        {pages.length === 0 && (
          <div className="text-center py-12">
            <Layout className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No pages yet</h3>
            <p className="text-gray-600 mb-4">
              Create your first page to get started with the page builder
            </p>
            <Button onClick={() => setNewPageDialogOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Create New Page
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [editingExperience, setEditingExperience] = useState<Experience | null>(null);
  const [editingHotel, setEditingHotel] = useState<Hotel | null>(null);
  const [newHotelDialogOpen, setNewHotelDialogOpen] = useState(false);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);
  const [uploadCategory, setUploadCategory] = useState('general');
  const [uploadPageId, setUploadPageId] = useState('');
  const [uploadSectionId, setUploadSectionId] = useState('');
  const [uploadDescription, setUploadDescription] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterPageId, setFilterPageId] = useState('all');
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Check authentication
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      setLocation('/admin/login');
    }
  }, [setLocation]);

  // Fetch experiences
  const { data: experiences = [], isLoading: experiencesLoading } = useQuery({
    queryKey: ['/api/admin/experiences'],
    retry: false,
  });

  // Fetch hotels
  const { data: hotels = [], isLoading: hotelsLoading } = useQuery({
    queryKey: ['/api/admin/hotels'],
    retry: false,
  });

  // Fetch images
  const { data: images = [], isLoading: imagesLoading } = useQuery({
    queryKey: ['/api/admin/images', filterCategory, filterPageId],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filterCategory && filterCategory !== 'all') params.append('category', filterCategory);
      if (filterPageId && filterPageId !== 'all') params.append('pageId', filterPageId);
      
      const url = `/api/admin/images?${params.toString()}`;
      const token = localStorage.getItem('adminToken');
      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch images');
      }
      
      return response.json();
    },
    retry: false,
  });

  // Update experience mutation
  const updateExperienceMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<Experience> }) => {
      const response = await apiRequest('PUT', `/api/admin/experiences/${id}`, data);
      if (!response.ok) throw new Error('Failed to update experience');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/experiences'] });
      setEditingExperience(null);
      toast({
        title: "Experience Updated",
        description: "Experience has been successfully updated",
      });
    },
    onError: () => {
      toast({
        title: "Update Failed",
        description: "Failed to update experience",
        variant: "destructive"
      });
    }
  });

  // Upload images mutation
  const uploadImagesMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        },
        body: formData
      });
      if (!response.ok) throw new Error('Upload failed');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/images'] });
      setUploadDialogOpen(false);
      setSelectedFiles(null);
      setUploadDescription('');
      toast({
        title: "Upload Successful",
        description: "Images have been uploaded successfully",
      });
    },
    onError: () => {
      toast({
        title: "Upload Failed",
        description: "Failed to upload images",
        variant: "destructive"
      });
    }
  });

  // Delete image mutation
  const deleteImageMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await apiRequest('DELETE', `/api/admin/images/${id}`);
      if (!response.ok) throw new Error('Failed to delete image');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/images'] });
      toast({
        title: "Image Deleted",
        description: "Image has been successfully deleted",
      });
    },
  });

  // === HOTEL CRUD MUTATIONS ===
  
  // Create hotel mutation
  const createHotelMutation = useMutation({
    mutationFn: async (data: Partial<Hotel>) => {
      const response = await apiRequest('POST', '/api/admin/hotels', data);
      if (!response.ok) throw new Error('Failed to create hotel');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/hotels'] });
      setNewHotelDialogOpen(false);
      toast({
        title: "Hotel Created",
        description: "Hotel has been successfully created",
      });
    },
    onError: () => {
      toast({
        title: "Creation Failed",
        description: "Failed to create hotel",
        variant: "destructive"
      });
    }
  });

  // Update hotel mutation
  const updateHotelMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<Hotel> }) => {
      const response = await apiRequest('PUT', `/api/admin/hotels/${id}`, data);
      if (!response.ok) throw new Error('Failed to update hotel');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/hotels'] });
      setEditingHotel(null);
      toast({
        title: "Hotel Updated",
        description: "Hotel has been successfully updated",
      });
    },
    onError: () => {
      toast({
        title: "Update Failed",
        description: "Failed to update hotel",
        variant: "destructive"
      });
    }
  });

  // Delete hotel mutation
  const deleteHotelMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await apiRequest('DELETE', `/api/admin/hotels/${id}`);
      if (!response.ok) throw new Error('Failed to delete hotel');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/hotels'] });
      toast({
        title: "Hotel Deleted",
        description: "Hotel has been successfully deleted",
      });
    },
    onError: () => {
      toast({
        title: "Delete Failed",
        description: "Failed to delete hotel",
        variant: "destructive"
      });
    }
  });

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setLocation('/admin/login');
  };

  const handleUpdateExperience = (data: Partial<Experience>) => {
    if (!editingExperience) return;
    updateExperienceMutation.mutate({
      id: editingExperience.id,
      data
    });
  };

  const handleFileUpload = () => {
    if (!selectedFiles) return;

    const formData = new FormData();
    Array.from(selectedFiles).forEach(file => {
      formData.append('images', file);
    });
    formData.append('category', uploadCategory);
    formData.append('pageId', uploadPageId);
    formData.append('sectionId', uploadSectionId === 'none' ? '' : uploadSectionId);
    formData.append('description', uploadDescription);

    uploadImagesMutation.mutate(formData);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (experiencesLoading || hotelsLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Soléi Admin Dashboard</h1>
              <p className="text-gray-600">Manage hotels, experiences, images and pages</p>
            </div>
            <Button onClick={handleLogout} variant="outline" className="flex items-center gap-2">
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs defaultValue="experiences" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="experiences" className="flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Experience Pricing
            </TabsTrigger>
            <TabsTrigger value="hotels" className="flex items-center gap-2">
              <Building className="w-4 h-4" />
              Hotels
            </TabsTrigger>
            <TabsTrigger value="images" className="flex items-center gap-2">
              <Image className="w-4 h-4" />
              Image Management
            </TabsTrigger>
            <TabsTrigger value="pages" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Page Builder
            </TabsTrigger>
          </TabsList>

          {/* Experience Management */}
          <TabsContent value="experiences" className="space-y-6">
            <div className="grid gap-6">
              {experiences.map((experience: Experience) => (
                <Card key={experience.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-3">
                          {experience.mediaType === 'video' ? 
                            <Video className="w-5 h-5 text-teal-600" /> : 
                            <FileImage className="w-5 h-5 text-teal-600" />
                          }
                          {experience.title}
                        </CardTitle>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {experience.category}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {experience.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            Max {experience.maxGuests}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-right">
                          <div className="text-2xl font-bold text-teal-600">
                            ${experience.pricePerPerson}
                          </div>
                          <div className="text-sm text-gray-500">per person</div>
                        </div>
                        <Button
                          onClick={() => setEditingExperience(experience)}
                          variant="outline"
                          size="sm"
                        >
                          <Edit3 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{experience.summary}</p>
                    <div className="flex flex-wrap gap-2">
                      {experience.eco && (
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                          Eco-Friendly
                        </span>
                      )}
                      {experience.luxury && (
                        <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs">
                          Luxury
                        </span>
                      )}
                      {experience.wellness && (
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                          Wellness
                        </span>
                      )}
                      <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs">
                        {experience.difficulty}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Hotels Management */}
          <TabsContent value="hotels" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Hotel Management</h2>
              <Button 
                onClick={() => setNewHotelDialogOpen(true)}
                className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700"
              >
                <Plus className="w-4 h-4" />
                Add New Hotel
              </Button>
            </div>
            
            <div className="grid gap-6">
              {hotels.map((hotel: Hotel) => (
                <Card key={hotel.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-3">
                          <Building className="w-5 h-5 text-teal-600" />
                          {hotel.name}
                        </CardTitle>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {hotel.destination}
                          </span>
                          <span className="flex items-center gap-1">
                            <Star className="w-3 h-3" />
                            {hotel.category}
                          </span>
                          {hotel.pricePerNight && (
                            <span className="flex items-center gap-1">
                              <DollarSign className="w-3 h-3" />
                              ${hotel.pricePerNight}/night
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          onClick={() => setEditingHotel(hotel)}
                          variant="outline"
                          size="sm"
                        >
                          <Edit3 className="w-4 h-4" />
                        </Button>
                        <Button
                          onClick={() => {
                            if (confirm(`Are you sure you want to delete ${hotel.name}?`)) {
                              deleteHotelMutation.mutate(hotel.id);
                            }
                          }}
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{hotel.blurb}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {hotel.eco && (
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                          Eco-Friendly
                        </span>
                      )}
                      {hotel.luxury && (
                        <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs">
                          Luxury
                        </span>
                      )}
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        hotel.isActive 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {hotel.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    {hotel.amenities && hotel.amenities.length > 0 && (
                      <div className="text-sm text-gray-600">
                        <strong>Amenities:</strong> {hotel.amenities.join(', ')}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {hotels.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <Building className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="text-lg font-medium mb-2">No hotels found</p>
                <p className="text-sm">
                  Add your first hotel to get started with hotel management
                </p>
                <Button 
                  onClick={() => setNewHotelDialogOpen(true)}
                  className="mt-4 flex items-center gap-2 bg-teal-600 hover:bg-teal-700"
                >
                  <Plus className="w-4 h-4" />
                  Add New Hotel
                </Button>
              </div>
            )}
          </TabsContent>

          {/* Image Management */}
          <TabsContent value="images" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Uploaded Images</h2>
              <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700">
                    <Upload className="w-4 h-4" />
                    Upload Images
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Upload New Images</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="images">Select Images</Label>
                      <Input
                        id="images"
                        type="file"
                        multiple
                        accept="image/*,video/*"
                        onChange={(e) => setSelectedFiles(e.target.files)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="category">Category</Label>
                      <Select value={uploadCategory} onValueChange={setUploadCategory}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">General</SelectItem>
                          <SelectItem value="hotel">Hotel</SelectItem>
                          <SelectItem value="experience">Experience</SelectItem>
                          <SelectItem value="destination">Destination</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="pageId">Assign to Page (Optional)</Label>
                      <p className="text-sm text-gray-600 mb-2">Choose which page these images should appear on</p>
                      <Select value={uploadPageId} onValueChange={setUploadPageId}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a page to assign these images to" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">No specific page (general use)</SelectItem>
                          <SelectItem value="home">🏠 Home Page</SelectItem>
                          <SelectItem value="north-coast">🏖️ North Coast Destination</SelectItem>
                          <SelectItem value="siwa-sanctuary">🏜️ Siwa Sanctuary</SelectItem>
                          <SelectItem value="adrere-amellal">🏨 Adrere Amellal Hotel</SelectItem>
                          <SelectItem value="salt-lake-float-therapy">💧 Salt Lake Float Therapy</SelectItem>
                          <SelectItem value="shali-fortress">🏛️ Shali Fortress</SelectItem>
                          <SelectItem value="oracle-temple">⛩️ Oracle Temple</SelectItem>
                          <SelectItem value="mountain-biking">🚴 Mountain Biking</SelectItem>
                          <SelectItem value="desert-safari">🐪 Desert Safari</SelectItem>
                        </SelectContent>
                      </Select>
                      <Input
                        className="mt-2"
                        value={uploadPageId}
                        onChange={(e) => setUploadPageId(e.target.value)}
                        placeholder="Or enter custom page ID"
                      />
                    </div>
                    
                    {/* Section Assignment */}
                    {uploadPageId && uploadPageId !== 'none' && (
                      <div>
                        <Label htmlFor="sectionId">Assign to Section (Optional)</Label>
                        <p className="text-sm text-gray-600 mb-2">Choose exactly where on the page this image should appear</p>
                        <Select value={uploadSectionId} onValueChange={setUploadSectionId}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a section on the page" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="none">No specific section</SelectItem>
                            {uploadPageId === 'north-coast' && (
                              <>
                                <SelectItem value="hero">🎬 Hero Section (Main video/image)</SelectItem>
                                <SelectItem value="resorts">🏨 Resorts Carousel</SelectItem>
                                <SelectItem value="experiences">🏄 Experiences Gallery</SelectItem>
                                <SelectItem value="offers">💰 Offers Section</SelectItem>
                                <SelectItem value="plan">📅 Plan Trip Section</SelectItem>
                              </>
                            )}
                            {uploadPageId === 'siwa-sanctuary' && (
                              <>
                                <SelectItem value="hero">🎬 Hero Section</SelectItem>
                                <SelectItem value="experiences">🏜️ Desert Experiences</SelectItem>
                                <SelectItem value="hotels">🏨 Hotels Section</SelectItem>
                                <SelectItem value="culture">🏛️ Culture & History</SelectItem>
                              </>
                            )}
                            {uploadPageId === 'adrere-amellal' && (
                              <>
                                <SelectItem value="hero">🎬 Hero Section</SelectItem>
                                <SelectItem value="rooms">🛏️ Rooms Gallery</SelectItem>
                                <SelectItem value="amenities">🏊 Amenities Section</SelectItem>
                                <SelectItem value="dining">🍽️ Dining Section</SelectItem>
                                <SelectItem value="activities">🏄 Activities Section</SelectItem>
                              </>
                            )}
                            {uploadPageId === 'salt-lake-float-therapy' && (
                              <>
                                <SelectItem value="hero">🎬 Hero Section</SelectItem>
                                <SelectItem value="gallery">📸 Photo Gallery</SelectItem>
                                <SelectItem value="details">ℹ️ Experience Details</SelectItem>
                                <SelectItem value="pricing">💰 Pricing Section</SelectItem>
                              </>
                            )}
                            {uploadPageId === 'home' && (
                              <>
                                <SelectItem value="hero">🎬 Hero Section</SelectItem>
                                <SelectItem value="destinations">🗺️ Destinations Overview</SelectItem>
                                <SelectItem value="north-coast">🏖️ North Coast Section</SelectItem>
                                <SelectItem value="siwa">🏜️ Siwa Section</SelectItem>
                                <SelectItem value="experiences">🎯 Experiences Section</SelectItem>
                              </>
                            )}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                    <div>
                      <Label htmlFor="description">Description (Optional)</Label>
                      <Textarea
                        id="description"
                        value={uploadDescription}
                        onChange={(e) => setUploadDescription(e.target.value)}
                        placeholder="Describe the images..."
                        rows={3}
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        onClick={() => setUploadDialogOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={handleFileUpload}
                        disabled={!selectedFiles || uploadImagesMutation.isPending}
                      >
                        {uploadImagesMutation.isPending ? 'Uploading...' : 'Upload'}
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Helper Section */}
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h3 className="font-medium text-blue-900 mb-2">How to Assign Images to Pages</h3>
              <div className="text-sm text-blue-800 space-y-2">
                <p>• <strong>Step 1:</strong> Click "Upload Images" and select your files</p>
                <p>• <strong>Step 2:</strong> Choose a category (hotel, experience, destination, general)</p>
                <p>• <strong>Step 3:</strong> Select which page to assign the images to</p>
                <p>• <strong>Step 4:</strong> Choose the specific section on that page (optional)</p>
                <p>• <strong>Step 5:</strong> Add a description (optional) and upload</p>
                <div className="bg-blue-100 p-2 rounded mt-2">
                  <p className="font-medium">💡 Pro Tip:</p>
                  <p>Now you can assign images to specific sections! For example, assign to "North Coast" → "Hero Section" to specify exactly where the image should appear on that page.</p>
                </div>
              </div>
            </div>

            {/* Filter Controls */}
            <div className="bg-white p-4 rounded-lg border">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Label className="text-sm font-medium">Filter by Category:</Label>
                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="general">General</SelectItem>
                      <SelectItem value="hotel">Hotel</SelectItem>
                      <SelectItem value="experience">Experience</SelectItem>
                      <SelectItem value="destination">Destination</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center gap-2">
                  <Label className="text-sm font-medium">Filter by Page:</Label>
                  <Select value={filterPageId} onValueChange={setFilterPageId}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="All Pages" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Pages</SelectItem>
                      <SelectItem value="home">Home Page</SelectItem>
                      <SelectItem value="north-coast">North Coast</SelectItem>
                      <SelectItem value="siwa-sanctuary">Siwa Sanctuary</SelectItem>
                      <SelectItem value="adrere-amellal">Adrere Amellal Hotel</SelectItem>
                      <SelectItem value="salt-lake-float-therapy">Salt Lake Float Therapy</SelectItem>
                      <SelectItem value="shali-fortress">Shali Fortress</SelectItem>
                      <SelectItem value="oracle-temple">Oracle Temple</SelectItem>
                      <SelectItem value="mountain-biking">Mountain Biking</SelectItem>
                      <SelectItem value="desert-safari">Desert Safari</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  variant="outline"
                  onClick={() => {
                    setFilterCategory('all');
                    setFilterPageId('all');
                  }}
                  className="flex items-center gap-2"
                >
                  <X className="w-4 h-4" />
                  Clear Filters
                </Button>
              </div>
            </div>

            {imagesLoading ? (
              <div className="text-center py-8">Loading images...</div>
            ) : images.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                <div className="space-y-3">
                  <div className="mx-auto w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900">No images found</h3>
                  <div className="text-sm text-gray-500 space-y-1">
                    {filterPageId !== 'all' && (
                      <p>No images have been uploaded for the "{filterPageId}" page.</p>
                    )}
                    {filterCategory !== 'all' && (
                      <p>No images found in the "{filterCategory}" category.</p>
                    )}
                    <p>Try uploading some images or changing your filter settings.</p>
                  </div>
                  <Button
                    onClick={() => setUploadDialogOpen(true)}
                    className="mt-4"
                  >
                    Upload Images
                  </Button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {images.map((image: UploadedImage) => (
                  <Card key={image.id}>
                    <CardContent className="p-4">
                      <div className="relative mb-3">
                        {image.mimeType.startsWith('video/') ? (
                          <video
                            src={image.path}
                            className="w-full h-32 object-cover rounded"
                            controls
                          />
                        ) : (
                          <img
                            src={image.path}
                            alt={image.originalName}
                            className="w-full h-32 object-cover rounded"
                          />
                        )}
                        <Button
                          onClick={() => deleteImageMutation.mutate(image.id)}
                          variant="destructive"
                          size="sm"
                          className="absolute top-2 right-2"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                      <div className="space-y-2">
                        <p className="font-medium text-sm truncate" title={image.originalName}>
                          {image.originalName}
                        </p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>{image.category}</span>
                          <span>{formatFileSize(image.size)}</span>
                        </div>
                        {image.pageId && (
                          <p className="text-xs text-blue-600">Page: {image.pageId}</p>
                        )}
                        {image.sectionId && (
                          <p className="text-xs text-purple-600">Section: {image.sectionId}</p>
                        )}
                        {image.description && (
                          <p className="text-xs text-gray-600 line-clamp-2">
                            {image.description}
                          </p>
                        )}
                        <div className="text-xs text-gray-400">
                          {new Date(image.uploadedAt).toLocaleDateString()}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Page Builder Management */}
          <TabsContent value="pages" className="space-y-6">
            <PageBuilderManagement />
          </TabsContent>
        </Tabs>
      </div>

      {/* Edit Experience Dialog */}
      {editingExperience && (
        <Dialog open={!!editingExperience} onOpenChange={() => setEditingExperience(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit Experience</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Base Price Per Person ($)</Label>
                  <Input
                    type="number"
                    step="0.01"
                    value={editingExperience.pricePerPerson}
                    onChange={(e) => setEditingExperience({
                      ...editingExperience,
                      pricePerPerson: e.target.value
                    })}
                  />
                </div>
                <div>
                  <Label>Duration</Label>
                  <Input
                    value={editingExperience.duration}
                    onChange={(e) => setEditingExperience({
                      ...editingExperience,
                      duration: e.target.value
                    })}
                  />
                </div>
              </div>
              
              {/* Tiered Pricing Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-lg font-medium">Tiered Pricing (Optional)</Label>
                  <p className="text-sm text-gray-600">Set custom prices for different group sizes</p>
                </div>
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <Label>2 Guests Total ($)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={editingExperience.priceFor2 || ''}
                      onChange={(e) => setEditingExperience({
                        ...editingExperience,
                        priceFor2: e.target.value
                      })}
                      placeholder="Auto-calculate"
                    />
                  </div>
                  <div>
                    <Label>3 Guests Total ($)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={editingExperience.priceFor3 || ''}
                      onChange={(e) => setEditingExperience({
                        ...editingExperience,
                        priceFor3: e.target.value
                      })}
                      placeholder="Auto-calculate"
                    />
                  </div>
                  <div>
                    <Label>4 Guests Total ($)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={editingExperience.priceFor4 || ''}
                      onChange={(e) => setEditingExperience({
                        ...editingExperience,
                        priceFor4: e.target.value
                      })}
                      placeholder="Auto-calculate"
                    />
                  </div>
                  <div>
                    <Label>5 Guests Total ($)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={editingExperience.priceFor5 || ''}
                      onChange={(e) => setEditingExperience({
                        ...editingExperience,
                        priceFor5: e.target.value
                      })}
                      placeholder="Auto-calculate"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label>6 Guests Total ($)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={editingExperience.priceFor6 || ''}
                      onChange={(e) => setEditingExperience({
                        ...editingExperience,
                        priceFor6: e.target.value
                      })}
                      placeholder="Auto-calculate"
                    />
                  </div>
                  <div>
                    <Label>7 Guests Total ($)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={editingExperience.priceFor7 || ''}
                      onChange={(e) => setEditingExperience({
                        ...editingExperience,
                        priceFor7: e.target.value
                      })}
                      placeholder="Auto-calculate"
                    />
                  </div>
                  <div>
                    <Label>8 Guests Total ($)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={editingExperience.priceFor8 || ''}
                      onChange={(e) => setEditingExperience({
                        ...editingExperience,
                        priceFor8: e.target.value
                      })}
                      placeholder="Auto-calculate"
                    />
                  </div>
                </div>
                <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
                  <strong>Note:</strong> Leave fields empty to use base price × guest count. Custom prices override automatic calculation.
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label>Max Guests</Label>
                  <Input
                    type="number"
                    value={editingExperience.maxGuests}
                    onChange={(e) => setEditingExperience({
                      ...editingExperience,
                      maxGuests: parseInt(e.target.value)
                    })}
                  />
                </div>
                <div>
                  <Label>Min Age</Label>
                  <Input
                    type="number"
                    value={editingExperience.minAge}
                    onChange={(e) => setEditingExperience({
                      ...editingExperience,
                      minAge: parseInt(e.target.value)
                    })}
                  />
                </div>
                <div>
                  <Label>Difficulty</Label>
                  <Select
                    value={editingExperience.difficulty}
                    onValueChange={(value) => setEditingExperience({
                      ...editingExperience,
                      difficulty: value
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Easy">Easy</SelectItem>
                      <SelectItem value="Moderate">Moderate</SelectItem>
                      <SelectItem value="Challenging">Challenging</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label>Summary</Label>
                <Textarea
                  value={editingExperience.summary}
                  onChange={(e) => setEditingExperience({
                    ...editingExperience,
                    summary: e.target.value
                  })}
                  rows={2}
                />
              </div>
              <div>
                <Label>Description</Label>
                <Textarea
                  value={editingExperience.description}
                  onChange={(e) => setEditingExperience({
                    ...editingExperience,
                    description: e.target.value
                  })}
                  rows={4}
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setEditingExperience(null)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => handleUpdateExperience(editingExperience)}
                  disabled={updateExperienceMutation.isPending}
                >
                  {updateExperienceMutation.isPending ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Hotel Creation Dialog */}
      <Dialog open={newHotelDialogOpen} onOpenChange={setNewHotelDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Hotel</DialogTitle>
          </DialogHeader>
          <HotelForm 
            onSubmit={(data) => createHotelMutation.mutate(data)}
            onCancel={() => setNewHotelDialogOpen(false)}
            isLoading={createHotelMutation.isPending}
            submitText="Create Hotel"
          />
        </DialogContent>
      </Dialog>

      {/* Hotel Editing Dialog */}
      {editingHotel && (
        <Dialog open={true} onOpenChange={() => setEditingHotel(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Hotel</DialogTitle>
            </DialogHeader>
            <HotelForm 
              hotel={editingHotel}
              onSubmit={(data) => updateHotelMutation.mutate({ id: editingHotel.id, data })}
              onCancel={() => setEditingHotel(null)}
              isLoading={updateHotelMutation.isPending}
              submitText="Update Hotel"
            />
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

// Hotel Form Component
function HotelForm({ 
  hotel, 
  onSubmit, 
  onCancel, 
  isLoading = false, 
  submitText = "Save" 
}: {
  hotel?: Hotel;
  onSubmit: (data: Partial<Hotel>) => void;
  onCancel: () => void;
  isLoading?: boolean;
  submitText?: string;
}) {
  const [formData, setFormData] = useState({
    name: hotel?.name || '',
    slug: hotel?.slug || '',
    imageUrl: hotel?.imageUrl || '',
    blurb: hotel?.blurb || '',
    description: hotel?.description || '',
    latitude: hotel?.latitude || '',
    longitude: hotel?.longitude || '',
    category: hotel?.category || '',
    pricePerNight: hotel?.pricePerNight || '',
    amenities: hotel?.amenities ? hotel.amenities.join(', ') : '',
    destination: hotel?.destination || 'north-coast',
    eco: hotel?.eco || false,
    luxury: hotel?.luxury || false,
    isActive: hotel?.isActive !== undefined ? hotel.isActive : true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amenitiesArray = formData.amenities
      .split(',')
      .map(item => item.trim())
      .filter(item => item.length > 0);

    const submitData = {
      ...formData,
      amenities: amenitiesArray,
      latitude: formData.latitude ? formData.latitude : undefined,
      longitude: formData.longitude ? formData.longitude : undefined,
    };

    onSubmit(submitData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Hotel Name *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <div>
          <Label htmlFor="slug">Slug *</Label>
          <Input
            id="slug"
            value={formData.slug}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
            required
          />
        </div>
      </div>

      <div>
        <Label htmlFor="imageUrl">Image URL</Label>
        <Input
          id="imageUrl"
          value={formData.imageUrl}
          onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
          placeholder="https://example.com/hotel-image.jpg"
        />
      </div>

      <div>
        <Label htmlFor="blurb">Short Description *</Label>
        <Textarea
          id="blurb"
          value={formData.blurb}
          onChange={(e) => setFormData({ ...formData, blurb: e.target.value })}
          rows={2}
          required
        />
      </div>

      <div>
        <Label htmlFor="description">Full Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={4}
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <Label htmlFor="destination">Destination *</Label>
          <Select value={formData.destination} onValueChange={(value) => setFormData({ ...formData, destination: value })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="north-coast">North Coast</SelectItem>
              <SelectItem value="siwa">Siwa</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="category">Category *</Label>
          <Input
            id="category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            placeholder="e.g., Resort, Boutique, Luxury"
            required
          />
        </div>
        <div>
          <Label htmlFor="pricePerNight">Price per Night</Label>
          <Input
            id="pricePerNight"
            value={formData.pricePerNight}
            onChange={(e) => setFormData({ ...formData, pricePerNight: e.target.value })}
            placeholder="e.g., $200"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="latitude">Latitude</Label>
          <Input
            id="latitude"
            value={formData.latitude}
            onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
            placeholder="e.g., 31.0409"
          />
        </div>
        <div>
          <Label htmlFor="longitude">Longitude</Label>
          <Input
            id="longitude"
            value={formData.longitude}
            onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
            placeholder="e.g., 28.9578"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="amenities">Amenities (comma-separated)</Label>
        <Textarea
          id="amenities"
          value={formData.amenities}
          onChange={(e) => setFormData({ ...formData, amenities: e.target.value })}
          rows={3}
          placeholder="Pool, WiFi, Restaurant, Spa, Beach Access"
        />
      </div>

      <div className="flex gap-6">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={formData.eco}
            onChange={(e) => setFormData({ ...formData, eco: e.target.checked })}
            className="rounded"
          />
          <span>Eco-Friendly</span>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={formData.luxury}
            onChange={(e) => setFormData({ ...formData, luxury: e.target.checked })}
            className="rounded"
          />
          <span>Luxury</span>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={formData.isActive}
            onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
            className="rounded"
          />
          <span>Active</span>
        </label>
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading} className="bg-teal-600 hover:bg-teal-700">
          {isLoading ? 'Saving...' : submitText}
        </Button>
      </div>
    </form>
  );
}
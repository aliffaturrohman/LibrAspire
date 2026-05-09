'use client';

import React, { useState } from 'react';
import { 
  Card, 
  Button, 
  Input, 
  Select, 
} from '@/components/ui';
import { 
  Plus,
  ArrowLeft, 
  Save, 
  Image as ImageIcon, 
  X, 
  Info,
  BookCopy,
  Hash,
  MapPin,
  Calendar,
  Layers
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import bookService from '@/services/bookService';
import categoryService from '@/services/categoryService';
import { useApi } from '@/hooks/useApi';
import { toast } from 'sonner';

export default function AddBookPage() {
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [isNewCategory, setIsNewCategory] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    publisher: '',
    publication_year: new Date().getFullYear(),
    category_id: '',
    category_name: '',
    description: '',
    stock: 1,
    shelf_location: '',
    language: 'English',
  });

  const { data: categoryResponse } = useApi(categoryService.getCategories);
  const { loading: submitting, request: submitBook } = useApi(bookService.createBook);

  const categories = categoryResponse || [];

  React.useEffect(() => {
    categoryService.getCategories().then(res => {}); // Trigger fetch
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    const isCategoryValid = isNewCategory ? !!formData.category_name : !!formData.category_id;
    if (!formData.title || !formData.author || !isCategoryValid) {
      return toast.error('Please fill all required fields (Title, Author, and Category)');
    }

    const submissionData = { ...formData };
    if (isNewCategory) {
      delete submissionData.category_id;
    } else {
      delete submissionData.category_name;
    }

    const data = new FormData();
    Object.keys(submissionData).forEach(key => data.append(key, submissionData[key]));
    if (imageFile) data.append('cover_image', imageFile);

    try {
      await submitBook(data);
      toast.success('Book published successfully!');
      router.push('/admin/books');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to publish book');
    }
  };

  return (
    <div className="space-y-8 relative">
      {/* Background Blobs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-50/50 rounded-full blur-3xl -z-10" />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <Link href="/admin/books">
            <Button variant="ghost" size="sm" isIconOnly className="rounded-full border-border">
              <ArrowLeft size={18} />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-primary tracking-tight">Add New Asset</h1>
            <p className="text-xs text-secondary font-medium">Create a new entry in the library digital catalog.</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" className="h-10 text-xs rounded-xl border-border/60 text-secondary px-6">
            Save Draft
          </Button>
          <Button 
            variant="primary" 
            loading={submitting}
            onPress={handleSubmit}
            className="h-10 text-xs rounded-xl px-8 shadow-lg shadow-primary/20 gap-2"
          >
            <Save size={16} />
            Publish Book
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Main Form */}
        <div className="lg:col-span-8 space-y-6">
          <Card className="p-8 rounded-3xl border-border/40 shadow-sm bg-white">
            <h2 className="text-lg font-bold text-primary mb-6 flex items-center gap-2">
              <Info size={20} className="text-accent" />
              General Information
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="sm:col-span-2">
                <Input label="Book Title" placeholder="e.g. The Quantum Frontier" name="title" value={formData.title} onChange={handleInputChange} className="h-11" />
              </div>
              <Input label="Author" placeholder="e.g. Dr. Arvind Sharma" name="author" value={formData.author} onChange={handleInputChange} className="h-11" />
              <Input label="ISBN Number" placeholder="e.g. 978-3-16-148410-0" name="isbn" value={formData.isbn} onChange={handleInputChange} className="h-11" />
              <Input label="Publisher" placeholder="e.g. Academic Press" name="publisher" value={formData.publisher} onChange={handleInputChange} className="h-11" />
              <div className="grid grid-cols-2 gap-4">
                <Input label="Year" placeholder="2024" name="publication_year" type="number" value={formData.publication_year} onChange={handleInputChange} className="h-11" />
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-bold text-primary">Category</label>
                    <button 
                      type="button"
                      onClick={() => setIsNewCategory(!isNewCategory)}
                      className="text-[10px] font-bold text-accent hover:underline flex items-center gap-1 bg-accent/5 px-2 py-1 rounded-md transition-colors"
                    >
                      {isNewCategory ? <><X size={10} /> Select Existing</> : <><Plus size={10} /> Add New Category</>}
                    </button>
                  </div>
                  
                  {isNewCategory ? (
                    <Input 
                      placeholder="Enter new category name..." 
                      name="category_name" 
                      value={formData.category_name} 
                      onChange={handleInputChange} 
                      className="h-11" 
                    />
                  ) : (
                    <Select 
                      name="category_id"
                      placeholder="Choose category"
                      value={formData.category_id}
                      onChange={(val) => setFormData(prev => ({ ...prev, category_id: val }))}
                      options={categories.map(c => ({ label: c.name, value: c.id }))} 
                      className="h-11"
                    />
                  )}
                </div>
              </div>
            </div>

            <div className="mt-8">
               <label className="block text-sm font-bold text-primary mb-2">Book Description</label>
                <textarea 
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full min-h-[150px] p-4 rounded-2xl border border-border/60 bg-surface focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all text-sm text-primary"
                  placeholder="Provide a comprehensive summary of the book content..."
                />
            </div>
          </Card>

          <Card className="p-8 rounded-3xl border-border/40 shadow-sm bg-white">
            <h2 className="text-lg font-bold text-primary mb-6 flex items-center gap-2">
              <Layers size={20} className="text-amber-500" />
              Inventory & Location
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Input label="Total Stock" placeholder="10" name="stock" type="number" value={formData.stock} onChange={handleInputChange} className="h-11" />
              <Input label="Shelf Location" placeholder="B-12-Science" name="shelf_location" value={formData.shelf_location} onChange={handleInputChange} className="h-11" />
            </div>
          </Card>
        </div>

        {/* Right Column: Visuals & Meta */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="p-8 rounded-3xl border-border/40 shadow-sm bg-white text-center">
            <h2 className="text-lg font-bold text-primary mb-6 flex items-center justify-center gap-2">
              <ImageIcon size={20} className="text-blue-500" />
              Book Cover
            </h2>

            <div className="relative group">
              <div className={`aspect-[3/4.5] rounded-2xl border-2 border-dashed border-border/60 bg-slate-50 flex flex-col items-center justify-center overflow-hidden relative transition-all ${imagePreview ? 'border-none' : 'hover:border-accent/40'}`}>
                {imagePreview ? (
                  <>
                    <img src={imagePreview} className="w-full h-full object-cover" />
                    <button 
                      onClick={() => setImagePreview(null)}
                      className="absolute top-2 right-2 p-2 bg-rose-500 text-white rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={16} />
                    </button>
                  </>
                ) : (
                  <div className="p-6 space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mx-auto text-slate-300">
                      <BookCopy size={32} />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-primary">Click to upload cover</p>
                      <p className="text-[10px] text-secondary">PNG, JPG up to 5MB</p>
                    </div>
                  </div>
                )}
                <input 
                  type="file" 
                  accept="image/*" 
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={handleImageChange}
                />
              </div>
            </div>

            <p className="text-[10px] text-secondary font-medium mt-6 leading-relaxed italic">
              Note: Using a high-resolution cover improves the catalog discovery experience for members.
            </p>
          </Card>

          <Card className="p-6 rounded-2xl bg-slate-50 border-border/40">
            <h3 className="text-sm font-bold text-primary mb-4">Quick Preview</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-xs text-secondary font-medium">
                <Hash size={14} className="text-accent" />
                Auto-generating ID: #LIB-{Math.floor(1000 + Math.random() * 9000)}
              </div>
              <div className="flex items-center gap-3 text-xs text-secondary font-medium">
                <Calendar size={14} className="text-accent" />
                Created: {new Date().toLocaleDateString()}
              </div>
              <div className="flex items-center gap-3 text-xs text-secondary font-medium">
                <MapPin size={14} className="text-accent" />
                Trackable in: Public Catalog
              </div>
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}

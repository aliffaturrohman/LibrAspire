'use client';

import React, { useState } from 'react';
import { 
  Input, 
  Button, 
  Card, 
  Badge, 
  Select, 
} from '@/components/ui';
import { 
  Search, 
  Filter, 
  BookOpen, 
  Heart, 
  Grid, 
  List,
  Star,
  Users,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const books = [
  { id: 1, title: "The Quantum Frontier", author: "Dr. A. Sharma", category: "Science", status: "Available", stock: 5, rating: 4.8, image: "https://placehold.co/400x600/1e293b/white?text=Quantum" },
  { id: 2, title: "Echoes of History", author: "M. Dubois", category: "History", status: "Available", stock: 2, rating: 4.5, image: "https://placehold.co/400x600/334155/white?text=History" },
  { id: 3, title: "Code & Create", author: "J. Lee", category: "Technology", status: "Available", stock: 8, rating: 4.9, image: "https://placehold.co/400x600/3b82f6/white?text=Code" },
  { id: 4, title: "The Silent Ocean", author: "E. Grant", category: "Nature", status: "Out of Stock", stock: 0, rating: 4.7, image: "https://placehold.co/400x600/64748b/white?text=Ocean" },
  { id: 5, title: "Financial Freedom", author: "R. Carter", category: "Business", status: "Available", stock: 3, rating: 4.4, image: "https://placehold.co/400x600/e2e8f0/1e293b?text=Finance" },
  { id: 6, title: "Deep Learning Essentials", author: "Prof. Zhang", category: "Technology", status: "Available", stock: 1, rating: 5.0, image: "https://placehold.co/400x600/1e293b/white?text=AI" },
];

export default function MemberCatalog() {
  const [viewMode, setViewMode] = useState('grid');
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <div className="space-y-8 relative">
      {/* Background Blobs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-50/50 rounded-full blur-3xl -z-10" />

      {/* Header & Search Section */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold text-primary tracking-tight">Member Catalog</h1>
          <p className="text-secondary font-medium">Explore and borrow from our extensive academic collection.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="bg-slate-100 p-1 rounded-xl flex gap-1">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-primary' : 'text-secondary hover:text-primary'}`}
            >
              <Grid size={18} />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-primary' : 'text-secondary hover:text-primary'}`}
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Advanced Filter Bar */}
      <Card className="p-4 rounded-2xl border-none shadow-xl shadow-blue-900/5 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-end">
          <div className="lg:col-span-2">
            <Input 
              placeholder="Search by title, author, or ISBN..." 
              wrapperClassName="mb-0"
              className="h-11"
              startContent={<Search size={18} className="text-secondary" />}
            />
          </div>
          <div>
            <Select 
              options={[
                { label: 'All Categories', value: 'all' },
                { label: 'Science', value: 'science' },
                { label: 'Technology', value: 'tech' },
              ]} 
              placeholder="Category"
              className="h-11"
            />
          </div>
          <div>
            <Select 
              options={[
                { label: 'All Availability', value: 'all' },
                { label: 'Available', value: 'available' },
                { label: 'Out of Stock', value: 'none' },
              ]} 
              placeholder="Availability"
              className="h-11"
            />
          </div>
        </div>
      </Card>

      {/* Results Grid */}
      <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4' : 'grid-cols-1'}`}>
        <AnimatePresence>
          {books.map((book, idx) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
            >
              <Card className="h-full overflow-hidden group hover:-translate-y-1 duration-300 border-border/40">
                <Card.Content className="p-0">
                  <div className="relative aspect-[3/4] overflow-hidden bg-slate-100">
                    <img 
                      src={book.image} 
                      alt={book.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-3 left-3 flex flex-col gap-2">
                      <Badge 
                        variant={book.status === 'Available' ? 'primary' : 'secondary'}
                        className="shadow-lg backdrop-blur-md bg-white/90"
                      >
                        {book.status}
                      </Badge>
                      <div className="flex items-center gap-1 px-2 py-1 bg-white/90 backdrop-blur-md rounded-lg text-[10px] font-bold text-primary shadow-sm">
                        <Users size={12} className="text-accent" />
                        {book.stock} left
                      </div>
                    </div>
                    <button 
                      onClick={() => toggleWishlist(book.id)}
                      className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all ${wishlist.includes(book.id) ? 'bg-rose-500 text-white' : 'bg-white/90 text-secondary hover:text-rose-500'}`}
                    >
                      <Heart size={16} fill={wishlist.includes(book.id) ? "currentColor" : "none"} />
                    </button>
                  </div>
                  
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold text-accent uppercase tracking-widest">{book.category}</span>
                      <div className="flex items-center gap-0.5 text-amber-500">
                        <Star size={12} fill="currentColor" />
                        <span className="text-xs font-bold">{book.rating}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-base font-bold text-primary mb-1 line-clamp-1">
                      {book.title}
                    </h3>
                    <p className="text-xs text-secondary font-medium mb-5">{book.author}</p>
                    
                    <div className="mt-auto pt-4 border-t border-border/30">
                      {book.status === 'Available' ? (
                        <Button variant="primary" className="w-full h-10 text-xs rounded-xl shadow-md shadow-primary/10">
                          Borrow Now
                        </Button>
                      ) : (
                        <Button variant="outline" className="w-full h-10 text-xs rounded-xl flex items-center justify-center gap-2 border-border/60 text-secondary hover:bg-slate-50">
                          <Clock size={14} />
                          Join Waitlist
                        </Button>
                      )}
                    </div>
                  </div>
                </Card.Content>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Pagination Placeholder */}
      <div className="flex justify-center pt-8">
        <Button variant="outline" className="rounded-xl px-8 h-11 text-xs font-bold text-secondary">
          Load More Books
        </Button>
      </div>
    </div>
  );
}

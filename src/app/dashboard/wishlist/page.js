'use client';

import React, { useState } from 'react';
import { 
  Card, 
  Button, 
  Badge,
  EmptyState 
} from '@/components/ui';
import { 
  Heart, 
  Trash2, 
  BookOpen, 
  Star,
  Users,
  ShoppingCart,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const initialWishlist = [
  { id: 4, title: "The Silent Ocean", author: "E. Grant", category: "Nature", status: "Available", stock: 3, rating: 4.7, image: "https://placehold.co/400x600/64748b/white?text=Ocean" },
  { id: 5, title: "Financial Freedom", author: "R. Carter", category: "Business", status: "Out of Stock", stock: 0, rating: 4.4, image: "https://placehold.co/400x600/e2e8f0/1e293b?text=Finance" },
  { id: 8, title: "The Art of War", author: "Sun Tzu", category: "Philosophy", status: "Available", stock: 12, rating: 4.9, image: "https://placehold.co/400x600/3b82f6/white?text=War" },
];

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState(initialWishlist);

  const removeItem = (id) => {
    setWishlist(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-8 relative">
      {/* Background Blobs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-50/50 rounded-full blur-3xl -z-10" />

      {/* Header Section */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold text-primary tracking-tight">My Wishlist</h1>
          <p className="text-secondary font-medium">Keep track of books you want to read in the future.</p>
        </div>
        
        <div className="flex items-center gap-3">
           <Badge variant="secondary" className="px-4 py-1.5 rounded-full text-xs font-bold">
             {wishlist.length} {wishlist.length === 1 ? 'Book' : 'Books'} Saved
           </Badge>
        </div>
      </section>

      {/* Wishlist Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {wishlist.length > 0 ? (
            wishlist.map((book, idx) => (
              <motion.div
                key={book.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="h-full overflow-hidden group flex flex-col border-border/40 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300">
                  <Card.Content className="p-0 flex flex-col flex-1">
                    {/* Cover Image */}
                    <div className="relative aspect-[3/4.5] overflow-hidden bg-slate-100">
                      <img 
                        src={book.image} 
                        alt={book.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge 
                          variant={book.status === 'Available' ? 'primary' : 'secondary'}
                          className="shadow-lg backdrop-blur-md bg-white/90"
                        >
                          {book.status}
                        </Badge>
                      </div>
                      <button 
                        onClick={() => removeItem(book.id)}
                        className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-md text-secondary hover:text-rose-500 hover:bg-white transition-all shadow-sm"
                        title="Remove from wishlist"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    {/* Book Info */}
                    <div className="p-5 space-y-4 flex flex-col flex-1">
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[10px] font-bold text-accent uppercase tracking-widest">{book.category}</span>
                          <div className="flex items-center gap-0.5 text-amber-500">
                            <Star size={12} fill="currentColor" />
                            <span className="text-xs font-bold">{book.rating}</span>
                          </div>
                        </div>
                        <h3 className="text-base font-bold text-primary mb-1 line-clamp-1">{book.title}</h3>
                        <p className="text-xs text-secondary font-medium">{book.author}</p>
                      </div>

                      <div className="flex items-center gap-4 py-2 border-y border-border/30">
                        <div className="flex items-center gap-1.5 text-secondary">
                          <Users size={14} className="text-accent" />
                          <span className="text-[10px] font-bold">{book.stock} copies</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-secondary border-l border-border/30 pl-4">
                          <BookOpen size={14} className="text-accent" />
                          <span className="text-[10px] font-bold">Hardcover</span>
                        </div>
                      </div>

                      <div className="mt-auto pt-2">
                        {book.status === 'Available' ? (
                          <Button variant="primary" className="w-full h-11 rounded-xl text-xs gap-2 shadow-md shadow-primary/10">
                            <ShoppingCart size={16} />
                            Borrow Directly
                          </Button>
                        ) : (
                          <Button variant="outline" className="w-full h-11 rounded-xl text-xs gap-2 border-border/60 text-secondary hover:bg-slate-50">
                            View Details
                            <ArrowRight size={16} />
                          </Button>
                        )}
                      </div>
                    </div>
                  </Card.Content>
                </Card>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-12">
              <EmptyState 
                title="Your wishlist is empty"
                description="Explore our catalog and save books you're interested in for later reading."
                icon={Heart}
                actionLabel="Explore Catalog"
                onAction={() => window.location.href = '/dashboard/catalogue'}
              />
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

'use client';

import React, { use } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { 
  Button, 
  Badge, 
  Card, 
} from '@/components/ui';
import { 
  BookOpen, 
  Heart, 
  Share2, 
  Info, 
  CheckCircle, 
  AlertCircle,
  ArrowLeft,
  Star
} from 'lucide-react';
import { motion } from 'framer-motion';
import bookService from '@/services/bookService';
import loanService from '@/services/loanService';
import { useApi } from '@/hooks/useApi';
import { toast } from 'sonner';
import Link from 'next/link';

const relatedBooks = [
  { id: 2, title: "Echoes of History", author: "M. Dubois", category: "History", status: "Available", image: "https://placehold.co/400x600/334155/white?text=History" },
  { id: 3, title: "Code & Create", author: "J. Lee", category: "Technology", status: "Available", image: "https://placehold.co/400x600/3b82f6/white?text=Code" },
  { id: 6, title: "Deep Learning Essentials", author: "Prof. Zhang", category: "Technology", status: "Available", image: "https://placehold.co/400x600/1e293b/white?text=AI" },
  { id: 8, title: "The Art of War", author: "Sun Tzu", category: "Philosophy", status: "Available", image: "https://placehold.co/400x600/3b82f6/white?text=War" },
];

export default function BookDetailPage({ params }) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;

  const { data: bookResponse, loading } = useApi(() => bookService.getBook(id));
  const { loading: borrowing, request: requestLoan } = useApi(loanService.requestLoan);

  const book = bookResponse || null;

  const handleBorrow = async () => {
    try {
      await requestLoan(book.id);
      toast.success('Loan request submitted successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to request loan');
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!book) return <div className="min-h-screen flex items-center justify-center">Book not found</div>;

  return (
    <div className="min-h-screen bg-background selection:bg-accent/20">
      <Header />

      <main className="relative overflow-hidden">
        {/* Background Decorative Blobs */}
        <div className="absolute top-20 -left-20 w-96 h-96 bg-slate-200/40 rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="absolute bottom-20 -right-20 w-80 h-80 bg-blue-100/30 rounded-full blur-3xl -z-10" />

        <div className="container max-w-7xl mx-auto px-6 py-12">
          
          {/* Breadcrumbs & Back */}
          <div className="mb-8 flex items-center justify-between">
            <Link href="/catalogue">
              <Button variant="ghost" size="sm" className="flex items-center gap-2 text-secondary hover:text-primary border-none">
                <ArrowLeft size={16} />
                Back to Catalog
              </Button>
            </Link>
            <div className="flex items-center gap-4">
              <Button variant="outline" isIconOnly size="sm" className="rounded-full border-border">
                <Share2 size={16} className="text-secondary" />
              </Button>
              <Button variant="outline" isIconOnly size="sm" className="rounded-full border-border">
                <Heart size={16} className="text-secondary" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left: Book Cover & Quick Info */}
            <div className="lg:col-span-4 space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="p-0 overflow-hidden border-none shadow-2xl shadow-blue-900/10 rounded-2xl aspect-[3/4.5]">
                  <img 
                    src={book.cover_image} 
                    alt={book.title} 
                    className="w-full h-full object-cover"
                  />
                </Card>
              </motion.div>

              <Card className="p-6 rounded-2xl bg-slate-50/50 border-border/40">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <p className="text-[10px] uppercase tracking-widest text-secondary font-bold mb-1">Year</p>
                    <p className="text-sm font-bold text-primary">{book.publication_year}</p>
                  </div>
                  <div className="text-center border-l border-border/50">
                    <p className="text-[10px] uppercase tracking-widest text-secondary font-bold mb-1">Language</p>
                    <p className="text-sm font-bold text-primary">{book.language || 'English'}</p>
                  </div>
                  <div className="text-center border-t border-border/50 pt-4">
                    <p className="text-[10px] uppercase tracking-widest text-secondary font-bold mb-1">Stock</p>
                    <p className="text-sm font-bold text-primary">{book.stock}</p>
                  </div>
                  <div className="text-center border-l border-t border-border/50 pt-4">
                    <p className="text-[10px] uppercase tracking-widest text-secondary font-bold mb-1">Publisher</p>
                    <p className="text-[10px] font-bold text-primary leading-tight">{book.publisher}</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Right: Details & Actions */}
            <div className="lg:col-span-8 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3">
                  <Badge variant="primary" className="text-[10px] px-3 uppercase">{book.category?.name}</Badge>
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star size={14} fill="currentColor" />
                    <span className="text-sm font-bold">4.8</span>
                    <span className="text-xs text-secondary font-medium">(124 reviews)</span>
                  </div>
                </div>
                
                <h1 className="text-4xl md:text-5xl font-extrabold text-primary tracking-tight">{book.title}</h1>
                <p className="text-xl text-secondary font-medium">by <span className="text-accent underline decoration-accent/30 underline-offset-4">{book.author}</span></p>
                
                <div className="flex flex-wrap items-center gap-6 pt-4">
                  <div className="flex items-center gap-2">
                    <Info size={16} className="text-secondary" />
                    <span className="text-sm text-secondary font-medium">ISBN: <span className="text-primary font-bold">{book.isbn}</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    {book.available_stock > 0 ? (
                      <>
                        <CheckCircle size={16} className="text-emerald-500" />
                        <span className="text-sm text-emerald-600 font-bold">Ready to Borrow</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle size={16} className="text-rose-500" />
                        <span className="text-sm text-rose-600 font-bold">Currently Out of Stock</span>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="md:col-span-2 p-8 rounded-2xl shadow-sm border-border/40">
                  <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                    <BookOpen size={20} className="text-accent" />
                    About this book
                  </h3>
                  <p className="text-secondary leading-relaxed text-sm md:text-base">
                    {book.description}
                  </p>
                </Card>

                <Card className="p-8 rounded-2xl bg-slate-900 text-white border-none shadow-xl shadow-blue-900/20">
                  <div className="space-y-6">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-2">Availability Status</p>
                      <div className="flex items-end justify-between">
                        <span className="text-3xl font-bold">{book.available_stock}</span>
                        <span className="text-sm text-slate-400 mb-1">/ {book.stock} total</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-800 rounded-full mt-3 overflow-hidden">
                        <div 
                          className="h-full bg-blue-500 rounded-full" 
                          style={{ width: `${(book.available_stock / book.stock) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="space-y-3 pt-4">
                      <Button 
                        variant="primary" 
                        loading={borrowing}
                        disabled={book.available_stock === 0}
                        className="w-full h-12 rounded-xl bg-blue-500 hover:bg-blue-600 border-none shadow-lg shadow-blue-500/20"
                        onPress={handleBorrow}
                      >
                        Borrow this book
                      </Button>
                      <Button variant="ghost" className="w-full h-12 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 border-white/10">
                        Add to Wishlist
                      </Button>
                    </div>
                    
                    <p className="text-[10px] text-center text-slate-500 font-medium italic">
                      Note: You must be a registered member to borrow books.
                    </p>
                  </div>
                </Card>
              </div>

              {/* Related Books Section */}
              <div className="pt-12">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-bold text-primary">Related Books</h3>
                  <Link href="/catalogue">
                    <Button variant="ghost" className="text-accent font-bold border-none">View All</Button>
                  </Link>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {relatedBooks.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.1 }}
                    >
                      <Card className="p-0 overflow-hidden group h-full flex flex-col hover:-translate-y-1 transition-all duration-300 shadow-sm border-border/40">
                        <div className="aspect-[3/4] overflow-hidden bg-slate-100">
                          <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>
                        <div className="p-4 flex-1 flex flex-col">
                          <h4 className="text-xs font-bold text-primary line-clamp-1 mb-1">{item.title}</h4>
                          <p className="text-[10px] text-secondary font-medium mb-3">{item.author}</p>
                          <Badge variant={item.status === 'Available' ? 'primary' : 'secondary'} className="text-[8px] px-2 w-fit mt-auto">
                            {item.status}
                          </Badge>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

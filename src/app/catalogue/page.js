'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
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
  ChevronRight,
  Grid,
  List
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import bookService from '@/services/bookService';
import categoryService from '@/services/categoryService';
import { useApi } from '@/hooks/useApi';
import Link from 'next/link';

const availabilityOptions = [
  { label: 'All Status', value: 'all' },
  { label: 'Available', value: 'available' },
  { label: 'Borrowed', value: 'borrowed' },
];

export default function CataloguePage() {
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const { data: catResponse } = useApi(categoryService.getCategories);
  const { data: bookResponse, loading, request: fetchBooks } = useApi(() => 
    bookService.getBooks({ 
      search: searchQuery, 
      category: selectedCategory !== 'all' ? selectedCategory : '' 
    })
  );

  const books = bookResponse?.data || [];
  const categoriesList = catResponse || [];

  React.useEffect(() => {
    const timer = setTimeout(() => {
      fetchBooks();
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-background selection:bg-accent/20">
      <Header />

      <main className="relative overflow-hidden">
        {/* Background Decorative Blobs */}
        <div className="absolute top-20 -left-20 w-96 h-96 bg-slate-200/40 rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="absolute bottom-20 -right-20 w-80 h-80 bg-blue-100/30 rounded-full blur-3xl -z-10" />

        {/* Hero Section */}
        <div className="bg-gradient-to-b from-white/50 to-background py-16 px-6 border-b border-border/40">
          <div className="container max-w-7xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-4 tracking-tight">Explore Our Digital Library</h1>
              <p className="text-lg text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
                Discover thousands of books, research papers, and academic resources curated for your academic excellence.
              </p>
              
              <div className="max-w-2xl mx-auto">
                <Card className="p-1 rounded-2xl shadow-xl shadow-blue-900/5 bg-white border-border/40">
                  <div className="flex items-center">
                    <div className="pl-4 pr-2 text-secondary">
                      <Search size={20} />
                    </div>
                    <input 
                      type="text" 
                      placeholder="Search by title, author, or ISBN..." 
                      className="flex-1 py-4 bg-transparent border-none outline-none text-sm font-medium"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <div className="pr-1">
                      <Button variant="primary" className="h-12 px-6 rounded-xl">
                        Search
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Catalog Content */}
        <div className="container max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col lg:flex-row gap-10">
            
            {/* Filters Sidebar */}
            <aside className="w-full lg:w-64 shrink-0 space-y-8">
              <div className="flex items-center justify-between lg:hidden mb-4">
                <Button variant="outline" className="w-full flex items-center justify-center gap-2">
                  <Filter size={18} />
                  Filters
                </Button>
              </div>

              <div className="hidden lg:block space-y-8">
                <div>
                  <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-4">Category</h3>
                  <div className="space-y-2">
                    <button 
                      onClick={() => setSelectedCategory('all')}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-between group ${selectedCategory === 'all' ? 'bg-blue-50 text-primary' : 'text-secondary hover:bg-slate-50 hover:text-primary'}`}
                    >
                      All Categories
                      <ChevronRight size={14} className={selectedCategory === 'all' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} />
                    </button>
                    {categoriesList.map((cat) => (
                      <button 
                        key={cat.id} 
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-between group ${selectedCategory === cat.id ? 'bg-blue-50 text-primary' : 'text-secondary hover:bg-slate-50 hover:text-primary'}`}
                      >
                        {cat.name}
                        <ChevronRight size={14} className={selectedCategory === cat.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-4">Availability</h3>
                  <Select options={availabilityOptions} placeholder="Filter by status" />
                </div>

                <Card className="bg-slate-900 text-white border-none p-6 rounded-2xl">
                  <div className="space-y-4">
                    <BookOpen size={24} className="text-blue-400" />
                    <p className="font-bold">Premium Access</p>
                    <p className="text-xs text-slate-400">Unlock restricted books and papers by upgrading your membership.</p>
                    <Button variant="secondary" className="w-full text-xs py-2">Learn More</Button>
                  </div>
                </Card>
              </div>
            </aside>

            {/* Book Grid */}
            <section className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                  <p className="text-sm text-secondary font-medium">
                    Showing <span className="text-primary font-bold">{books.length}</span> academic results
                  </p>
                </div>
                
                <div className="flex items-center gap-4">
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
                  
                  <Select 
                    placeholder="Sort by" 
                    options={[
                      { label: 'Newest', value: 'newest' },
                      { label: 'Most Borrowed', value: 'popular' },
                      { label: 'Title A-Z', value: 'title' },
                    ]}
                    className="w-40"
                  />
                </div>
              </div>

              <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
                <AnimatePresence>
                  {books.map((book, idx) => (
                    <motion.div
                      key={book.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                    >
                      <Card className="h-full overflow-hidden flex flex-col group hover:-translate-y-1 duration-300">
                        <Card.Content className="p-0">
                          <div className="relative aspect-[3/4] overflow-hidden bg-slate-100">
                            <img 
                              src={book.cover_image} 
                              alt={book.title} 
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute top-3 left-3">
                              <Badge 
                                variant={book.available_stock > 0 ? 'primary' : 'secondary'}
                                className="shadow-lg backdrop-blur-md bg-white/90"
                              >
                                {book.available_stock > 0 ? 'Available' : 'Borrowed'}
                              </Badge>
                            </div>
                          </div>
                          <div className="p-5 flex flex-col flex-1">
                            <div className="mb-2">
                              <span className="text-[10px] font-bold text-accent uppercase tracking-widest">{book.category?.name}</span>
                            </div>
                            <h3 className="text-base font-bold text-primary mb-1 line-clamp-1 group-hover:text-accent transition-colors">
                              {book.title}
                            </h3>
                            <p className="text-xs text-secondary font-medium mb-4">{book.author}</p>
                            
                            <div className="mt-auto space-y-3">
                              <div className="flex items-center justify-between text-[10px] text-slate-400">
                                <span>ISBN: {book.isbn}</span>
                              </div>
                              <Link href={`/book/${book.id}`} className="block">
                                <Button variant="outline" className="w-full h-10 text-xs rounded-xl group-hover:bg-primary group-hover:text-white transition-all">
                                  View Detail
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </Card.Content>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Pagination */}
              <div className="mt-16 flex justify-center">
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="rounded-lg h-9">Prev</Button>
                  {[1, 2, 3, 4].map(page => (
                    <button 
                      key={page} 
                      className={`w-9 h-9 rounded-lg text-xs font-bold transition-all ${page === 1 ? 'bg-primary text-white shadow-md shadow-primary/20' : 'hover:bg-slate-100 text-secondary'}`}
                    >
                      {page}
                    </button>
                  ))}
                  <Button variant="outline" size="sm" className="rounded-lg h-9">Next</Button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
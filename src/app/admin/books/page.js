'use client';

import React, { useState } from 'react';
import { 
  Table, 
  Input, 
  Button, 
  Badge, 
  Select, 
  Modal,
  Card 
} from '@/components/ui';
import { 
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  Filter, 
  BookCopy, 
  MoreHorizontal,
  AlertTriangle,
  ArrowUpDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import bookService from '@/services/bookService';
import categoryService from '@/services/categoryService';
import { useApi } from '@/hooks/useApi';
import { toast } from 'sonner';

export default function BookManagementPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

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

  const handleDeleteClick = (book) => {
    setSelectedBook(book);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    try {
      await bookService.deleteBook(selectedBook.id);
      toast.success('Book deleted successfully');
      fetchBooks();
      setIsDeleteModalOpen(false);
    } catch (error) {
      toast.error('Failed to delete book');
    }
  };

  return (
    <div className="space-y-8 relative">
      {/* Background Blobs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-50/50 rounded-full blur-3xl -z-10" />

      {/* Header Section */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-primary tracking-tight">Book Management</h1>
          <p className="text-secondary font-medium mt-1">Manage library catalog, update stock, and categorize collections.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Link href="/admin/books/new">
            <Button variant="primary" className="rounded-xl px-6 shadow-lg shadow-primary/20 h-11">
              <Plus size={18} className="mr-2" />
              Add New Book
            </Button>
          </Link>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <Card className="p-4 rounded-2xl border-none shadow-xl shadow-blue-900/5 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-end">
          <div className="lg:col-span-2">
            <Input 
              placeholder="Search by title, author, or ISBN..." 
              className="h-11"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target ? e.target.value : e)}
              startContent={<Search size={18} className="text-secondary" />}
            />
          </div>
          <div>
            <Select 
              options={[
                { label: 'All Categories', value: 'all' },
                ...categoriesList.map(c => ({ label: c.name, value: c.id }))
              ]} 
              value={selectedCategory}
              onChange={(val) => setSelectedCategory(val)}
              placeholder="Filter Category"
              className="h-11"
            />
          </div>
          <div>
            <Button variant="outline" className="w-full h-11 rounded-xl border-border/60 text-secondary gap-2">
              <Filter size={18} />
              More Filters
            </Button>
          </div>
        </div>
      </Card>

      {/* Books Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Table 
          columns={[
            { id: 'book', label: 'Book Details' },
            { id: 'category', label: 'Category' },
            { id: 'stock', label: 'Stock Status' },
            { id: 'actions', label: 'Actions' },
          ]}
          data={books}
          loading={loading}
          renderCell={(item, colId) => {
            if (colId === 'book') {
              return (
                <div className="flex items-center gap-4 py-1">
                  <div className="w-10 h-14 rounded-md overflow-hidden bg-slate-100 shadow-sm shrink-0">
                    <img src={item.cover_image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-primary leading-tight line-clamp-1">{item.title}</span>
                    <span className="text-[10px] text-secondary font-medium">{item.author}</span>
                    <span className="text-[9px] text-slate-400 font-bold mt-1">ISBN: {item.isbn}</span>
                  </div>
                </div>
              );
            }
            if (colId === 'category') {
              return (
                <Badge variant="secondary" className="text-[10px] px-2 uppercase">
                  {item.category?.name}
                </Badge>
              );
            }
            if (colId === 'stock') {
              const available = item.available_stock;
              const percent = (available / item.stock) * 100;
              return (
                <div className="space-y-2 min-w-[120px]">
                  <div className="flex items-center justify-between text-[10px] font-bold">
                    <span className={available === 0 ? 'text-rose-500' : 'text-primary'}>
                      {available} Available
                    </span>
                    <span className="text-secondary">{item.stock} Total</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${available === 0 ? 'bg-rose-400' : 'bg-accent'}`} 
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            }
            if (colId === 'actions') {
              return (
                <div className="flex items-center gap-2">
                  <Button variant="ghost" isIconOnly size="sm" className="text-secondary hover:text-primary border-none">
                    <Edit2 size={16} />
                  </Button>
                  <Button 
                    variant="ghost" 
                    isIconOnly 
                    size="sm" 
                    className="text-secondary hover:text-rose-500 border-none"
                    onPress={() => handleDeleteClick(item)}
                  >
                    <Trash2 size={16} />
                  </Button>
                  <Button variant="ghost" isIconOnly size="sm" className="text-secondary border-none">
                    <MoreHorizontal size={16} />
                  </Button>
                </div>
              );
            }
            return item[colId];
          }}
        />
      </motion.div>

      {/* Pagination Placeholder */}
      <div className="flex items-center justify-between pt-4">
        <p className="text-xs text-secondary font-medium">Showing 1 to {books.length} of 45 books</p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-9 px-4 rounded-lg border-border/60 text-secondary" disabled>Previous</Button>
          <Button variant="outline" size="sm" className="h-9 px-4 rounded-lg border-border/60 text-primary font-bold">Next</Button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)}>
        <Modal.Header className="flex flex-col gap-1 items-center text-center p-8">
          <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 mb-4">
            <AlertTriangle size={32} />
          </div>
          <h3 className="text-xl font-extrabold text-primary">Delete Book</h3>
          <p className="text-sm text-secondary font-medium mt-2">
            Are you sure you want to delete <span className="text-primary font-bold">"{selectedBook?.title}"</span>? This action cannot be undone.
          </p>
        </Modal.Header>
        <Modal.Footer className="flex gap-3 p-8 pt-0">
          <Button variant="ghost" className="flex-1 h-11 rounded-xl border-border/60 text-secondary font-bold" onPress={() => setIsDeleteModalOpen(false)}>
            Cancel
          </Button>
          <Button variant="primary" className="flex-1 h-11 rounded-xl bg-rose-600 hover:bg-rose-700 border-none shadow-lg shadow-rose-900/10 font-bold" onPress={confirmDelete}>
            Yes, Delete Book
          </Button>
        </Modal.Footer>
      </Modal>

    </div>
  );
}

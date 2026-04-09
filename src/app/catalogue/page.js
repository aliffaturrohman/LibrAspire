import React from 'react';
import { Search, ChevronDown } from 'lucide-react';
import Header from '../../components/Header';

const books = [
  { id: 1, title: "The Quantum Frontier", author: "Dr. A. Sharma", category: "Science", status: "Available", image: "https://placehold.co/300x400/1e293b/white?text=Quantum" },
  { id: 2, title: "Echoes of History", author: "M. Dubois", category: "History", status: "Available", image: "https://placehold.co/300x400/334155/white?text=History" },
  { id: 3, title: "Code & Create", author: "J. Lee", category: "Technology", status: "Available", image: "https://placehold.co/300x400/3b82f6/white?text=Code" },
  { id: 4, title: "The Silent Ocean", author: "E. Grant", category: "Business", status: "Borrowed", image: "https://placehold.co/300x400/64748b/white?text=Ocean" },
  { id: 5, title: "Financial Freedom", author: "R. Carter", category: "Business", status: "Borrowed", image: "https://placehold.co/300x400/e2e8f0/1e293b?text=Finance" },
  // Tambahkan lebih banyak jika perlu...
];

const BookCard = ({ book }) => (
  <div className="bg-card-bg border border-border-color rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col p-4">
    <div className="aspect-[3/4] rounded-lg mb-4 overflow-hidden bg-bg-light">
      <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
    </div>
    <h3 className="font-bold text-primary text-sm line-clamp-1">{book.title}</h3>
    <p className="text-text-secondary text-xs mb-3">{book.author}</p>
    
    <div className="flex items-center gap-2 mb-4">
      <span className="px-2 py-0.5 rounded-full border border-border-color text-[10px] text-text-secondary uppercase font-semibold">
        {book.category}
      </span>
      <span className={`flex items-center gap-1 text-[10px] font-bold ${book.status === 'Available' ? 'text-green-600' : 'text-red-500'}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${book.status === 'Available' ? 'bg-green-600' : 'bg-red-500'}`}></span>
        {book.status}
      </span>
    </div>
    
    <button className="w-full py-2 border border-border-color rounded-lg text-xs font-bold text-secondary hover:bg-bg-light transition-colors mt-auto">
      View Details
    </button>
  </div>
);

const LibraSpace = () => {
  return (
    <div className="min-h-screen bg-bg-light font-sans text-primary">
      <Header />

      {/* Hero Section */}
      <header className="py-16 px-6 text-center bg-gradient-to-b from-white to-bg-light">
        <h1 className="text-4xl font-bold mb-2">"Book Catalog"</h1>
        <p className="text-text-secondary">Browse and discover available books.</p>
      </header>

      {/* Search & Filter Bar */}
      <div className="max-w-6xl mx-auto px-6 -mt-10">
        <div className="bg-card-bg p-3 rounded-2xl shadow-xl shadow-blue-900/5 border border-border-color flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-[250px] relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search by title, author, or category..." 
              className="w-full pl-11 pr-4 py-3 bg-bg-light border-none rounded-xl text-sm focus:ring-2 focus:ring-accent outline-none"
            />
          </div>
          
          <div className="flex gap-2 flex-wrap">
            {['Category', 'Author', 'Publication Year', 'Availability'].map((filter) => (
              <button key={filter} className="px-4 py-3 bg-bg-light border border-border-color rounded-xl text-xs font-semibold flex items-center gap-2 hover:bg-white transition-all">
                {filter} <ChevronDown className="w-3 h-3 text-text-secondary" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Book Grid Section */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-8">
          <p className="text-sm text-text-secondary font-medium">Showing <span className="text-primary font-bold">24</span> of 1,240 books</p>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-text-secondary">Sort by</span>
            <button className="font-bold flex items-center gap-1">Newest <ChevronDown className="w-3 h-3" /></button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-16 flex justify-center items-center gap-2">
          <button className="p-2 text-text-secondary hover:text-primary">{"< Previous"}</button>
          {[1, 2, 3].map((num) => (
            <button 
              key={num} 
              className={`w-8 h-8 rounded-full text-xs font-bold transition-colors ${num === 1 ? 'bg-primary text-white' : 'hover:bg-gray-200'}`}
            >
              {num}
            </button>
          ))}
          <button className="p-2 text-text-secondary hover:text-primary">{"Next >"}</button>
        </div>
      </main>

    </div>
  );
};

export default LibraSpace;
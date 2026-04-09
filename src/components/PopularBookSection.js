'use client';

const allBooks = [
  { id: 1, title: "The Subtle Art of Not Giving a F*ck", author: "Mark Manson", year: 2016, status: "Available", category: "Business", cover: "/assets/The Subtle Art of Not Giving a Fck.png" },
  { id: 2, title: "Atomic Habits", author: "James Clear", year: 2018, status: "Available", category: "Business", cover: "/assets/Atomic Habits.png" },
  { id: 3, title: "A Court of Thorns and Roses", author: "Sarah J. Maas", year: 2015, status: "Available", category: "Novel", cover: "/assets/a-court-of-thorns-and-roses.png" },
  { id: 4, title: "Bumi", author: "Tere Liye", year: 2014, status: "Available", category: "Novel", cover: "/assets/Bumi.png" },
  { id: 5, title: "Ikigai", author: "Héctor García & Francesc Miralles", year: 2016, status: "Available", category: "Business", cover: "/assets/ikigai.png" },
  { id: 6, title: "Laut Bercerita", author: "Leila S. Chudori", year: 2017, status: "Borrowed", category: "Novel", cover: "/assets/Laut-Bercerita.png" },
  { id: 7, title: "Seporsi Mie Ayam Sebelum Mati", author: "Brian Khrisna", year: 2021, status: "Available", category: "Novel", cover: "/assets/seporsi-mie-ayam-sebelum-mati.png" },
  { id: 8, title: "It Ends with Us", author: "Colleen Hoover", year: 2016, status: "Reserved", category: "Novel", cover: "/assets/it-ends-with-us.png" },
  { id: 9, title: "Insecurity Is My Middle Name", author: "Alvi Syahrin", year: 2020, status: "Reserved", category: "Education", cover: "/assets/Insecurity_Is_My_Middle_Name.png" },
  { id: 10, title: "Cantik Itu Luka", author: "Eka Kurniawan", year: 2002, status: "Reserved", category: "Novel", cover: "/assets/cantik-itu-luka.png" },
];

const statusColor = {
  Available: "bg-green-100 text-green-800",
  Borrowed: "bg-red-100 text-red-800",
  Reserved: "bg-orange-100 text-orange-800",
};

export default function PopularBooksSection({ searchTerm, selectedCategory }) {
  const filteredBooks = allBooks.filter((book) => {
    const matchSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = selectedCategory === '' || book.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  return (
    <section className="popular-books py-16 bg-bg-light">
      <div className="container max-w-6xl mx-auto px-5">
        <h2 className="text-3xl font-bold text-primary text-center mb-8">Popular Books</h2>
        {filteredBooks.length === 0 ? (
          <p className="text-center text-text-secondary">Tidak ada buku yang cocok.</p>
        ) : (
          <div className="books-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {filteredBooks.map((book) => (
              <article key={book.id} className="book-card bg-white border border-border-color rounded-lg p-4 transition-all hover:shadow-xl hover:-translate-y-1">
                <img className="book-cover w-full h-auto mb-3 rounded" src={book.cover} alt={book.title} />
                <h3 className="text-base font-semibold text-primary mb-2">{book.title}</h3>
                <p className="text-sm text-text-secondary mb-2">Penulis: {book.author} ({book.year})</p>
                <p className="text-sm">
                  Status: <span className={`badge inline-block px-2 py-1 rounded text-xs font-bold ${statusColor[book.status]}`}>{book.status}</span>
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
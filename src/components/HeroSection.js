'use client';

export default function HeroSection({ searchTerm, setSearchTerm }) {
  return (
    <section className="hero py-16 text-center bg-linear-to-br from-[#f0f4f8] to-white relative overflow-hidden">
      <div className="container max-w-6xl mx-auto px-5 relative z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">
          Find and Borrow Books Easily
        </h2>
        <p className="text-xl text-text-secondary mb-8">
          Access thousands of books anytime, anywhere.
        </p>
        <img
          className="hero-image w-1/5 h-auto mb-8 mx-auto"
          src="/assets/Digital Library.png"
          alt="Digital Library Illustration"
        />
        <div className="search-box flex justify-center gap-2 max-w-md mx-auto">
          <input
            type="text"
            placeholder="Search by title, author, or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-3 border border-border-color rounded-full text-base outline-none focus:border-accent transition-colors"
          />
          <button
            className="btn btn-primary px-6 py-3 rounded-full font-medium transition-all duration-300 bg-primary text-white hover:bg-secondary hover:-translate-y-0.5 hover:shadow-lg"
            onClick={() => {}}
          >
            Cari
          </button>
        </div>
      </div>
    </section>
  );
}
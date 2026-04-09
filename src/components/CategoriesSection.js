'use client';

const categories = [
  { name: 'Technology', count: 2500, filterKey: 'Technology' },
  { name: 'Science', count: 1800, filterKey: 'Science' },
  { name: 'Novel', count: 4200, filterKey: 'Novel' },
  { name: 'Business', count: 1500, filterKey: 'Business' },
  { name: 'History', count: 1200, filterKey: 'History' },
  { name: 'Education', count: 1300, filterKey: 'Education' },
];

export default function CategoriesSection({ selectedCategory, setSelectedCategory }) {
  return (
    <section className="categories py-16 bg-white">
      <div className="container max-w-6xl mx-auto px-5">
        <h2 className="text-3xl font-bold text-primary text-center mb-8">Book Categories</h2>
        <ul className="categories-list grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((cat) => (
            <li
              key={cat.name}
              onClick={() => setSelectedCategory(selectedCategory === cat.filterKey ? '' : cat.filterKey)}
              className={`category-item bg-[#f1f5f9] p-6 rounded-xl text-center font-medium cursor-pointer transition-all hover:shadow-lg ${
                selectedCategory === cat.filterKey ? 'ring-2 ring-accent bg-white' : ''
              }`}
            >
              {cat.name} ({cat.count.toLocaleString()} books)
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
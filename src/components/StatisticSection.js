export default function StatisticsSection() {
  return (
    <section className="statistics py-16 bg-bg-light">
      <div className="container max-w-6xl mx-auto px-5">
        <h2 className="text-3xl font-bold text-primary text-center mb-8">Statistics</h2>
        <div className="stats-grid flex justify-center gap-8 flex-wrap">
          <p className="stat-item text-center">
            <strong className="text-3xl font-extrabold block text-primary">12.500+</strong> Books
          </p>
          <p className="stat-item text-center">
            <strong className="text-3xl font-extrabold block text-primary">3.200+</strong> Members
          </p>
          <p className="stat-item text-center">
            <strong className="text-3xl font-extrabold block text-primary">850+</strong> Monthly Borrows
          </p>
        </div>
      </div>
    </section>
  );
}
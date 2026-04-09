export default function HowItWorksSection() {
  const steps = [
    { number: '1', title: 'Register', desc: 'Buat akun gratis.' },
    { number: '2', title: 'Search Book', desc: 'Temukan buku yang diinginkan.' },
    { number: '3', title: 'Request Borrow', desc: 'Ajukan peminjaman.' },
    { number: '4', title: 'Pick Up Book', desc: 'Ambil buku di perpustakaan.' },
  ];

  return (
    <section className="how-it-works py-16 bg-white">
      <div className="container max-w-6xl mx-auto px-5">
        <h2 className="text-3xl font-bold text-primary text-center mb-8">How It Works</h2>
        {steps.map((step) => (
          <div key={step.number} className="step bg-bg-light p-4 rounded-lg mb-4 transition-all hover:shadow-md">
            <span className="step-number font-bold text-primary">{step.number}. {step.title}</span> - {step.desc}
          </div>
        ))}
      </div>
    </section>
  );
}
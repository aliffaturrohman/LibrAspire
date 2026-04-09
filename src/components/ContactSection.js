'use client';

import { useState } from 'react';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Nama wajib diisi';
    if (!form.email.trim()) newErrors.email = 'Email wajib diisi';
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Email tidak valid';
    if (!form.message.trim()) newErrors.message = 'Pesan wajib diisi';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log('Form submitted:', form);
      setSubmitted(true);
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <section className="contact py-16 bg-white">
      <div className="container max-w-6xl mx-auto px-5">
        <h2 className="text-3xl font-bold text-primary text-center mb-8">Contact Us</h2>
        <form onSubmit={handleSubmit} className="contact-form max-w-lg mx-auto">
          <div className="form-group mb-6">
            <label htmlFor="name" className="block mb-2 font-medium text-primary">Nama Lengkap:</label>
            <input
              type="text"
              id="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 border border-border-color rounded-md text-base focus:outline-none focus:border-accent"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>
          <div className="form-group mb-6">
            <label htmlFor="email" className="block mb-2 font-medium text-primary">Email:</label>
            <input
              type="email"
              id="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 border border-border-color rounded-md text-base focus:outline-none focus:border-accent"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>
          <div className="form-group mb-6">
            <label htmlFor="message" className="block mb-2 font-medium text-primary">Pesan:</label>
            <textarea
              id="message"
              rows="5"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-3 border border-border-color rounded-md text-base focus:outline-none focus:border-accent"
            ></textarea>
            {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
          </div>
          <button
            type="submit"
            className="w-full px-6 py-3 rounded-md font-medium transition-all duration-300 bg-primary text-white hover:bg-secondary hover:-translate-y-0.5 hover:shadow-lg"
          >
            Kirim Pesan
          </button>
          {submitted && <p className="text-green-600 text-center mt-4">Pesan berhasil dikirim!</p>}
        </form>
      </div>
    </section>
  );
}
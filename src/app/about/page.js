'use client';
import React from 'react';
import {
    Search,
    BookOpen,
    Clock,
    UserCheck,
    BadgeCheck ,
    Users,
    BookMarked,
    ArrowUpRight
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// Data untuk Section "What We Offer"
const offers = [
    {
        title: "Easy Book Search",
        icon: <Search className="w-6 h-6 text-accent" />,
        desc: "Temukan koleksi buku dengan sistem pencarian pintar."
    },
    {
        title: "Smart Borrowing System",
        icon: <BookOpen className="w-6 h-6 text-accent" />,
        desc: "Proses peminjaman digital yang cepat dan terintegrasi."
    },
    {
        title: "Real-Time Availability",
        icon: <Clock className="w-6 h-6 text-accent" />,
        desc: "Cek status ketersediaan buku secara langsung."
    },
    {
        title: "Secure User Management",
        icon: <UserCheck className="w-6 h-6 text-accent" />,
        desc: "Data pribadi dan riwayat peminjaman terlindungi aman."
    }
];

// Data untuk Section "Our Team"
const team = [
    { name: "John Name", role: "Librarian" },
    { name: "John Name", role: "System Administrator" },
    { name: "John Name", role: "System Administrator" },
];

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-bg-light font-sans selection:bg-accent/20">
            <Header />
            {/* --- HERO SECTION --- */}
            <section className="relative overflow-hidden pt-16 pb-24 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h1 className="text-5xl font-bold text-primary tracking-tight leading-tight">
                            About LibraSpace
                        </h1>
                        <p className="text-xl text-text-secondary max-w-lg leading-relaxed">
                            Empowering readers through accessible digital library services.
                        </p>
                    </div>

                    <img
                        src="assets/LibrAspire_about.png"
                        alt="Illustration"
                        className="h-full w-auto absolute right-0 top-0 pointer-events-none select-none"
                    />
                </div>
            </section>

            {/* --- MISSION & VISION --- */}
            <section className="py-20 px-6 bg-white border-y border-border-color">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
                            Our Mission
                        </h2>
                        <p className="text-text-secondary leading-relaxed">
                            We provide accessible, efficient, and modern library services, that encourage you all in our library services to improve humanity, validatable and constant platform.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
                            Our Vision <BadgeCheck  className="w-10 h-10 text-primary" />
                        </h2>
                        <p className="text-text-secondary leading-relaxed">
                            To become a trusted digital library platform to innovate borrowing digital readings and wish library services in stability.
                        </p>
                    </div>
                </div>
            </section>

            {/* --- WHAT WE OFFER --- */}
            <section className="py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl font-bold text-primary mb-12">What We Offer</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {offers.map((offer, idx) => (
                            <div key={idx} className="bg-card-bg p-8 rounded-2xl border border-border-color shadow-sm hover:shadow-md transition-all group">
                                <div className="mb-6 bg-bg-light w-12 h-12 rounded-xl flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                                    {offer.icon}
                                </div>
                                <h3 className="font-bold text-primary mb-3 leading-snug">{offer.title}</h3>
                                <p className="text-xs text-text-secondary leading-relaxed">
                                    {offer.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- STATS SECTION --- */}
            <section className="py-16 px-6 border-y border-border-color bg-white/50">
                <div className="max-w-5xl mx-auto flex flex-wrap justify-between gap-12 text-center">
                    <div className="flex-1 min-w-[150px]">
                        <div className="text-4xl font-bold text-primary mb-1">12,500+</div>
                        <div className="text-sm text-text-secondary font-medium">Books</div>
                    </div>
                    <div className="flex-1 min-w-[150px]">
                        <div className="text-4xl font-bold text-primary mb-1">3,200+</div>
                        <div className="text-sm text-text-secondary font-medium">Members</div>
                    </div>
                    <div className="flex-1 min-w-[150px]">
                        <div className="text-4xl font-bold text-primary mb-1">850+</div>
                        <div className="text-sm text-text-secondary font-medium">Monthly Borrows</div>
                    </div>
                </div>
            </section>

            {/* --- OUR TEAM --- */}
            <section className="py-24 px-6 mb-12">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl font-bold text-primary mb-16 text-center">Our Team</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
                        {team.map((member, idx) => (
                            <div key={idx} className="flex flex-col items-center group">
                                <div className="w-32 h-32 bg-slate-200 rounded-full mb-6 overflow-hidden border-4 border-white shadow-lg group-hover:scale-105 transition-transform">
                                    <div className="w-full h-full flex items-center justify-center bg-gray-300">
                                        <Users className="text-gray-500 w-12 h-12" />
                                    </div>
                                </div>
                                <h3 className="font-bold text-primary text-lg">{member.name}</h3>
                                <p className="text-sm text-text-secondary">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer/>
        </div>
    );
}
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { User, Mail, Hash, Lock, EyeOff } from 'lucide-react';

const RegisterPage = () => {
  return (
    <div className="min-h-screen bg-bg-light font-sans flex flex-col">
      {/* Navbar */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="bg-card-bg p-8 md:p-10 rounded-2xl shadow-xl border border-border-color w-full max-w-md">
          {/* Header Section */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary mb-2">"Create Your Account"</h1>
            <p className="text-text-secondary">Join the library and start borrowing books.</p>
          </div>

          <form className="space-y-4">
            {/* Full Name */}
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary w-5 h-5" />
              <input
                type="text"
                placeholder="Full Name"
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-border-color rounded-full focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition"
              />
            </div>

            {/* Email Address */}
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary w-5 h-5" />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-border-color rounded-full focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition"
              />
            </div>

            {/* ID Number */}
            <div className="relative">
              <Hash className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary w-5 h-5" />
              <input
                type="text"
                placeholder="Student ID / Member ID (optional)"
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-border-color rounded-full focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary w-5 h-5" />
              <input
                type="password"
                placeholder="Password"
                className="w-full pl-10 pr-12 py-2.5 bg-white border border-border-color rounded-full focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition"
              />
              <EyeOff className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary w-5 h-5 cursor-pointer hover:text-accent" />
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary w-5 h-5" />
              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full pl-10 pr-12 py-2.5 bg-white border border-border-color rounded-full focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition"
              />
              <EyeOff className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary w-5 h-5 cursor-pointer hover:text-accent" />
            </div>

            {/* Terms and Policy */}
            <div className="flex items-start gap-2 py-2">
              <input 
                type="checkbox" 
                id="terms"
                className="mt-1 w-4 h-4 rounded border-border-color accent-accent" 
              />
              <label htmlFor="terms" className="text-sm text-secondary">
                I agree to the <a href="#" className="font-bold hover:underline">Terms</a> and <a href="#" className="font-bold hover:underline">Privacy Policy</a>
              </label>
            </div>

            {/* Register Button */}
            <button className="w-full bg-primary text-white py-3 rounded-full font-bold hover:bg-secondary transition-all shadow-lg shadow-primary/20 active:scale-95">
              Register
            </button>

            {/* Divider */}
            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-border-color"></div>
              <span className="flex-shrink mx-4 text-text-secondary text-sm italic">or</span>
              <div className="flex-grow border-t border-border-color"></div>
            </div>

            {/* Social Logins */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 py-2.5 border border-border-color rounded-full font-semibold text-secondary hover:bg-bg-light transition">
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-4 h-4" alt="Google" />
                <span className="text-sm">Continue with Google</span>
              </button>
              <button className="flex items-center justify-center gap-2 py-2.5 border border-border-color rounded-full font-semibold text-secondary hover:bg-bg-light transition">
                <img src="https://www.svgrepo.com/show/448239/microsoft.svg" className="w-4 h-4" alt="Microsoft" />
                <span className="text-sm">Continue with Microsoft</span>
              </button>
            </div>
          </form>

          {/* Footer Link */}
          <p className="mt-8 text-center text-sm text-text-secondary">
            Already have an account? <a href="/login" className="text-primary font-bold hover:underline">Login</a>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default RegisterPage;
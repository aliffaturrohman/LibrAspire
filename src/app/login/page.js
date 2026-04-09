import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Mail, Lock, EyeOff } from 'lucide-react';

const LoginPage = () => {
  return (
    <div className="min-h-screen bg-bg-light font-sans flex flex-col">
      {/* Navbar */}
      <Header/>
      

      {/* Main Content */}
      <main className="flex-1 flex flex-col md:flex-row items-center justify-center px-12 my-12 gap-12">
        {/* Login Card */}
        <div className="bg-card-bg p-10 rounded-2xl shadow-xl border border-border-color w-full max-w-md relative">
          <h1 className="text-3xl font-bold text-primary mb-2">Welcome Back</h1>
          <p className="text-text-secondary mb-8">Login to access your library account</p>

          <form className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-primary mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary w-5 h-5" />
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-2.5 bg-bg-light border border-border-color rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-primary mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary w-5 h-5" />
                <input 
                  type="password" 
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-10 py-2.5 bg-bg-light border border-border-color rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition"
                />
                <EyeOff className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary w-5 h-5 cursor-pointer" />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-primary font-medium cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-border-color" />
                Remember me
              </label>
              <a href="#" className="text-primary font-bold hover:underline">Forgot Password?</a>
            </div>

            <button className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-secondary transition shadow-lg shadow-primary/20">
              Login
            </button>

            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-border-color"></div>
              <span className="flex-shrink mx-4 text-text-secondary text-sm italic">or</span>
              <div className="flex-grow border-t border-border-color"></div>
            </div>

            <button className="w-full flex items-center justify-center gap-3 py-2.5 border border-border-color rounded-xl font-semibold text-secondary hover:bg-bg-light transition">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
              Continue with Google
            </button>

            <button className="w-full flex items-center justify-center gap-3 py-2.5 border border-border-color rounded-xl font-semibold text-secondary hover:bg-bg-light transition">
              <img src="https://www.svgrepo.com/show/448239/microsoft.svg" className="w-5 h-5" alt="Microsoft" />
              Continue with Microsoft
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-text-secondary">
            Don't have an account? <a href="#" className="text-primary font-bold hover:underline">Register link</a>
          </p>
        </div>
        <img src="assets/LibrAspire_about.png" className='hidden lg:block w-full max-w-lg h-auto' alt="Library Illustration" />
      </main>
      <Footer/>
    </div>
  );
};

export default LoginPage;
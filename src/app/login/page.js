'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { 
  Input, 
  Button, 
  Card,
} from '@/components/ui';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight,
  ShieldCheck,
  BookOpen
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import authService from '@/services/authService';
import { useApi } from '@/hooks/useApi';

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = React.useState(false);
  const [formData, setFormData] = React.useState({ email: '', password: '' });
  const { loading, error, request: login } = useApi(authService.login);

  const handleChange = (e, name) => {
    const value = e.target ? e.target.value : e;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await login(formData);
      const role = data.user.role.name.toLowerCase();
      
      if (role === 'administrator' || role === 'librarian') {
        router.push('/admin/dashboard');
      } else {
        router.push('/dashboard');
      }
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  return (
    <div className="min-h-screen bg-background selection:bg-accent/20 flex flex-col">
      <Header />

      <main className="flex-1 relative overflow-hidden flex items-center justify-center py-12 md:py-20 px-6">
        {/* Background Decorative Blobs */}
        <div className="absolute top-0 -left-20 w-96 h-96 bg-slate-200/40 rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="absolute bottom-0 -right-20 w-80 h-80 bg-blue-100/30 rounded-full blur-3xl -z-10" />

        <div className="container max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Column: Login Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="max-w-md mx-auto lg:mx-0">
                <div className="mb-10 text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-accent text-[10px] font-bold uppercase tracking-wider mb-4">
                    <ShieldCheck size={14} />
                    Secure Access
                  </div>
                  <h1 className="text-4xl font-extrabold text-primary mb-3 tracking-tight">Welcome Back</h1>
                  <p className="text-secondary font-medium">Access your personalized library dashboard and current loans.</p>
                </div>

                <form onSubmit={handleSubmit}>
                  <Card className="p-8 shadow-2xl shadow-blue-900/5 border-border/40 bg-white rounded-3xl">
                    <Card.Content className="p-0 space-y-6 flex flex-col">
                      <div className="space-y-4">
                        <Input 
                          label="Email Address" 
                          placeholder="name@university.edu" 
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={(e) => handleChange(e, 'email')}
                          className="h-12"
                          required
                        />
                        
                        <div className="relative">
                          <Input 
                            label="Password" 
                            placeholder="••••••••" 
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={formData.password}
                            onChange={(e) => handleChange(e, 'password')}
                            className="h-12"
                            required
                          />
                          <button 
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-[38px] text-secondary hover:text-primary transition-colors"
                          >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                      </div>

                      {error && (
                        <div className="p-3 rounded-xl bg-rose-50 text-rose-600 text-xs font-bold border border-rose-100">
                          {error}
                        </div>
                      )}

                      <div className="flex items-center justify-between">
                        <label className="flex items-center gap-2 cursor-pointer group">
                          <div className="w-5 h-5 rounded border-2 border-border group-hover:border-accent transition-colors flex items-center justify-center">
                            <div className="w-2.5 h-2.5 bg-accent rounded-sm opacity-0 group-hover:opacity-20 transition-opacity" />
                          </div>
                          <span className="text-sm font-semibold text-secondary group-hover:text-primary transition-colors">Remember me</span>
                        </label>
                        <Link href="/forgot-password" title="Forgot Password" className="text-sm font-bold text-accent hover:underline decoration-accent/30 underline-offset-4">
                          Forgot Password?
                        </Link>
                      </div>

                      <Button 
                        type="submit"
                        variant="primary" 
                        loading={loading}
                        className="w-full h-12 rounded-xl text-sm shadow-lg shadow-primary/20"
                      >
                        Sign In to Account
                        <ArrowRight size={18} className="ml-2" />
                      </Button>

                      <div className="relative flex items-center py-4">
                        <div className="flex-grow border-t border-border/60"></div>
                        <span className="flex-shrink mx-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Or continue with</span>
                        <div className="flex-grow border-t border-border/60"></div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <Button variant="outline" type="button" className="h-11 rounded-xl text-xs gap-2 border-border/60">
                          <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-4 h-4" alt="Google" />
                          Google
                        </Button>
                        <Button variant="outline" type="button" className="h-11 rounded-xl text-xs gap-2 border-border/60">
                          <img src="https://www.svgrepo.com/show/448239/microsoft.svg" className="w-4 h-4" alt="Microsoft" />
                          Microsoft
                        </Button>
                      </div>
                    </Card.Content>
                  </Card>
                </form>

                <p className="mt-8 text-center text-sm font-medium text-secondary">
                  New to LibrAspire? <Link href="/register" className="text-primary font-bold hover:underline decoration-primary/30 underline-offset-4">Create an account</Link>
                </p>
              </div>
            </motion.div>

            {/* Right Column: Illustration/Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:flex flex-col items-center text-center space-y-8"
            >
              <div className="relative w-full max-w-lg aspect-square bg-slate-100 rounded-[3rem] overflow-hidden flex items-center justify-center p-12">
                 <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent" />
                 <BookOpen size={200} className="text-primary/10 absolute -bottom-10 -right-10 rotate-12" />
                 <div className="relative z-10 space-y-6">
                    <div className="w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center mx-auto mb-8">
                       <div className="w-10 h-10 bg-primary rounded-lg rotate-45" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-primary">Your Academic Journey Starts Here</h2>
                    <p className="text-secondary font-medium leading-relaxed">
                      "A library is not a luxury but one of the necessities of life."
                      <br/>
                      <span className="text-sm font-bold text-accent mt-4 block">— Henry Ward Beecher</span>
                    </p>
                 </div>
              </div>

              <div className="flex gap-12">
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">12k+</p>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Members</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">45k+</p>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Digital Books</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">98%</p>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Satisfaction</p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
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
  UserPlus, 
  Mail, 
  Lock, 
  Hash, 
  User,
  ArrowRight,
  Sparkles,
  BookMarked,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import authService from '@/services/authService';
import { useApi } from '@/hooks/useApi';
import { toast } from 'sonner';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    agreed: false,
  });
  const { loading, error, request: register } = useApi(authService.register);

  const handleChange = (e, name) => {
    const value = e.target ? e.target.value : e;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(formData);
      toast.success('Registration successful! Welcome to LibrAspire.');
      router.push('/dashboard');
    } catch (err) {
      // detailed error is already handled by useApi and stored in the 'error' state
      toast.error('Registration failed. Please check your details.');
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
            
            {/* Left Column: Register Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="max-w-md mx-auto lg:mx-0">
                <div className="mb-8 text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-accent text-[10px] font-bold uppercase tracking-wider mb-4">
                    <Sparkles size={14} />
                    Join LibrAspire
                  </div>
                  <h1 className="text-4xl font-extrabold text-primary mb-3 tracking-tight">Create Account</h1>
                  <p className="text-secondary font-medium">Join 12,000+ students and access our full digital catalog.</p>
                </div>

                <form onSubmit={handleSubmit}>
                  <Card className="p-8 shadow-2xl shadow-blue-900/5 border-border/40 bg-white rounded-3xl">
                    <Card.Content className="p-0 space-y-5 flex flex-col">
                      <div className="space-y-4">
                        <Input 
                          label="Full Name" 
                          placeholder="John Doe" 
                          name="name"
                          value={formData.name}
                          onChange={(e) => handleChange(e, 'name')}
                          className="h-11"
                          required
                        />
                        <Input 
                          label="Email Address" 
                          placeholder="name@university.edu" 
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={(e) => handleChange(e, 'email')}
                          className="h-11"
                          required
                        />
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <Input 
                            label="Password" 
                            placeholder="••••••••" 
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={(e) => handleChange(e, 'password')}
                            className="h-11"
                            required
                          />
                          <Input 
                            label="Confirm" 
                            placeholder="••••••••" 
                            type="password"
                            name="password_confirmation"
                            value={formData.password_confirmation}
                            onChange={(e) => handleChange(e, 'password_confirmation')}
                            className="h-11"
                            required
                          />
                        </div>
                      </div>

                      {error && (
                        <div className="p-3 rounded-xl bg-rose-50 text-rose-600 text-xs font-bold border border-rose-100">
                          {error}
                        </div>
                      )}

                      <div className="flex items-start gap-3 py-1">
                        <label className="mt-1 flex items-center justify-center w-5 h-5 rounded border-2 border-border cursor-pointer group overflow-hidden relative">
                          <input 
                            type="checkbox" 
                            className="peer sr-only" 
                            checked={formData.agreed}
                            onChange={(e) => setFormData(prev => ({ ...prev, agreed: e.target.checked }))}
                            required 
                          />
                          <div className="w-full h-full bg-accent opacity-0 peer-checked:opacity-100 transition-opacity flex items-center justify-center">
                            <CheckCircle2 size={14} className="text-white" />
                          </div>
                        </label>
                        <p className="text-xs font-medium text-secondary leading-relaxed">
                          I agree to the <Link href="/terms" className="text-primary font-bold hover:underline">Terms of Service</Link> and <Link href="/privacy" className="text-primary font-bold hover:underline">Privacy Policy</Link>.
                        </p>
                      </div>

                      <Button 
                        type="submit"
                        variant="primary" 
                        loading={loading}
                        className="w-full h-12 rounded-xl text-sm shadow-lg shadow-primary/20 mt-2"
                      >
                        Create Member Account
                        <ArrowRight size={18} className="ml-2" />
                      </Button>

                      <div className="relative flex items-center py-2">
                        <div className="flex-grow border-t border-border/60"></div>
                        <span className="flex-shrink mx-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Register with</span>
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
                  Already have an account? <Link href="/login" className="text-primary font-bold hover:underline decoration-primary/30 underline-offset-4">Sign in here</Link>
                </p>
              </div>
            </motion.div>

            {/* Right Column: Benefits/Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:flex flex-col space-y-12"
            >
              <div className="bg-white rounded-[3rem] p-12 text-primary relative overflow-hidden shadow-2xl border border-border/40">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                 
                 <BookMarked size={48} className="text-accent mb-8" />
                 <h2 className="text-3xl font-extrabold mb-6 leading-tight">Why join the LibrAspire community?</h2>
                 
                 <div className="space-y-6">
                    {[
                      { title: "24/7 Digital Access", desc: "Borrow ebooks and papers anytime, anywhere." },
                      { title: "Instant Reservations", desc: "Reserve physical books with one click." },
                      { title: "Personalized Wishlist", desc: "Track books you want to read later." },
                      { title: "Academic Alerts", desc: "Get notified about new arrivals in your field." },
                    ].map((benefit, i) => (
                      <div key={i} className="flex gap-4">
                        <div className="mt-1 shrink-0">
                          <CheckCircle2 size={20} className="text-accent" />
                        </div>
                        <div>
                          <h4 className="font-bold text-lg text-primary">{benefit.title}</h4>
                          <p className="text-secondary text-sm font-medium">{benefit.desc}</p>
                        </div>
                      </div>
                    ))}
                 </div>

                 <div className="mt-12 pt-8 border-t border-border/50 flex items-center gap-4">
                    <div className="flex -space-x-3">
                       {[1,2,3,4].map(i => (
                         <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-secondary">
                           <User size={16} />
                         </div>
                       ))}
                    </div>
                    <p className="text-xs font-medium text-secondary">Join over <span className="text-primary font-bold">12,000+</span> active students</p>
                 </div>
              </div>

              <Card className="bg-white/50 backdrop-blur-md p-6 rounded-2xl border-border/40">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-50 text-accent rounded-xl">
                    <Hash size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-primary">Student ID Verification</p>
                    <p className="text-xs text-secondary font-medium">Use your university ID for instant membership approval.</p>
                  </div>
                </div>
              </Card>
            </motion.div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
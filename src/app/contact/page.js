'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { 
  TextField,
  Input, 
  TextArea, 
  Button, 
  Card, 
  Accordion, 
  Chip,
  Label,
  Description,
  FieldError
} from '@heroui/react';
import { 
  Send,
  MessageSquare
} from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function ContactPage() {
  const contactInfo = [
    {
      title: "Email Support",
      info: "support@libraspire.com",
      label: "@",
      color: "text-blue-500",
      bg: "bg-blue-50"
    },
    {
      title: "Phone Number",
      info: "+62 812-3456-7890",
      label: "P",
      color: "text-emerald-500",
      bg: "bg-emerald-50"
    },
    {
      title: "Library Address",
      info: "Jl. Raya ITS, Surabaya, ID",
      label: "A",
      color: "text-rose-500",
      bg: "bg-rose-50"
    },
    {
      title: "Operating Hours",
      info: "Mon–Fri, 08:00–17:00",
      label: "H",
      color: "text-amber-500",
      bg: "bg-amber-50"
    }
  ];

  const faqs = [
    {
      id: "1",
      question: "How do I borrow books?",
      answer: "You can borrow books by registering as a member, searching for your desired book in the catalog, and clicking the 'Borrow' button. Our librarians will then approve your request."
    },
    {
      id: "2",
      question: "Can I extend my loan period?",
      answer: "Yes, you can extend your loan period once for an additional 7 days, provided the book has not been reserved by another member."
    },
    {
      id: "3",
      question: "How long does approval take?",
      answer: "Standard approval usually takes 1-2 working hours during our operating hours. You will receive a notification once your request is approved."
    }
  ];

  return (
    <div className="min-h-screen bg-background selection:bg-accent/20">
      <Header />

      <main className="relative overflow-hidden">
        {/* Background Decorative Blobs */}
        <div className="absolute top-20 -left-20 w-96 h-96 bg-slate-200/40 rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="absolute top-80 -right-20 w-80 h-80 bg-blue-100/30 rounded-full blur-3xl -z-10" />

        <div className="container max-w-7xl mx-auto px-6 py-16 md:py-24">
          
          {/* 2. Hero Section */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Chip 
                variant="primary" 
                className="mb-6 font-bold uppercase tracking-wider text-[10px] px-4"
              >
                Contact Us
              </Chip>
              <h1 className="mb-6 text-4xl font-bold">We’d Love to Hear From You</h1>
              <p className="text-lg text-secondary leading-relaxed">
                Reach out for support, questions, partnerships, or library assistance. Our team is here to help you navigate your digital reading journey.
              </p>
            </motion.div>
          </div>

          {/* 3. Contact Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
            {contactInfo.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Card 
                  className="heroui-card group hover:-translate-y-2 transition-all duration-300 cursor-default shadow-sm"
                >
                  <Card.Content className="p-8 flex flex-col items-center text-center gap-4">
                    <div className={`p-4 rounded-2xl ${item.bg} ${item.color} transition-transform duration-300 group-hover:scale-110 font-bold text-xl`}>
                      {item.label}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-primary mb-1">{item.title}</h3>
                      <p className="text-sm text-secondary font-medium">{item.info}</p>
                    </div>
                  </Card.Content>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* 4. Form & Illustration Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="heroui-card p-4 sm:p-8 border-none bg-surface shadow-xl">
                <Card.Content className="gap-6 flex flex-col">
                  <div className="space-y-2 mb-2">
                    <h2 className="text-2xl font-bold">Send us a Message</h2>
                    <p className="text-sm text-secondary font-medium">Fill out the form and we'll get back to you within 24 hours.</p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <TextField name="name">
                      <Label>Full Name</Label>
                      <Input placeholder="John Doe" className="heroui-input-wrapper" />
                    </TextField>
                    <TextField name="email" type="email">
                      <Label>Email Address</Label>
                      <Input placeholder="john@example.com" className="heroui-input-wrapper" />
                    </TextField>
                  </div>
                  
                  <TextField name="subject">
                    <Label>Subject</Label>
                    <Input placeholder="How can we help?" className="heroui-input-wrapper" />
                  </TextField>
                  
                  <TextField name="message">
                    <Label>Message</Label>
                    <TextArea placeholder="Type your message here..." className="heroui-input-wrapper min-h-[100px]" />
                  </TextField>
                  
                  <Button 
                    variant="primary"
                    className="font-bold h-12 rounded-xl mt-2 shadow-lg shadow-primary/20 hover:shadow-xl transition-all"
                  >
                    Send Message
                    <Send size={18} className="ml-2" />
                  </Button>
                </Card.Content>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="hidden lg:block relative"
            >
              <div className="relative aspect-square w-full">
                <Image 
                  src="/contact_illustration.png" 
                  alt="Contact Illustration" 
                  fill
                  className="object-contain"
                />
              </div>
            </motion.div>
          </div>

          {/* 5. FAQ Section Preview */}
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 mb-4 text-accent">
                <span className="font-bold text-lg">?</span>
                <span className="font-bold text-sm">Frequently Asked Questions</span>
              </div>
              <h2 className="text-3xl font-bold">Quick Assistance</h2>
            </div>

            <Accordion className="space-y-4">
              {faqs.map((faq) => (
                <Accordion.Item key={faq.id} id={faq.id} className="heroui-card border-none bg-surface px-6 py-2 rounded-2xl shadow-sm">
                  <Accordion.Heading>
                    <Accordion.Trigger className="w-full flex items-center justify-between py-4 text-left group">
                      <span className="font-bold text-primary">{faq.question}</span>
                      <Accordion.Indicator />
                    </Accordion.Trigger>
                  </Accordion.Heading>
                  <Accordion.Panel>
                    <Accordion.Body className="text-secondary text-sm pb-4 leading-relaxed">
                      {faq.answer}
                    </Accordion.Body>
                  </Accordion.Panel>
                </Accordion.Item>
              ))}
            </Accordion>
            
            <div className="text-center mt-8">
              <Button 
                variant="ghost" 
                className="text-secondary font-bold hover:text-primary border-none"
              >
                Still have questions? Chat with our support
                <MessageSquare size={18} className="ml-2" />
              </Button>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

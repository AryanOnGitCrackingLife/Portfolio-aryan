
"use client"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, MapPin, Send, Instagram, Linkedin, Twitter } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ContactPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message Sent!",
        description: "Thanks for reaching out. I'll get back to you soon!",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
      <div className="text-center mb-20 space-y-4">
        <h1 className="text-5xl md:text-6xl font-headline">Say Hello!</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Interested in a mural, custom lettering, or just want to chat about creative collaborations? Fill out the form below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 bg-white rounded-[3rem] shadow-xl overflow-hidden border border-border/50">
        {/* Contact Info Sidebar */}
        <div className="lg:col-span-5 bg-primary p-12 lg:p-16 text-primary-foreground space-y-12">
          <div className="space-y-6">
            <h2 className="text-3xl font-headline italic">Inquiry Details</h2>
            <p className="opacity-90 leading-relaxed">
              For mural requests, please include the dimensions and location of your wall. For commercial lettering projects, please share your project timeline and budget if known.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm opacity-70 uppercase tracking-widest font-bold">Email</p>
                <p className="text-lg font-medium">hello@homsweethom.com</p>
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm opacity-70 uppercase tracking-widest font-bold">Location</p>
                <p className="text-lg font-medium">San Francisco, CA</p>
              </div>
            </div>
          </div>

          <div className="space-y-6 pt-12">
            <p className="text-sm font-bold uppercase tracking-widest">Follow the process</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-accent transition-colors"><Instagram className="w-6 h-6" /></a>
              <a href="#" className="hover:text-accent transition-colors"><Linkedin className="w-6 h-6" /></a>
              <a href="#" className="hover:text-accent transition-colors"><Twitter className="w-6 h-6" /></a>
            </div>
          </div>
        </div>

        {/* Form Area */}
        <div className="lg:col-span-7 p-12 lg:p-16">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Full Name</Label>
                <Input id="name" required placeholder="Your Name" className="border-0 border-b-2 border-border focus:border-accent rounded-none shadow-none px-0 h-12 text-lg" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Email Address</Label>
                <Input id="email" type="email" required placeholder="your@email.com" className="border-0 border-b-2 border-border focus:border-accent rounded-none shadow-none px-0 h-12 text-lg" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject" className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Subject</Label>
              <Input id="subject" required placeholder="What are we making?" className="border-0 border-b-2 border-border focus:border-accent rounded-none shadow-none px-0 h-12 text-lg" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Message</Label>
              <Textarea id="message" required placeholder="Tell me more about your project..." className="min-h-[150px] border-0 border-b-2 border-border focus:border-accent rounded-none shadow-none px-0 text-lg resize-none" />
            </div>

            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full md:w-auto px-12 py-7 rounded-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg shadow-lg shadow-accent/20 transition-all active:scale-95"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
              {!isSubmitting && <Send className="ml-2 w-5 h-5" />}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

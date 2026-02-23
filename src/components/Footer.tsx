
import Link from 'next/link';
import { Instagram, Twitter, Linkedin, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-background border-t border-border py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h3 className="font-headline text-xl font-bold mb-2">Hom Sweet Hom</h3>
            <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} All Rights Reserved.</p>
          </div>
          
          <div className="flex space-x-8">
            <Link href="#" className="text-muted-foreground hover:text-accent transition-colors">
              <Instagram className="w-5 h-5" />
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-accent transition-colors">
              <Twitter className="w-5 h-5" />
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-accent transition-colors">
              <Linkedin className="w-5 h-5" />
            </Link>
          </div>
          
          <div className="text-sm text-muted-foreground flex items-center">
            Hand-lettered with <Heart className="w-4 h-4 mx-1 text-accent fill-accent" /> from San Francisco
          </div>
        </div>
      </div>
    </footer>
  );
}

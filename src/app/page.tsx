
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const clients = [
  { name: 'Google', logo: 'GOOGLE' },
  { name: 'Target', logo: 'TARGET' },
  { name: 'Adobe', logo: 'ADOBE' },
  { name: 'Nike', logo: 'NIKE' },
  { name: 'Coca Cola', logo: 'COCA COLA' },
];

export default function Home() {
  const featuredWorks = PlaceHolderImages.filter(img => img.id.includes('work')).slice(0, 3);
  const artistPortrait = PlaceHolderImages.find(img => img.id === 'artist-portrait');

  return (
    <div className="flex flex-col gap-24">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7 space-y-8">
            <h1 className="text-5xl md:text-7xl font-headline leading-tight">
              Lettering artist, <br />
              <span className="text-accent italic font-normal">muralist</span> & food creative.
            </h1>
            <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
              Hi, I'm Lauren Hom. I'm a San Francisco-based designer and illustrator known for my playful typography and colorful large-scale work.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 rounded-full">
                <Link href="/work">View Portfolio</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-accent text-accent hover:bg-accent/10 font-semibold px-8 rounded-full">
                <Link href="/about">My Story</Link>
              </Button>
            </div>
          </div>
          <div className="md:col-span-5 relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl rotate-2 transition-transform hover:rotate-0 duration-500">
            {artistPortrait && (
              <Image
                src={artistPortrait.imageUrl}
                alt={artistPortrait.description}
                fill
                className="object-cover"
                data-ai-hint={artistPortrait.imageHint}
              />
            )}
            <div className="absolute inset-0 bg-primary/10 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Client Logos */}
      <section className="bg-secondary/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-bold tracking-widest text-muted-foreground mb-12 uppercase">Select Clients I've Worked With</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-60">
            {clients.map((client) => (
              <span key={client.name} className="font-headline text-3xl font-bold tracking-tighter text-foreground whitespace-nowrap">
                {client.logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Work Gallery Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-16">
          <div className="space-y-4">
            <h2 className="text-4xl font-headline">Latest Works</h2>
            <p className="text-muted-foreground">A mix of commercial and personal explorations.</p>
          </div>
          <Link href="/work" className="group flex items-center text-accent font-bold gap-2">
            See all projects <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredWorks.map((work, idx) => (
            <Link key={work.id} href={`/work#${work.id}`} className="group relative aspect-square overflow-hidden rounded-xl bg-muted">
              <Image
                src={work.imageUrl}
                alt={work.description}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                data-ai-hint={work.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <p className="text-white font-medium text-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {work.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-accent/10 py-24 mb-12">
        <div className="max-w-3xl mx-auto text-center px-4 space-y-8">
          <h2 className="text-4xl md:text-5xl font-headline italic">Let's create something delightful together.</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            I'm currently accepting new commercial projects and mural commissions for 2024. Whether you have a specific idea or just want to chat creative possibilities, I'd love to hear from you.
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-12 py-7 text-lg rounded-full shadow-lg shadow-accent/20">
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

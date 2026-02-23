
"use client"

import { useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

const categories = ['All', 'Lettering', 'Murals', 'Food Art'];

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  
  const works = PlaceHolderImages.filter(img => img.id.includes('work')).map(work => {
    let category = 'Lettering';
    if (work.id.includes('mural')) category = 'Murals';
    if (work.id.includes('food')) category = 'Food Art';
    return { ...work, category };
  });

  const filteredWorks = activeCategory === 'All' 
    ? works 
    : works.filter(work => work.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-20">
        <div className="space-y-4">
          <h1 className="text-5xl font-headline">Selected Work</h1>
          <p className="text-xl text-muted-foreground max-w-xl">
            A portfolio of hand-lettered illustrations, large-scale murals, and creative culinary projects.
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-bold transition-all border-2",
                activeCategory === cat 
                  ? "bg-accent border-accent text-accent-foreground shadow-md" 
                  : "bg-transparent border-border text-muted-foreground hover:border-accent/50 hover:text-accent"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredWorks.map((work) => (
          <div key={work.id} id={work.id} className="group flex flex-col gap-4">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted shadow-sm group-hover:shadow-xl transition-all duration-500">
              <Image
                src={work.imageUrl}
                alt={work.description}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                data-ai-hint={work.imageHint}
              />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-accent uppercase tracking-widest">{work.category}</p>
              <h3 className="text-lg font-headline font-bold">{work.description}</h3>
            </div>
          </div>
        ))}
      </div>
      
      {filteredWorks.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-muted-foreground italic text-lg">No projects found in this category. Check back soon!</p>
        </div>
      )}
    </div>
  );
}

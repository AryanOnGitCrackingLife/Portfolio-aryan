
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

const expertise = [
  'Hand-Lettering', 'Mural Painting', 'Creative Direction', 'Food Styling', 
  'Prop Styling', 'Typography Design', 'Brand Strategy', 'Illustration',
  'Graphic Design', 'Stop Motion', 'Set Design', 'Packaging'
];

export default function AboutPage() {
  const artistPortrait = PlaceHolderImages.find(img => img.id === 'artist-portrait');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Left Column: Content */}
        <div className="lg:col-span-7 space-y-12">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-headline leading-tight">
              Painting the world <br />
              <span className="italic text-accent">one word</span> at a time.
            </h1>
            <div className="h-1 w-24 bg-accent rounded-full" />
          </div>

          <div className="prose prose-lg text-muted-foreground leading-relaxed space-y-6">
            <p>
              Hom Sweet Hom is the studio of Lauren Hom, a San Francisco-based designer and illustrator who specializes in quirky hand-lettering, colorful murals, and creative food art.
            </p>
            <p>
              Originally from Los Angeles, Lauren studied advertising at the School of Visual Arts in New York and worked at top agencies before making the leap into the world of freelance art. Since then, she has built a career around her motto: "Work hard, be nice to people, and if you can't find the work you want, create it yourself."
            </p>
            <p>
              Her work has been recognized by Communication Arts, the Type Directors Club, and the ADC Young Guns. She is also a public speaker and an educator, sharing her business insights and creative processes through workshops and online courses.
            </p>
          </div>

          <div className="space-y-8 bg-secondary/30 p-10 rounded-3xl border border-primary/20">
            <h2 className="text-3xl font-headline italic">Areas of Expertise</h2>
            <div className="flex flex-wrap gap-3">
              {expertise.map((skill) => (
                <Badge key={skill} variant="secondary" className="px-4 py-1.5 text-sm font-semibold rounded-full border-primary/20 bg-background hover:bg-accent hover:text-accent-foreground transition-colors cursor-default">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Image & Details */}
        <div className="lg:col-span-5 space-y-12">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
            {artistPortrait && (
              <Image
                src={artistPortrait.imageUrl}
                alt={artistPortrait.description}
                fill
                className="object-cover"
                data-ai-hint={artistPortrait.imageHint}
              />
            )}
          </div>

          <div className="space-y-8">
            <div className="p-8 border-2 border-dashed border-accent/40 rounded-3xl space-y-4">
              <h3 className="font-headline text-2xl font-bold">The Mission</h3>
              <p className="text-muted-foreground italic leading-relaxed">
                "My mission is to inspire people to find joy in their creative journeys through bold color, playful typography, and a healthy dose of humor. I believe that art should be accessible and that every blank wall is an opportunity for a story."
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-headline text-2xl font-bold">Education & Awards</h3>
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex gap-4 items-start">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
                  <div>
                    <span className="font-bold text-foreground">ADC Young Guns 14</span>
                    <p className="text-sm">Class of 2016 Winner</p>
                  </div>
                </li>
                <li className="flex gap-4 items-start">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
                  <div>
                    <span className="font-bold text-foreground">School of Visual Arts</span>
                    <p className="text-sm">BFA in Advertising & Design</p>
                  </div>
                </li>
                <li className="flex gap-4 items-start">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
                  <div>
                    <span className="font-bold text-foreground">Type Directors Club</span>
                    <p className="text-sm">Excellence in Typography Award</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

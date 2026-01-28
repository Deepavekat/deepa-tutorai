import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, ChevronRight, Bot } from 'lucide-react';
import { TutorCard } from '@/components/TutorCard';
import { tutors, subjects } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <div className="space-y-12 md:space-y-20">
      {/* Hero Section */}
      <section className="relative bg-secondary/70">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 items-center gap-12 min-h-[500px] py-16 lg:py-0">
            <div className="space-y-6 text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-foreground">
                Unlock Your Potential with the Perfect Tutor
              </h1>
              <p className="text-lg text-muted-foreground">
                Discover expert tutors in any subject. Personalized learning to help you achieve your academic goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" asChild>
                  <Link href="#tutors">
                    Find Your Tutor <ChevronRight className="ml-2" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/chatbot">
                    Chat with AI Tutor <Bot className="ml-2" />
                    </Link>
                </Button>
              </div>
            </div>
            {heroImage && (
              <div className="relative h-64 lg:h-[400px] rounded-lg overflow-hidden shadow-xl">
                 <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  style={{ objectFit: 'cover' }}
                  data-ai-hint={heroImage.imageHint}
                  priority
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Tutors Section */}
      <section id="tutors" className="container mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="space-y-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Find Your Expert</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Search our network of highly qualified tutors to find the perfect match for your needs.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="my-8 p-4 bg-card rounded-lg shadow-md flex flex-col md:flex-row items-center gap-4">
          <div className="relative w-full md:flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search by name or keyword..." className="pl-10" />
          </div>
          <Select>
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Filter by subject" />
            </SelectTrigger>
            <SelectContent>
              {subjects.map(subject => (
                <SelectItem key={subject} value={subject.toLowerCase()}>{subject}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Filter by price" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="under-50">Under $50/hr</SelectItem>
              <SelectItem value="50-75">$50 - $75/hr</SelectItem>
              <SelectItem value="over-75">Over $75/hr</SelectItem>
            </SelectContent>
          </Select>
          <Button className="w-full md:w-auto">Search</Button>
        </div>

        {/* Tutor List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tutors.map(tutor => (
            <TutorCard key={tutor.id} tutor={tutor} />
          ))}
        </div>
      </section>
    </div>
  );
}

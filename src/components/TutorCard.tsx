import Image from 'next/image';
import Link from 'next/link';
import { Star, DollarSign } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Tutor } from '@/lib/data';

function Rating({ rating, reviewCount }: { rating: number, reviewCount: number }) {
  return (
    <div className="flex items-center gap-1">
      <Star className="w-4 h-4 text-accent fill-accent" />
      <span className="font-semibold">{rating.toFixed(1)}</span>
      <span className="text-sm text-muted-foreground">({reviewCount} reviews)</span>
    </div>
  );
}

export function TutorCard({ tutor }: { tutor: Tutor }) {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-shadow duration-300 hover:shadow-xl">
      <CardHeader className="flex-row gap-4 items-start">
        <Image
          src={tutor.image.imageUrl}
          alt={`Profile of ${tutor.name}`}
          width={80}
          height={80}
          className="rounded-full border-2 border-primary/20"
          data-ai-hint={tutor.image.imageHint}
        />
        <div className="flex-1">
          <CardTitle className="text-xl mb-1">{tutor.name}</CardTitle>
          <Rating rating={tutor.rating} reviewCount={tutor.reviews.length} />
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <div className="flex flex-wrap gap-2">
          {tutor.subjects.slice(0, 3).map(subject => (
            <Badge key={subject} variant="secondary">{subject}</Badge>
          ))}
          {tutor.subjects.length > 3 && <Badge variant="secondary">+{tutor.subjects.length - 3} more</Badge>}
        </div>
        <p className="text-muted-foreground text-sm line-clamp-3">
          {tutor.bio}
        </p>
      </CardContent>
      <CardFooter className="flex justify-between items-center border-t pt-4">
        <div className="flex items-center font-semibold text-lg">
          <DollarSign className="w-5 h-5 mr-1" />
          {tutor.price}
          <span className="text-sm font-normal text-muted-foreground ml-1">/hr</span>
        </div>
        <Button asChild>
          <Link href={`/tutors/${tutor.id}`}>View Profile</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

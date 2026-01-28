'use client';

import * as React from "react";
import Image from 'next/image';
import { Star, CheckCircle2, BookOpen, Clock } from 'lucide-react';
import { tutors } from '@/lib/data';
import type { Tutor, Review } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';


function Rating({ rating, big = false }: { rating: number, big?: boolean }) {
  const stars = Array.from({ length: 5 }, (_, i) => i < Math.round(rating));
  return (
    <div className="flex items-center gap-1">
      {stars.map((isFilled, i) => (
        <Star key={i} className={`text-accent ${isFilled ? 'fill-accent' : ''} ${big ? 'w-5 h-5' : 'w-4 h-4'}`} />
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
    const fallback = review.name.substring(0, 2).toUpperCase();
    return (
        <div className="p-6 border-b last:border-b-0">
            <div className="flex items-start gap-4">
                <Avatar>
                    <AvatarFallback>{fallback}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                    <div className="flex items-center justify-between">
                        <p className="font-semibold">{review.name}</p>
                        <Rating rating={review.rating} />
                    </div>
                    <p className="text-muted-foreground mt-2 text-sm">{review.comment}</p>
                </div>
            </div>
        </div>
    )
}

function BookingSystem({ tutor }: { tutor: Tutor }) {
    const [date, setDate] = React.useState<Date | undefined>(new Date());

    return (
        <Card className="sticky top-24">
            <CardHeader>
                <CardTitle className="text-2xl">Book a Session</CardTitle>
                <p className="text-xl font-semibold text-primary">${tutor.price} <span className="text-sm font-normal text-muted-foreground">/hr</span></p>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="font-semibold">Select a Date</p>
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-md border"
                    />
                <p className="font-semibold">Available Times</p>
                <div className="grid grid-cols-2 gap-2">
                    {tutor.availability.map((slot, index) => (
                        <Button key={index} variant="outline" className="flex items-center justify-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>{slot}</span>
                        </Button>
                    )).slice(0, 4)}
                </div>
                <Button className="w-full" size="lg">Request to Book</Button>
            </CardContent>
        </Card>
    )
}


export default function TutorProfilePage({ params }: { params: { id: string } }) {
  const tutor = tutors.find(t => t.id === params.id);

  if (!tutor) {
    notFound();
  }

  return (
    <div className="bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
                {/* Left/Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Header */}
                    <Card>
                        <CardContent className="p-6 flex flex-col sm:flex-row items-center gap-6">
                            <Image
                                src={tutor.image.imageUrl}
                                alt={`Profile of ${tutor.name}`}
                                width={150}
                                height={150}
                                className="rounded-full border-4 border-primary/30"
                                data-ai-hint={tutor.image.imageHint}
                            />
                            <div className="space-y-2 text-center sm:text-left">
                                <h1 className="text-3xl font-bold font-headline">{tutor.name}</h1>
                                <div className="flex items-center gap-2 justify-center sm:justify-start">
                                    <Rating rating={tutor.rating} big />
                                    <span className="font-bold text-lg">{tutor.rating.toFixed(1)}</span>
                                    <span className="text-muted-foreground">({tutor.reviews.length} reviews)</span>
                                </div>
                                <div className="flex flex-wrap gap-2 pt-2 justify-center sm:justify-start">
                                    {tutor.subjects.map(subject => (
                                        <Badge key={subject} variant="default">{subject}</Badge>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* About Section */}
                    <Card>
                        <CardHeader><CardTitle>About {tutor.name.split(' ')[0]}</CardTitle></CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground whitespace-pre-wrap">{tutor.bio}</p>
                        </CardContent>
                    </Card>

                    {/* Details Section */}
                    <div className="grid md:grid-cols-2 gap-8">
                        <Card>
                            <CardHeader><CardTitle className="flex items-center gap-2"><BookOpen className="text-primary"/> Experience</CardTitle></CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{tutor.experience}</p>
                            </CardContent>
                        </Card>
                         <Card>
                            <CardHeader><CardTitle className="flex items-center gap-2"><CheckCircle2 className="text-primary"/> Qualifications</CardTitle></CardHeader>
                            <CardContent>
                                <ul className="space-y-2 text-muted-foreground list-disc list-inside">
                                    {tutor.qualifications.map((q, i) => <li key={i}>{q}</li>)}
                                </ul>
                            </CardContent>
                        </Card>
                    </div>

                     {/* Reviews Section */}
                    <Card>
                        <CardHeader><CardTitle>Student Reviews</CardTitle></CardHeader>
                        <CardContent className="p-0">
                           {tutor.reviews.map(review => (
                               <ReviewCard key={review.id} review={review} />
                           ))}
                           {tutor.reviews.length === 0 && <p className="p-6 text-muted-foreground">No reviews yet.</p>}
                        </CardContent>
                    </Card>

                </div>

                {/* Right/Sidebar Content */}
                <div className="lg:col-span-1">
                    <BookingSystem tutor={tutor} />
                </div>
            </div>
        </div>
    </div>
  );
}

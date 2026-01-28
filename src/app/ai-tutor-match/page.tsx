'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles } from 'lucide-react';
import { aiTutorMatch, AITutorMatchInput } from '@/ai/flows/ai-tutor-match';

const formSchema = z.object({
  learningStyle: z.string().min(1, 'Please select a learning style.'),
  subjectRequirements: z.string().min(3, 'Please describe the subjects you need help with.'),
  availability: z.string().min(3, 'Please tell us your availability.'),
});

export default function AITutorMatchPage() {
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<AITutorMatchInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      learningStyle: '',
      subjectRequirements: '',
      availability: '',
    },
  });

  async function onSubmit(values: AITutorMatchInput) {
    setLoading(true);
    setError(null);
    setRecommendations([]);
    try {
      const result = await aiTutorMatch(values);
      if (result.tutorRecommendations) {
        setRecommendations(result.tutorRecommendations);
      }
    } catch (e) {
      setError('An error occurred while finding your match. Please try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader className="text-center">
            <Sparkles className="mx-auto h-12 w-12 text-accent" />
            <CardTitle className="text-3xl font-headline mt-4">AI Tutor Match</CardTitle>
            <CardDescription>
              Let our AI find the perfect tutor for you based on your unique needs.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="learningStyle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Preferred Learning Style</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your learning style" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="visual">Visual (diagrams, charts)</SelectItem>
                          <SelectItem value="auditory">Auditory (discussions, lectures)</SelectItem>
                          <SelectItem value="kinesthetic">Kinesthetic (hands-on activities)</SelectItem>
                          <SelectItem value="reading-writing">Reading/Writing (notes, texts)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="subjectRequirements"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subject Requirements</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., AP Calculus BC, High School Chemistry" {...field} />
                      </FormControl>
                      <FormDescription>
                        What subjects do you need help with?
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="availability"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Availability</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Weekday evenings after 6 PM EST, weekends flexible" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <Button type="submit" disabled={loading} className="w-full">
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Finding Your Match...
                    </>
                  ) : (
                    'Find My Perfect Tutor'
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {error && <p className="text-destructive mt-4 text-center">{error}</p>}

        {recommendations.length > 0 && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Your Recommended Tutors</CardTitle>
              <CardDescription>Based on your input, we think these tutors would be a great fit!</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-5 space-y-2">
                {recommendations.map((rec, index) => (
                  <li key={index}>{rec}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

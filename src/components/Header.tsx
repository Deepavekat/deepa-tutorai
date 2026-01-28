import Link from 'next/link';
import { BookOpenCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="bg-card shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
            <BookOpenCheck className="h-6 w-6" />
            <span className="font-headline">TutorConnect</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-2">
            <Button variant="ghost" asChild>
              <Link href="/">Find a Tutor</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/ai-tutor-match">AI Match</Link>
            </Button>
            <Button variant="ghost">Log In</Button>
            <Button>Sign Up</Button>
          </nav>
          <div className="md:hidden">
            {/* Mobile menu button could go here */}
          </div>
        </div>
      </div>
    </header>
  );
}

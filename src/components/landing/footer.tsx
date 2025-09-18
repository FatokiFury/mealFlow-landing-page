import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Github, Mail, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-card">
      <div className="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between lg:px-8">
        <div className="flex justify-center space-x-6 md:order-2">
          {/* REPLACE # with your Twitter/X link */}
          <Link href="#" passHref>
            <Button variant="ghost" size="icon" aria-label="Twitter">
              <Twitter className="h-6 w-6" />
            </Button>
          </Link>
          {/* REPLACE # with your GitHub link */}
          <Link href="#" passHref>
            <Button variant="ghost" size="icon" aria-label="GitHub">
              <Github className="h-6 w-6" />
            </Button>
          </Link>
          {/* REPLACE # with your email link, e.g., "mailto:hello@example.com" */}
          <Link href="#" passHref>
            <Button variant="ghost" size="icon" aria-label="Email">
              <Mail className="h-6 w-6" />
            </Button>
          </Link>
        </div>
        <div className="mt-8 md:order-1 md:mt-0">
          <p className="text-center text-xs leading-5 text-muted-foreground">
            &copy; {new Date().getFullYear()} MealFlow. All rights reserved. |{' '}
            {/* REPLACE # with your privacy policy link */}
            <Link href="#" className="hover:underline">
              Privacy
            </Link>{' '}
            |{' '}
            {/* REPLACE # with your terms of service link */}
            <Link href="#" className="hover:underline">
              Terms
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

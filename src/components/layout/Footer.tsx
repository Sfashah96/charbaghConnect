import Link from 'next/link';
import { Mountain } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Link href="/" className="flex items-center gap-2">
            <Mountain className="h-6 w-6 text-primary" />
            <span className="font-bold">CharbaghConnect</span>
          </Link>
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built for the community of Charbagh Swat.
          </p>
        </div>
        <p className="text-center text-sm text-muted-foreground md:text-right">
          © {new Date().getFullYear()} CharbaghConnect. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { Building2, Twitter, Instagram, Facebook } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-secondary">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-12 md:grid-cols-3">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Building2 className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-headline">
                Naija Property Hub
              </span>
            </Link>
            <p className="text-muted-foreground">
              Your trusted partner for real estate in Nigeria.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-lg font-headline">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/properties" className="text-muted-foreground hover:text-primary transition-colors">Properties</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-lg font-headline">Connect With Us</h4>
            <div className="flex space-x-4">
              <Link href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <Twitter className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
              <Link href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
              <Link href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Facebook className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
            </div>
            <p className="text-muted-foreground">chinedu.okoro@naijapropertyhub.com</p>
            <p className="text-muted-foreground">+234 801 234 5678</p>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-muted-foreground">
          <p>&copy; {year} Naija Property Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

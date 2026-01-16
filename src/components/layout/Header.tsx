"use client";

import Link from "next/link";
import { Menu, Building2, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useState } from "react";
import { useAuth, useUser } from "@/firebase";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";

const navLinks = [
  { href: "/properties", label: "Properties" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      if(auth) {
        await signOut(auth);
      }
      router.push('/');
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Building2 className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-lg sm:inline-block">
            Naija Property Hub
          </span>
        </Link>
        <nav className="hidden flex-1 gap-6 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-foreground/60 transition-colors hover:text-foreground/80"
            >
              {link.label}
            </Link>
          ))}
           {user && (
            <Link href="/dashboard" className="text-foreground/60 transition-colors hover:text-foreground/80">
              Dashboard
            </Link>
          )}
        </nav>
        <div className="flex flex-1 items-center justify-end gap-4">
          {!isUserLoading && (
            <>
              {user ? (
                <>
                  <Button variant="ghost" onClick={handleSignOut} className="hidden sm:inline-flex">
                    <LogOut className="mr-2 h-4 w-4" /> Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <Button className="hidden sm:inline-flex" asChild>
                    <Link href="/login">Agent Login</Link>
                  </Button>
                </>
              )}
            </>
          )}
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="flex flex-col gap-6 pt-6">
                <Link
                  href="/"
                  className="mr-6 flex items-center space-x-2"
                  onClick={() => setIsSheetOpen(false)}
                >
                  <Building2 className="h-6 w-6 text-primary" />
                  <span className="font-bold">Naija Property Hub</span>
                </Link>
                <div className="flex flex-col gap-4">
                  {[...navLinks, ...(user ? [{ href: "/dashboard", label: "Dashboard" }] : [])].map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="text-foreground/80 transition-colors hover:text-foreground"
                      onClick={() => setIsSheetOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
                 {!isUserLoading && (
                    <>
                      {user ? (
                        <Button variant="ghost" onClick={() => { handleSignOut(); setIsSheetOpen(false); }}>
                          <LogOut className="mr-2 h-4 w-4" /> Sign Out
                        </Button>
                      ) : (
                        <Button asChild>
                          <Link href="/login" onClick={() => setIsSheetOpen(false)}>Agent Login</Link>
                        </Button>
                      )}
                    </>
                  )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

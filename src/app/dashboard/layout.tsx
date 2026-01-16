"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { PlusSquare, LayoutDashboard, Edit } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useUser } from "@/firebase";
import { useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";

const dashboardNavLinks = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/add-property", label: "Add Property", icon: PlusSquare },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid md:grid-cols-[240px_1fr] gap-8">
                <aside>
                    <div className="flex flex-col gap-2">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                </aside>
                <main className="bg-secondary/50 rounded-lg p-8 min-h-[60vh]">
                    <Skeleton className="h-8 w-1/4 mb-4" />
                    <Skeleton className="h-6 w-1/2" />
                </main>
            </div>
        </div>
    );
  }
  
  const getNavLinks = () => {
    const links = [...dashboardNavLinks];
    const editRegex = /^\/dashboard\/edit-property\/[^/]+$/;
    if (editRegex.test(pathname) && !links.some(link => editRegex.test(link.href))) {
      links.push({ href: pathname, label: "Edit Property", icon: Edit });
    }
    return links;
  }

  const navLinks = getNavLinks();


  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-[240px_1fr] gap-8">
        <aside>
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Button
                key={link.href}
                asChild
                variant={pathname === link.href ? "default" : "ghost"}
                className="justify-start"
              >
                <Link href={link.href}>
                  <link.icon className="mr-2 h-4 w-4" />
                  {link.label}
                </Link>
              </Button>
            ))}
          </nav>
        </aside>
        <main className="bg-secondary/50 rounded-lg p-8 min-h-[60vh]">
            {children}
        </main>
      </div>
    </div>
  );
}

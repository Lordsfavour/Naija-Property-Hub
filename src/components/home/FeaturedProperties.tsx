'use client';

import { PropertyCard } from "@/components/shared/PropertyCard";
import { Button } from "../ui/button";
import Link from "next/link";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, where, limit } from "firebase/firestore";
import type { Property } from "@/lib/types";
import { Skeleton } from "../ui/skeleton";

export function FeaturedProperties() {
  const firestore = useFirestore();
  
  const featuredQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(
      collection(firestore, "properties"), 
      where("isFeatured", "==", true), 
      limit(3)
    );
  }, [firestore]);

  const { data: featuredProperties, isLoading } = useCollection<Property>(featuredQuery);

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">
            Featured Properties
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground text-lg">
            Handpicked listings of the finest properties available right now.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex flex-col space-y-3">
                <Skeleton className="h-[200px] w-full rounded-xl" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-4/5" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-8 w-1/3 mt-2" />
                </div>
              </div>
            ))
          ) : (
            featuredProperties?.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))
          )}
        </div>
        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="/properties">View All Properties</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

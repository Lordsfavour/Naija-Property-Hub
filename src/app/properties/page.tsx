'use client';

import { useState, useMemo } from 'react';
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import type { Property } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { FilterControls, type Filters } from '@/components/properties/FilterControls';
import { PropertyListingItem } from '@/components/properties/PropertyListingItem';

export default function PropertiesPage() {
  const firestore = useFirestore();
  const [filters, setFilters] = useState<Filters>({
    searchTerm: '',
    propertyType: 'All',
    priceRange: [0, 2000000000],
  });

  const propertiesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'properties'), orderBy('createdAt', 'desc'));
  }, [firestore]);
  
  const { data: properties, isLoading } = useCollection<Property>(propertiesQuery);

  const filteredProperties = useMemo(() => {
    if (!properties) return [];
    return properties.filter(p => {
      const { searchTerm, propertyType, priceRange } = filters;
      const [minPrice, maxPrice] = priceRange;

      const matchesSearch = searchTerm 
        ? p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
          p.location.toLowerCase().includes(searchTerm.toLowerCase())
        : true;
      
      const matchesType = propertyType !== 'All' ? p.type === propertyType : true;
      
      const matchesPrice = p.price >= minPrice && p.price <= maxPrice;

      return matchesSearch && matchesType && matchesPrice;
    });
  }, [properties, filters]);

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 sm:py-24">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">
            All Properties
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground text-lg">
            Browse our full collection of available properties. Use the filters to find exactly what you're looking for.
          </p>
        </div>
        
        <FilterControls filters={filters} onFilterChange={setFilters} />

        <div className="mt-12 space-y-8">
          {isLoading ? (
             Array.from({ length: 3 }).map((_, i) => (
              <CardSkeleton key={i} />
             ))
          ) : filteredProperties.length > 0 ? (
            filteredProperties.map((property) => (
              <PropertyListingItem key={property.id} property={property} />
            ))
          ) : (
            <div className="text-center py-16 bg-secondary rounded-lg">
              <h2 className="text-2xl font-semibold font-headline">No Properties Found</h2>
              <p className="text-muted-foreground mt-2">Try adjusting your filters or check back later.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CardSkeleton() {
  return (
    <div className="p-4 rounded-lg border bg-card">
      <div className="flex flex-col md:flex-row gap-6">
        <Skeleton className="md:w-1/3 h-60 rounded-lg" />
        <div className="flex-1 space-y-4">
          <Skeleton className="h-6 w-1/4" />
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-5 w-1/2" />
          <div className="flex justify-between pt-4">
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-6 w-20" />
          </div>
        </div>
      </div>
    </div>
  )
}

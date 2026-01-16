import Image from "next/image";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BedDouble, Bath, LandPlot, MapPin } from "lucide-react";
import type { Property } from "@/lib/types";
import { Skeleton } from "../ui/skeleton";

interface PropertyCardProps {
  property: Property;
  className?: string;
}

export function PropertyCard({ property, className }: PropertyCardProps) {
  const image = (property.images && property.images[0]) || "https://placehold.co/600x400?text=No+Image";

  return (
      <Card className={`flex flex-col h-full overflow-hidden transition-all duration-300 w-full ${className}`}>
        <div className="relative overflow-hidden aspect-[4/3]">
          <Image
            src={image}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <Badge className="absolute top-3 right-3">{property.type}</Badge>
          {property.isSold && <Badge variant="destructive" className="absolute top-3 left-3">Sold</Badge>}
        </div>
        <CardContent className="pt-6 flex flex-col flex-grow">
          <p className="text-xl font-bold text-primary mb-2 font-headline">
            ₦{property.price.toLocaleString()}
          </p>
          <h3 className="font-bold text-2xl mb-2 line-clamp-2 leading-tight group-hover:text-primary transition-colors font-headline">
              {property.title}
          </h3>
          <p className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
            <MapPin className="w-4 h-4" />
            <span>{property.location}</span>
          </p>
          
          <div className="flex-grow" />

          <div className="flex space-x-6 text-muted-foreground mt-4 pt-4 border-t">
            {property.type !== 'Land' ? (
              <>
                <div className="flex items-center gap-2 text-sm">
                  <BedDouble className="w-5 h-5" />
                  <span className="font-medium">{property.bedrooms}</span>
                  <span className="hidden sm:inline">Beds</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Bath className="w-5 h-5" />
                  <span className="font-medium">{property.bathrooms}</span>
                  <span className="hidden sm:inline">Baths</span>
                </div>
              </>
            ) : null}
            <div className="flex items-center gap-2 text-sm">
              <LandPlot className="w-5 h-5" />
              <span className="font-medium">{property.area}</span>
              <span>sqm</span>
            </div>
          </div>
        </CardContent>
      </Card>
  );
}

PropertyCard.Skeleton = function PropertyCardSkeleton() {
  return (
    <div className="flex flex-col space-y-3">
      <Skeleton className="h-52 w-full rounded-xl" />
      <div className="space-y-2 p-2">
        <Skeleton className="h-6 w-1/3" />
        <Skeleton className="h-5 w-4/5" />
        <Skeleton className="h-4 w-1/2" />
        <div className="flex justify-between pt-4">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-16" />
        </div>
      </div>
    </div>
  )
}

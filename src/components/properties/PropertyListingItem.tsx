'use client';

import Image from "next/image";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { BedDouble, Bath, MapPin, LandPlot, CheckCircle, ChevronDown, ChevronUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PropertyCard } from "@/components/shared/PropertyCard";
import { Separator } from "@/components/ui/separator";
import type { Property } from "@/lib/types";
import { useState } from "react";

// Helper to convert YouTube/Vimeo URLs to embeddable URLs
const getEmbedUrl = (url: string) => {
  let videoId;
  if (url.includes("youtube.com/watch?v=")) {
      videoId = url.split("v=")[1].split("&")[0];
      return `https://www.youtube.com/embed/${videoId}`;
  }
  if (url.includes("youtu.be/")) {
      videoId = url.split("youtu.be/")[1].split("?")[0];
      return `https://www.youtube.com/embed/${videoId}`;
  }
  if (url.includes("vimeo.com/")) {
      videoId = url.split("vimeo.com/")[1].split("?")[0];
      return `https://player.vimeo.com/video/${videoId}`;
  }
  return null; // Not a supported video URL
};

export function PropertyListingItem({ property }: { property: Property }) {
  const [isOpen, setIsOpen] = useState(false);

  const propertyImages = (property.images && property.images.length > 0) 
    ? property.images
    : ["https://placehold.co/800x600?text=No+Image"];
  
  const embeddableVideos = property.videos?.map(getEmbedUrl).filter(Boolean) ?? [];

  return (
    <Collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className="w-full rounded-lg border bg-card text-card-foreground shadow-sm transition-all hover:shadow-lg"
    >
      <div className="p-4 group">
        <CollapsibleTrigger asChild>
          <div className="flex flex-col md:flex-row gap-6 cursor-pointer">
            <div className="md:w-1/3 relative overflow-hidden rounded-lg aspect-video md:aspect-[4/3]">
              <Image 
                src={propertyImages[0]}
                alt={property.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <Badge className="absolute top-3 right-3">{property.type}</Badge>
              {property.isSold && <Badge variant="destructive" className="absolute top-3 left-3">Sold</Badge>}
            </div>
            <div className="flex-1">
              <p className="text-2xl font-bold text-primary mb-2 font-headline">
                ₦{property.price.toLocaleString()}
              </p>
              <h3 className="font-bold text-3xl mb-2 line-clamp-2 leading-tight group-hover:text-primary transition-colors font-headline">
                  {property.title}
              </h3>
              <p className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                <MapPin className="w-4 h-4" />
                <span>{property.location}</span>
              </p>
              <div className="flex items-center gap-6 text-muted-foreground mt-4 pt-4 border-t">
                {property.type !== 'Land' && (
                  <>
                    <div className="flex items-center gap-2">
                      <BedDouble className="w-5 h-5 text-primary" />
                      <span className="font-bold">{property.bedrooms}</span>
                      <span className="hidden sm:inline">Beds</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bath className="w-5 h-5 text-primary" />
                      <span className="font-bold">{property.bathrooms}</span>
                      <span className="hidden sm:inline">Baths</span>
                    </div>
                  </>
                )}
                <div className="flex items-center gap-2">
                  <LandPlot className="w-5 h-5 text-primary" />
                  <span className="font-bold">{property.area}</span>
                  <span>sqm</span>
                </div>
              </div>
              <Button variant="link" className="mt-4 px-0">
                {isOpen ? 'Hide Details' : 'View Details'}
                {isOpen ? <ChevronUp className="ml-2 h-4 w-4" /> : <ChevronDown className="ml-2 h-4 w-4" />}
              </Button>
            </div>
          </div>
        </CollapsibleTrigger>
      </div>

      <CollapsibleContent className="px-4 pb-6 space-y-8 animate-accordion-down">
        <Separator />

        <div className="grid md:grid-cols-2 gap-8 items-start">
            <div>
                 <h2 className="text-2xl font-bold font-headline mb-4">Photo Gallery</h2>
                <Carousel className="w-full">
                    <CarouselContent>
                    {propertyImages.map((imageUrl: string, index: number) => (
                        <CarouselItem key={index}>
                            <div className="w-full h-[250px] md:h-[400px] relative rounded-lg overflow-hidden shadow-md">
                            <Image
                                src={imageUrl}
                                alt={`${property.title} image ${index + 1}`}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                            </div>
                        </CarouselItem>
                    ))}
                    </CarouselContent>
                    {propertyImages.length > 1 && (
                    <>
                        <CarouselPrevious className="left-4" />
                        <CarouselNext className="right-4" />
                    </>
                    )}
                </Carousel>
            </div>
            <div className="space-y-6">
                <div>
                    <h2 className="text-2xl font-bold font-headline mb-4">Description</h2>
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{property.description}</p>
                </div>
                {property.amenities && property.amenities.length > 0 && (
                    <div>
                        <h2 className="text-2xl font-bold font-headline mb-4">Amenities</h2>
                        <div className="grid grid-cols-2 gap-4">
                            {property.amenities.map(amenity => (
                                <div key={amenity} className="flex items-center gap-3">
                                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0"/>
                                    <span>{amenity}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>

        {embeddableVideos.length > 0 && (
            <div>
                <h2 className="text-2xl font-bold font-headline mb-4">Videos</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {embeddableVideos.map((videoUrl, index) => (
                        <div key={index} className="aspect-video">
                            <iframe
                                src={videoUrl!}
                                title={`Property Video ${index + 1}`}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="w-full h-full rounded-lg shadow-md"
                            ></iframe>
                        </div>
                    ))}
                </div>
            </div>
        )}
      </CollapsibleContent>
    </Collapsible>
  );
}

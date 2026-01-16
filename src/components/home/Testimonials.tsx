'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import type { Testimonial } from "@/lib/types";

export function Testimonials() {
  const firestore = useFirestore();
  const testimonialsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'testimonials') : null, [firestore]);
  const { data: testimonials } = useCollection<Testimonial>(testimonialsCollection);

  if (!testimonials || testimonials.length === 0) {
    return null; // or a loading skeleton
  }

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">
            What Our Clients Say
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground text-lg">
            Real stories from satisfied homeowners and investors.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => {
              const image = PlaceHolderImages.find(
                (img) => img.id === testimonial.imageId
              );
              return (
                <CarouselItem
                  key={testimonial.id}
                  className="md:basis-1/2 lg:basis-1/3"
                >
                  <div className="p-1">
                    <Card className="h-full">
                      <CardContent className="flex flex-col items-center justify-center text-center p-6 gap-6">
                        <div className="flex">
                            {[...Array(testimonial.rating || 5)].map((_, i) => (
                                <Star key={i} className="w-5 h-5 text-primary fill-primary" />
                            ))}
                        </div>
                        <p className="text-muted-foreground italic">
                          "{testimonial.content}"
                        </p>
                        <div className="flex items-center gap-4">
                          <Avatar>
                            {image && (
                              <AvatarImage
                                src={image.imageUrl}
                                alt={testimonial.author}
                                data-ai-hint={image.imageHint}
                              />
                            )}
                            <AvatarFallback>
                              {testimonial.author.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold">{testimonial.author}</p>
                            <p className="text-sm text-muted-foreground">
                              {testimonial.location}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}

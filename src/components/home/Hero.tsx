import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  // Find the single hero image to display
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero");

  if (!heroImage) {
    // Fallback in case the image isn't found, though it should be.
    return (
        <section className="relative h-[75vh] min-h-[500px] w-full bg-secondary" />
    );
  }

  return (
    <section className="relative h-[75vh] min-h-[500px] w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src={heroImage.imageUrl}
        alt={heroImage.description}
        fill
        className="object-cover"
        priority // Prioritize loading the hero image
        data-ai-hint={heroImage.imageHint}
        sizes="100vw"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-transparent z-5" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white p-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold font-headline !leading-tight tracking-tighter drop-shadow-2xl">
          Find Your Perfect Property in Nigeria
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-neutral-200 drop-shadow-lg">
          Discover exclusive listings and get expert guidance from the most trusted name in Nigerian real estate.
        </p>
        <div className="mt-10">
          <Button size="lg" asChild className="text-lg h-14 px-10">
            <Link href="/properties">
              Explore Properties
              <ArrowRight className="ml-2 h-5 w-5"/>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

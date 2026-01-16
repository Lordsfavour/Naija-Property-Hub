import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AboutSection() {
  const agentImage = PlaceHolderImages.find((img) => img.id === "testimonial3");

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            {agentImage && (
              <div className="rounded-lg overflow-hidden shadow-2xl aspect-[4/5]">
                 <Image
                  src={agentImage.imageUrl}
                  alt="Chinedu Okoro, Lead Consultant"
                  width={500}
                  height={600}
                  className="object-cover w-full h-full"
                  data-ai-hint={agentImage.imageHint}
                />
              </div>
            )}
          </div>
           <div className="md:pl-8">
            <h2 className="text-3xl md:text-4xl font-bold">
              Your Trusted Real Estate Partner
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              With over 15 years of experience, our lead consultant, Chinedu Okoro, provides unparalleled market insight and dedication to finding your perfect property.
            </p>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              At Realty Hub, we believe that finding a home is more than just a transaction; it's a life-changing experience. That's why our team of seasoned professionals is dedicated to providing exceptional, personalized service for all of our clients.
            </p>
            <Button asChild size="lg" className="mt-8">
              <Link href="/about">
                Learn More About Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

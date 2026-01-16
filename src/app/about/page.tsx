import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about the mission and team behind Realty Hub, your trusted partner in Nigerian real estate.",
};

export default function AboutPage() {
  const agentImage = PlaceHolderImages.find((img) => img.id === "testimonial3");
  
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 sm:py-24">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold">
            About Realty Hub
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground text-lg">
            We are a team of dedicated professionals committed to helping you find your perfect property in Nigeria. Our expertise and passion for real estate drive us to provide the best service possible.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center bg-secondary p-8 rounded-lg">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl md:text-4xl font-bold">
                Meet Our Lead Consultant
              </h2>
              <p className="mt-2 text-primary text-xl font-semibold">
                Chinedu Okoro
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                With over 15 years of experience in the Lagos and Abuja real estate markets, Chinedu has a proven track record of helping clients find their dream homes and lucrative investment properties. His dedication to client satisfaction is his driving force.
              </p>
              <div className="mt-6 space-y-2 text-sm">
                  <p><strong>Email:</strong> chinedu.okoro@realtyhub.com</p>
                  <p><strong>Phone:</strong> +234 801 234 5678</p>
              </div>
            </div>
            <div className="order-1 md:order-2">
              {agentImage && (
                <div className="rounded-lg overflow-hidden shadow-2xl aspect-[4/5]">
                   <Image
                    src={agentImage.imageUrl}
                    alt="Chinedu Okoro"
                    width={500}
                    height={600}
                    className="object-cover w-full h-full"
                    data-ai-hint={agentImage.imageHint}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

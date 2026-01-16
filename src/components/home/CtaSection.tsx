import Link from "next/link";
import { Button } from "../ui/button";

export function CtaSection() {
  return (
    <section className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to Find Your Dream Property?
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground text-lg">
          Let's get started. Browse our listings or contact us today for a personalized consultation.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/properties">Browse Properties</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

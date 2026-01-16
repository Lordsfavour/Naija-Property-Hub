import { Hero } from "@/components/home/Hero";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import dynamic from 'next/dynamic';

const FeaturedProperties = dynamic(() => import('@/components/home/FeaturedProperties').then(mod => mod.FeaturedProperties));
const AboutSection = dynamic(() => import('@/components/home/AboutSection').then(mod => mod.AboutSection));
const Testimonials = dynamic(() => import('@/components/home/Testimonials').then(mod => mod.Testimonials));
const FaqSection = dynamic(() => import('@/components/home/FaqSection').then(mod => mod.FaqSection));
const CtaSection = dynamic(() => import('@/components/home/CtaSection').then(mod => mod.CtaSection));

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturesSection />
      <FeaturedProperties />
      <AboutSection />
      <Testimonials />
      <FaqSection />
      <CtaSection />
    </>
  );
}

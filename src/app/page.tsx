import { Suspense } from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { EbooksSection } from "@/components/sections/EbooksSection";
import { CoursesSection } from "@/components/sections/CoursesSection";
import { WebinarsSection } from "@/components/sections/WebinarsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FooterSection } from "@/components/sections/FooterSection";
import {
  HeroLoadingSkeleton,
  EbooksLoadingSkeleton,
  CoursesLoadingSkeleton,
  WebinarsLoadingSkeleton,
  AboutLoadingSkeleton,
  TestimonialsLoadingSkeleton,
  FooterLoadingSkeleton,
} from "@/components/ui/LoadingSkeletons";

export default function HomePage() {
  return (
    <>
      <Suspense fallback={<HeroLoadingSkeleton />}>
        <HeroSection />
      </Suspense>

      <Suspense fallback={<EbooksLoadingSkeleton />}>
        <EbooksSection />
      </Suspense>

      <Suspense fallback={<CoursesLoadingSkeleton />}>
        <CoursesSection />
      </Suspense>

      <Suspense fallback={<WebinarsLoadingSkeleton />}>
        <WebinarsSection />
      </Suspense>

      <Suspense fallback={<AboutLoadingSkeleton />}>
        <AboutSection />
      </Suspense>

      <Suspense fallback={<TestimonialsLoadingSkeleton />}>
        <TestimonialsSection />
      </Suspense>

      <Suspense fallback={<FooterLoadingSkeleton />}>
        <FooterSection />
      </Suspense>
    </>
  );
}

import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Benefits } from "@/components/Benefits";
import { Process } from "@/components/Process";
import { BookingSection } from "@/components/BookingSection";
import { CTAForm } from "@/components/CTAForm";

export const metadata: Metadata = {
  title: "Free AI Marketing Consultation",
  description:
    "Book a free AI marketing consultation and get a personalized digital marketing plan for your business."
};

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero ctaHref="#consultation-form" ctaLabel="Book Free Consultation" />
      <Problem />
      <Benefits />
      <Process />
      <BookingSection
        ctaHref="#consultation-form"
        ctaLabel="Book Free Consultation"
      />
      <CTAForm />
    </main>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpenText, Handshake, Target } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { activities, objectives } from "@/lib/data";
import { ImpactStats } from "@/components/impact-stats";
import { TestimonialCarousel } from "@/components/testimonial-carousel";

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-1");

  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative w-full pt-24 pb-12 md:pt-32 md:pb-20 lg:pt-40 lg:pb-28 text-primary-foreground bg-gradient-to-r from-teal-600 via-teal-500 to-teal-400 animated-gradient">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl text-shadow-md">
              L'éducation, la clé de leur avenir au Mali
            </h1>
            <p className="mt-4 text-base md:text-lg lg:text-xl text-teal-100 max-w-2xl mx-auto">
              Nous nous engageons à offrir un soutien scolaire et extrascolaire aux enfants démunis pour briser le cycle de la pauvreté.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/financement">
                  Faire un don
                  <Handshake className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Link href="/projet">
                  Découvrir le projet
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <ImpactStats />

      <section id="objectifs" className="w-full py-12 md:py-20 lg:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl text-primary">Nos Objectifs</h2>
            <p className="mt-4 text-muted-foreground">
              Nous visons un impact durable sur la vie des enfants et de leurs communautés à travers des actions ciblées.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {objectives.map((objective) => (
              <Card key={objective.id} className="flex flex-col text-center items-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="pb-4">
                  <div className="p-4 bg-primary/10 rounded-full inline-flex">
                    <Target className="h-8 w-8 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <CardTitle className="text-xl font-headline mb-2">{objective.title}</CardTitle>
                  <p className="text-muted-foreground">{objective.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      <section id="activites" className="w-full py-12 md:py-20 lg:py-24 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl text-primary">Nos Activités</h2>
            <p className="mt-4 text-muted-foreground">
              De l'aide aux devoirs aux ateliers créatifs, nous offrons un accompagnement complet.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {activities.map((activity, index) => {
              const image = PlaceHolderImages.find(img => img.id === `activity-${index+1}`);
              return (
              <Card key={activity.id} className="overflow-hidden group shadow-lg">
                <div className="relative h-48 w-full">
                  {image && (
                     <Image
                        src={image.imageUrl}
                        alt={image.description}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={image.imageHint}
                      />
                  )}
                </div>
                <CardHeader>
                  <CardTitle className="font-headline">{activity.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground line-clamp-3">{activity.description}</p>
                   <Button asChild variant="link" className="px-0 mt-4">
                    <Link href={`/activites/${activity.slug}`}>
                      En savoir plus <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )})}
          </div>
        </div>
      </section>

      <TestimonialCarousel />
    </div>
  );
}

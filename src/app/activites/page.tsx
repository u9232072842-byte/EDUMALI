import Image from "next/image";
import Link from 'next/link';
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { activities } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Nos Activités | Edu Mali",
  description: "Découvrez nos programmes : aide aux devoirs, activités extrascolaires et soutien parental pour un accompagnement complet.",
};

export default function ActivitiesPage() {
  return (
    <>
      <section className="bg-secondary py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl font-headline font-bold text-primary">Nos Activités</h1>
          <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
            Un ensemble d'actions complémentaires pour le succès scolaire et l'épanouissement personnel de chaque enfant.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-10">
                {activities.map((activity, index) => {
                    const image = PlaceHolderImages.find(img => img.id === `activity-${index+1}`);
                    const isEven = index % 2 === 0;
                    return (
                        <div key={activity.id} className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
                            <div className={`relative h-80 w-full rounded-lg overflow-hidden shadow-lg ${isEven ? 'md:order-1' : 'md:order-2'}`}>
                                {image && (
                                    <Image
                                        src={image.imageUrl}
                                        alt={activity.title}
                                        fill
                                        className="object-cover"
                                        data-ai-hint={image.imageHint}
                                    />
                                )}
                            </div>
                            <div className={`space-y-4 ${isEven ? 'md:order-2' : 'md:order-1'}`}>
                                <h2 className="text-3xl font-headline font-bold text-primary flex items-center gap-3">
                                    <activity.icon className="w-8 h-8" />
                                    {activity.title}
                                </h2>
                                <p className="text-muted-foreground">{activity.description}</p>
                                <Link href={`/activites/${activity.slug}`} className="text-primary font-semibold inline-flex items-center gap-2 group">
                                    En savoir plus
                                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </Link>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
      </section>
    </>
  );
}

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";

export const metadata = {
  title: "Zones d'Intervention | Edu Mali",
  description: "Découvrez les zones de Dioïla et Ngolobougou où nous concentrons nos efforts pour l'éducation des enfants au Mali.",
};

export default function ZonesPage() {
  const dioilaImage = PlaceHolderImages.find(p => p.id === 'zone-dioila');
  const ngolobougouImage = PlaceHolderImages.find(p => p.id === 'zone-ngolobougou');

  return (
    <>
      <section className="bg-secondary py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl font-headline font-bold text-primary">Nos Zones d'Intervention</h1>
          <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
            Nous concentrons nos actions dans des communautés rurales où les besoins éducatifs sont les plus importants.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6 space-y-16">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
            {dioilaImage && (
              <div className="relative h-80 w-full rounded-lg overflow-hidden shadow-lg">
                <Image
                  src={dioilaImage.imageUrl}
                  alt={dioilaImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={dioilaImage.imageHint}
                />
              </div>
            )}
            <div className="space-y-4">
              <h2 className="text-3xl font-headline font-bold text-primary flex items-center gap-2">
                <MapPin className="w-8 h-8"/> Dioïla
              </h2>
              <p className="text-muted-foreground">
                Située dans la région de Koulikoro, Dioïla est une zone principalement agricole. Les familles y font face à une grande précarité, et l'accès à une éducation de qualité est un défi majeur. Les écoles sont souvent éloignées et sous-équipées.
              </p>
              <p className="text-muted-foreground">
                Notre intervention à Dioïla se concentre sur le soutien aux écoles existantes, la création de centres d'aide aux devoirs et la sensibilisation des communautés à l'importance de la scolarisation, en particulier pour les jeunes filles.
              </p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
             <div className="space-y-4 md:order-2">
              <h2 className="text-3xl font-headline font-bold text-primary flex items-center gap-2">
                <MapPin className="w-8 h-8"/> Ngolobougou
              </h2>
              <p className="text-muted-foreground">
                Ngolobougou est un village plus isolé où les infrastructures éducatives sont encore plus limitées. Le taux d'analphabétisme y est particulièrement élevé, et de nombreux enfants ne sont jamais allés à l'école.
              </p>
              <p className="text-muted-foreground">
                À Ngolobougou, notre approche est plus intensive. Nous mettons en place des classes passerelles pour les enfants déscolarisés et organisons des activités extrascolaires variées pour créer un environnement d'apprentissage stimulant et bienveillant, redonnant ainsi aux enfants le goût de l'école.
              </p>
            </div>
            {ngolobougouImage && (
              <div className="relative h-80 w-full rounded-lg overflow-hidden shadow-lg md:order-1">
                <Image
                  src={ngolobougouImage.imageUrl}
                  alt={ngolobougouImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={ngolobougouImage.imageHint}
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

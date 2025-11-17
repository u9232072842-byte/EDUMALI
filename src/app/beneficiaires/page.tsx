import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ImpactDashboard } from '@/components/impact-dashboard';
import { TestimonialCarousel } from '@/components/testimonial-carousel';
import { Users } from 'lucide-react';

export const metadata = {
    title: "Nos Bénéficiaires | Edu Mali",
    description: "Découvrez les profils des enfants que nous aidons, consultez nos statistiques d'impact et lisez leurs témoignages.",
};

export default function BeneficiairesPage() {
  const profileImage = PlaceHolderImages.find(img => img.id === 'avatar-3');

  return (
    <>
      <section className="bg-secondary py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl font-headline font-bold text-primary">Nos Bénéficiaires</h1>
          <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
            Au cœur de notre mission se trouvent les enfants. Chaque enfant a une histoire, un rêve et un potentiel que nous nous efforçons de cultiver.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-headline font-bold text-primary">Profil des enfants</h2>
              <p className="text-muted-foreground">
                Nous accompagnons des enfants âgés de 6 à 16 ans, principalement issus de familles indigentes ou en situation de grande précarité. Beaucoup sont déscolarisés ou risquent de l'être en raison de difficultés économiques et sociales.
              </p>
              <p className="text-muted-foreground">
                Notre approche vise à leur redonner non seulement le goût d'apprendre, mais aussi la confiance en leur propre avenir. Nous travaillons en étroite collaboration avec leurs familles pour assurer un soutien global et cohérent.
              </p>
            </div>
            <div>
              <Card className="shadow-lg">
                <CardHeader className="text-center">
                  <div className="mx-auto bg-primary/10 rounded-full p-3 inline-flex">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="font-headline">En quelques chiffres</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-3xl font-bold text-primary">6-16 ans</p>
                    <p className="text-sm text-muted-foreground">Tranche d'âge</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-primary">60%</p>
                    <p className="text-sm text-muted-foreground">Filles</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-primary">2</p>
                    <p className="text-sm text-muted-foreground">Zones rurales</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-primary">90%+ </p>
                    <p className="text-sm text-muted-foreground">Assiduité</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
                <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl text-primary">Statistiques d'Impact</h2>
                <p className="mt-4 text-muted-foreground">
                Nous suivons de près nos indicateurs pour mesurer l'efficacité de nos actions et adapter nos programmes en continu.
                </p>
            </div>
            <div className="max-w-4xl mx-auto">
                <ImpactDashboard />
            </div>
        </div>
      </section>

      <TestimonialCarousel />
    </>
  );
}

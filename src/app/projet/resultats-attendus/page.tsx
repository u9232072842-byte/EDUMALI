import { mainNav } from "@/lib/data";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { Award, BookUp, Smile, Users2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
  title: "Résultats Attendus | Edu Mali",
  description: "Découvrez les impacts concrets et mesurables que nous nous engageons à atteindre pour les enfants, les familles et la communauté.",
};

export default function ResultsPage() {
  const projectNav = mainNav.find(item => item.href === '/projet')?.subItems;

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="grid lg:grid-cols-5 gap-12">
        <aside className="lg:col-span-1">
          <h3 className="font-semibold font-headline mb-4">Explorer le projet</h3>
          <nav className="flex flex-col gap-2">
            {projectNav?.map(item => (
              <Button key={item.label} asChild variant={item.href.endsWith('resultats-attendus') ? "secondary" : "ghost"} className="justify-start">
                <Link href={item.href}>
                  {item.label}
                </Link>
              </Button>
            ))}
          </nav>
        </aside>
        <div className="lg:col-span-4">
          <header className="mb-8">
            <h1 className="text-4xl font-headline font-bold text-primary">Résultats Attendus</h1>
            <p className="mt-2 text-lg text-muted-foreground">Transformer les vies, un enfant à la fois.</p>
          </header>
          
          <div className="space-y-10">
            <p className="text-lg text-muted-foreground">À travers la réalisation de nos objectifs, nous nous attendons à générer des changements positifs et durables à plusieurs niveaux. Voici les impacts concrets que nous visons :</p>

            <Card className="shadow-md">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className="bg-primary/10 p-3 rounded-full">
                            <BookUp className="w-8 h-8 text-primary"/>
                        </div>
                        <CardTitle className="text-2xl font-headline">Pour les enfants</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="pl-16 space-y-2">
                    <li className="text-muted-foreground">Amélioration significative des compétences en lecture, écriture et mathématiques.</li>
                    <li className="text-muted-foreground">Taux de passage en classe supérieure accru.</li>
                    <li className="text-muted-foreground">Développement de la confiance en soi, de l'expression orale et des compétences sociales.</li>
                    <li className="text-muted-foreground">Réduction de l'exposition au travail infantile et autres risques.</li>
                </CardContent>
            </Card>

            <Card className="shadow-md">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className="bg-accent/10 p-3 rounded-full">
                            <Users2 className="w-8 h-8 text-accent"/>
                        </div>
                        <CardTitle className="text-2xl font-headline">Pour les familles</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="pl-16 space-y-2">
                    <li className="text-muted-foreground">Renforcement des compétences parentales et de l'implication dans le suivi scolaire.</li>
                    <li className="text-muted-foreground">Meilleure compréhension de l'importance de l'éducation pour l'avenir de leurs enfants.</li>
                    <li className="text-muted-foreground">Diminution des tensions familiales liées aux difficultés scolaires.</li>
                </CardContent>
            </Card>

            <Card className="shadow-md">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className="bg-green-500/10 p-3 rounded-full">
                            <Smile className="w-8 h-8 text-green-600"/>
                        </div>
                        <CardTitle className="text-2xl font-headline">Pour la communauté</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="pl-16 space-y-2">
                    <li className="text-muted-foreground">Augmentation globale du niveau d'éducation dans les villages ciblés.</li>
                    <li className="text-muted-foreground">Création d'un réseau de bénévoles locaux engagés et formés.</li>
                    <li className="text-muted-foreground">Changement positif des mentalités concernant la scolarisation, notamment celle des filles.</li>
                    <li className="text-muted-foreground">Émergence d'une génération de jeunes plus éduqués, aspirant à un avenir meilleur pour eux et leur communauté.</li>
                </CardContent>
            </Card>

          </div>
        </div>
      </div>
    </div>
  );
}

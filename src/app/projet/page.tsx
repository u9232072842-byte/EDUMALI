import Image from "next/image";
import Link from 'next/link';
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import { mainNav } from "@/lib/data";

export const metadata = {
  title: "Le Projet | Edu Mali",
  description: "Découvrez en détail le projet Edu Mali : notre contexte, nos objectifs, notre méthodologie et les résultats que nous visons pour l'éducation des enfants au Mali.",
};

export default function ProjectPage() {
  const projectImage = PlaceHolderImages.find(p => p.id === 'project-context');
  const projectNav = mainNav.find(item => item.href === '/projet')?.subItems;

  return (
    <>
      <section className="bg-secondary py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl font-headline font-bold text-primary">Notre Projet</h1>
          <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
            Une initiative pour l'égalité des chances par l'éducation, ancrée dans les réalités locales du Mali.
          </p>
        </div>
      </section>
      
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-5 gap-12">
            <aside className="lg:col-span-1">
              <h3 className="font-semibold font-headline mb-4">Explorer le projet</h3>
              <nav className="flex flex-col gap-2">
                {projectNav?.map(item => (
                  <Button key={item.label} asChild variant="ghost" className="justify-start">
                    <Link href={item.href}>
                      {item.label}
                    </Link>
                  </Button>
                ))}
              </nav>
            </aside>
            <div className="lg:col-span-4">
                {projectImage && (
                    <div className="relative h-64 md:h-80 w-full rounded-lg overflow-hidden mb-8 shadow-lg">
                        <Image
                            src={projectImage.imageUrl}
                            alt={projectImage.description}
                            fill
                            className="object-cover"
                            data-ai-hint={projectImage.imageHint}
                        />
                    </div>
                )}
              <div className="prose prose-lg max-w-none dark:prose-invert prose-headings:font-headline prose-headings:text-primary">
                <h2>Notre Vision</h2>
                <p>
                    Chez Edu Mali, nous croyons fermement que chaque enfant, quelle que soit son origine sociale, mérite un accès à une éducation de qualité. Notre vision est celle d'un Mali où l'analphabétisme recule, où les jeunes sont outillés pour construire leur propre avenir et où les communautés sont renforcées par le savoir.
                </p>
                
                <h2>Nos Piliers d'Action</h2>
                <p>
                    Notre action repose sur une approche holistique qui prend en compte l'enfant dans son intégralité et son environnement. Pour cela, nous avons défini trois piliers fondamentaux qui guident toutes nos activités :
                </p>
                <ul>
                    <li><span className="font-semibold">Soutien Scolaire :</span> Renforcer les acquis fondamentaux (lecture, écriture, calcul) pour assurer la réussite scolaire et prévenir le décrochage.</li>
                    <li><span className="font-semibold">Épanouissement Personnel :</span> Proposer des activités culturelles, artistiques et sportives pour développer la confiance en soi, la créativité et les compétences sociales.</li>
                    <li><span className="font-semibold">Soutien Familial :</span> Impliquer les parents dans le parcours éducatif de leurs enfants à travers des programmes de sensibilisation et de parentalité positive.</li>
                </ul>
                <p>
                    Explorez les différentes sections pour comprendre en détail le contexte qui motive notre action, nos objectifs précis, la méthodologie que nous employons et les résultats que nous nous engageons à atteindre.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

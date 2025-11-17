import { mainNav } from "@/lib/data";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { Target, TrendingUp, Users, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
  title: "Objectifs | Edu Mali",
  description: "Découvrez nos objectifs principaux, secondaires et à long terme pour l'amélioration de la scolarisation et la promotion de la parentalité positive.",
};

export default function ObjectivesPage() {
  const projectNav = mainNav.find(item => item.href === '/projet')?.subItems;

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="grid lg:grid-cols-5 gap-12">
        <aside className="lg:col-span-1">
          <h3 className="font-semibold font-headline mb-4">Explorer le projet</h3>
          <nav className="flex flex-col gap-2">
            {projectNav?.map(item => (
              <Button key={item.label} asChild variant={item.href.endsWith('objectifs') ? "secondary" : "ghost"} className="justify-start">
                <Link href={item.href}>
                  {item.label}
                </Link>
              </Button>
            ))}
          </nav>
        </aside>
        <div className="lg:col-span-4">
          <header className="mb-8">
            <h1 className="text-4xl font-headline font-bold text-primary">Nos Objectifs</h1>
            <p className="mt-2 text-lg text-muted-foreground">Des buts clairs pour un impact mesurable.</p>
          </header>
          
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl font-headline font-semibold text-primary flex items-center gap-3 mb-4"><Target className="w-8 h-8"/>Objectif Principal</h2>
              <p className="text-muted-foreground">Améliorer durablement les conditions de scolarisation et les perspectives d'avenir pour 150 enfants en situation de précarité dans les zones de Dioïla et Ngolobougou d'ici la fin de l'année.</p>
            </div>
            
            <div>
              <h2 className="text-2xl font-headline font-semibold text-primary flex items-center gap-3 mb-4"><TrendingUp className="w-8 h-8"/>Objectifs Secondaires</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">Amélioration Scolaire</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p className="flex items-start gap-2 text-sm text-muted-foreground"><CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />Augmenter le taux de réussite scolaire de 20% chez les enfants suivis.</p>
                    <p className="flex items-start gap-2 text-sm text-muted-foreground"><CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />Réduire le taux d'abandon scolaire à moins de 5% dans notre cohorte.</p>
                  </CardContent>
                </Card>
                 <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">Épanouissement Personnel</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p className="flex items-start gap-2 text-sm text-muted-foreground"><CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />Assurer la participation d'au moins 80% des enfants à une activité extrascolaire par semaine.</p>
                    <p className="flex items-start gap-2 text-sm text-muted-foreground"><CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />Mesurer une augmentation de la confiance en soi via des auto-évaluations.</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-headline font-semibold text-primary flex items-center gap-3 mb-4"><Users className="w-8 h-8"/>Objectifs Transversaux</h2>
                <div className="prose max-w-none text-muted-foreground dark:prose-invert">
                    <ul>
                        <li><strong>Soutien à la parentalité :</strong> Former 80% des parents/tuteurs de nos bénéficiaires aux principes de la parentalité positive et à l'importance du suivi éducatif.</li>
                        <li><strong>Engagement communautaire :</strong> Mobiliser et former 25 bénévoles locaux pour assurer la pérennité et l'ancrage local de nos actions.</li>
                        <li><strong>Sensibilisation :</strong> Mener des campagnes de sensibilisation sur le droit à l'éducation et la lutte contre le travail des enfants auprès des leaders communautaires.</li>
                    </ul>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

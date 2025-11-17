import { mainNav } from "@/lib/data";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { AlertTriangle, BookOpen, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
  title: "Contexte & Justification | Edu Mali",
  description: "Comprendre les défis éducatifs au Mali qui justifient notre intervention pour les enfants en milieu rural.",
};

export default function ContextPage() {
  const projectNav = mainNav.find(item => item.href === '/projet')?.subItems;
  const projectImage = PlaceHolderImages.find(p => p.id === 'project-context');

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="grid lg:grid-cols-5 gap-12">
        <aside className="lg:col-span-1">
          <h3 className="font-semibold font-headline mb-4">Explorer le projet</h3>
          <nav className="flex flex-col gap-2">
            {projectNav?.map(item => (
              <Button key={item.label} asChild variant={item.href.endsWith('contexte-justification') ? "secondary" : "ghost"} className="justify-start">
                <Link href={item.href}>
                  {item.label}
                </Link>
              </Button>
            ))}
          </nav>
        </aside>
        <div className="lg:col-span-4">
          <header className="mb-8">
            <h1 className="text-4xl font-headline font-bold text-primary">Contexte & Justification</h1>
            <p className="mt-2 text-lg text-muted-foreground">L'urgence éducative en milieu rural malien.</p>
          </header>
          
          <div className="prose prose-lg max-w-none dark:prose-invert prose-headings:font-headline prose-headings:text-primary">
            <p>
              Le Mali, malgré ses richesses culturelles et humaines, fait face à d'importants défis en matière d'éducation, particulièrement dans ses zones rurales. Plusieurs facteurs complexes se conjuguent pour créer une situation d'urgence éducative pour des milliers d'enfants.
            </p>

            <div className="grid md:grid-cols-3 gap-6 my-8 not-prose">
                <Card className="text-center">
                    <CardHeader>
                        <AlertTriangle className="mx-auto w-10 h-10 text-destructive"/>
                        <CardTitle className="mt-2 text-xl font-bold">Pauvreté Extrême</CardTitle>
                    </CardHeader>
                    <CardContent><p className="text-sm text-muted-foreground">De nombreuses familles vivent avec moins de 1,90$ par jour, rendant les frais de scolarité, même minimes, inaccessibles.</p></CardContent>
                </Card>
                 <Card className="text-center">
                    <CardHeader>
                        <BookOpen className="mx-auto w-10 h-10 text-primary"/>
                        <CardTitle className="mt-2 text-xl font-bold">Faible Qualité</CardTitle>
                    </CardHeader>
                    <CardContent><p className="text-sm text-muted-foreground">Classes surchargées, manque de matériel et d'enseignants qualifiés affectent la qualité de l'enseignement.</p></CardContent>
                </Card>
                 <Card className="text-center">
                    <CardHeader>
                        <Users className="mx-auto w-10 h-10 text-accent"/>
                        <CardTitle className="mt-2 text-xl font-bold">Facteurs Sociaux</CardTitle>
                    </CardHeader>
                    <CardContent><p className="text-sm text-muted-foreground">Le travail des enfants et le mariage précoce des filles sont des freins majeurs à la scolarisation durable.</p></CardContent>
                </Card>
            </div>
            
            <h2>La non-scolarisation : une réalité alarmante</h2>
            <p>
              Dans les régions de Dioïla et Ngolobougou où nous intervenons, le taux de non-scolarisation est particulièrement élevé. Les enfants non scolarisés sont exposés à un cycle de pauvreté intergénérationnel, à l'exploitation et à une exclusion sociale durable. L'absence d'éducation limite non seulement leur potentiel individuel, mais freine également le développement de toute la communauté.
            </p>
            
            <h2>Notre Justification d'Intervention</h2>
            <p>
              C'est face à ce constat que le projet Edu Mali a été créé. Notre intervention est justifiée par la nécessité de :
            </p>
            <ul>
                <li><strong>Briser le cycle de la pauvreté :</strong> L'éducation est le levier le plus puissant pour offrir aux enfants les outils nécessaires pour s'extirper de la précarité.</li>
                <li><strong>Promouvoir l'égalité des chances :</strong> Nous agissons pour que l'origine sociale ne soit plus un obstacle à l'éducation et à la réussite.</li>
                <li><strong>Renforcer le tissu social :</strong> En éduquant les enfants et en impliquant les parents, nous contribuons à bâtir des communautés plus résilientes, informées et engagées.</li>
            </ul>
             <p>
              Notre action se veut complémentaire aux efforts du système éducatif national, en apportant un soutien ciblé et adapté là où les besoins sont les plus criants.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

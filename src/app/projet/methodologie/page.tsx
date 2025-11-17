import { mainNav } from "@/lib/data";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { Handshake, Search, ClipboardCheck, ArrowBigRightDash } from "lucide-react";

export const metadata = {
  title: "Méthodologie | Edu Mali",
  description: "Découvrez notre approche sur le terrain : identification, accompagnement personnalisé, et collaboration avec les communautés.",
};

export default function MethodologyPage() {
  const projectNav = mainNav.find(item => item.href === '/projet')?.subItems;
  const steps = [
    { icon: Search, title: "Identification et Diagnostic", description: "Nous collaborons avec les chefs de village, les directeurs d'école et les familles pour identifier les enfants les plus vulnérables. Un diagnostic individuel évalue les besoins scolaires et sociaux de chaque enfant." },
    { icon: ClipboardCheck, title: "Plan d'Accompagnement Personnalisé", description: "Sur la base du diagnostic, un plan d'action est créé. Il définit les objectifs spécifiques pour l'enfant, que ce soit en soutien scolaire, en développement personnel ou en aide matérielle (fournitures, etc.)." },
    { icon: Handshake, title: "Mise en Œuvre et Suivi", description: "Nos bénévoles et coordinateurs mettent en place les activités (aide aux devoirs, ateliers). Un suivi régulier est effectué avec l'enfant, sa famille et son école pour évaluer les progrès et ajuster le plan si nécessaire." },
  ];

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="grid lg:grid-cols-5 gap-12">
        <aside className="lg:col-span-1">
          <h3 className="font-semibold font-headline mb-4">Explorer le projet</h3>
          <nav className="flex flex-col gap-2">
            {projectNav?.map(item => (
              <Button key={item.label} asChild variant={item.href.endsWith('methodologie') ? "secondary" : "ghost"} className="justify-start">
                <Link href={item.href}>
                  {item.label}
                </Link>
              </Button>
            ))}
          </nav>
        </aside>
        <div className="lg:col-span-4">
          <header className="mb-8">
            <h1 className="text-4xl font-headline font-bold text-primary">Notre Méthodologie</h1>
            <p className="mt-2 text-lg text-muted-foreground">Une approche structurée pour un impact maximal.</p>
          </header>
          
          <div className="space-y-8">
             <div className="prose prose-lg max-w-none dark:prose-invert">
                <p>Notre efficacité repose sur une méthodologie de terrain rigoureuse, centrée sur l'individu et ancrée dans la communauté. Nous suivons un processus en trois étapes clés pour chaque enfant que nous accompagnons.</p>
            </div>
            
            <div className="relative">
                <div className="absolute left-6 top-6 h-full border-l-2 border-dashed border-primary" aria-hidden="true"></div>
                {steps.map((step, index) => (
                    <div key={step.title} className="relative flex items-start gap-6 mb-10">
                        <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground z-10">
                            <step.icon className="w-6 h-6"/>
                        </div>
                        <div className="flex-1 pt-1.5">
                            <h3 className="text-xl font-headline font-semibold text-primary">{index + 1}. {step.title}</h3>
                            <p className="mt-2 text-muted-foreground">{step.description}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="prose prose-lg max-w-none dark:prose-invert">
                <h2>Principes Transversaux</h2>
                <ul>
                    <li><strong>Approche participative :</strong> Nous impliquons les familles et les communautés à chaque étape, garantissant que nos actions sont pertinentes et acceptées.</li>
                    <li><strong>Collaboration :</strong> Nous travaillons main dans la main avec les écoles locales pour aligner notre soutien sur le programme scolaire et les besoins identifiés par les enseignants.</li>
                    <li><strong>Durabilité :</strong> Notre objectif est de rendre les familles et les communautés autonomes. Nous formons des bénévoles locaux pour assurer la continuité des actions sur le long terme.</li>
                </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

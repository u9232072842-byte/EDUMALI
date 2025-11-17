import { PlaceHolderImages } from "@/lib/placeholder-images";
import { activities } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock } from "lucide-react";
import Image from "next/image";

export const metadata = {
  title: "Aide aux Devoirs | Edu Mali",
  description: "Notre programme de tutorat et d'aide aux devoirs pour renforcer les acquis scolaires des enfants.",
};

export default function HomeworkHelpPage() {
    const activity = activities.find(a => a.slug === 'aide-aux-devoirs');
    const image = PlaceHolderImages.find(img => img.id === 'activity-1');

    if (!activity) return null;

    return (
        <>
            <section className="bg-secondary py-12 md:py-20">
                <div className="container mx-auto px-4 md:px-6 text-center">
                    <div className="inline-block bg-primary/10 p-4 rounded-full mb-4">
                        <activity.icon className="w-10 h-10 text-primary" />
                    </div>
                    <h1 className="text-4xl font-headline font-bold text-primary">{activity.title}</h1>
                    <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">{activity.description}</p>
                </div>
            </section>

             <section className="py-12 md:py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid md:grid-cols-2 gap-12 items-start">
                        {image && (
                            <div className="relative h-96 w-full rounded-lg overflow-hidden shadow-lg">
                                <Image src={image.imageUrl} alt={activity.title} fill className="object-cover" data-ai-hint={image.imageHint} />
                            </div>
                        )}
                        <div className="prose prose-lg max-w-none dark:prose-invert prose-headings:font-headline prose-headings:text-primary">
                            <h2>Objectifs du programme</h2>
                            <p>L'aide aux devoirs est le pilier de notre soutien scolaire. Elle vise à garantir que chaque enfant maîtrise les compétences fondamentales pour réussir son parcours éducatif.</p>
                            <ul>
                                <li><strong>Consolider les apprentissages</strong> de la journée.</li>
                                <li><strong>Développer l'autonomie</strong> et les méthodes de travail.</li>
                                <li><strong>Reprendre confiance</strong> dans les matières jugées difficiles.</li>
                                <li><strong>Prévenir le décrochage scolaire</strong> en comblant les lacunes.</li>
                            </ul>

                            <h2>Déroulement d'une séance</h2>
                            <p>Les séances ont lieu après l'école, dans un cadre calme et propice à la concentration. Les enfants sont répartis en petits groupes de niveaux, encadrés par nos bénévoles formés.</p>
                            <div className="flex items-center gap-4 not-prose text-sm text-muted-foreground">
                                <Badge variant="secondary" className="flex items-center gap-2"><Clock className="w-4 h-4" />Lundi au Vendredi</Badge>
                                <Badge variant="secondary">16h - 18h</Badge>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

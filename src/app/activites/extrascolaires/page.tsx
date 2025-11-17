import { PlaceHolderImages } from "@/lib/placeholder-images";
import { activities } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Brush, Drama, Mic } from "lucide-react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
  title: "Activités Extrascolaires | Edu Mali",
  description: "Découvrez nos ateliers créatifs, culturels et sportifs qui favorisent l'épanouissement personnel des enfants.",
};

export default function ExtracurricularPage() {
    const activity = activities.find(a => a.slug === 'extrascolaires');
    const image = PlaceHolderImages.find(img => img.id === 'activity-2');

    if (!activity) return null;

    const workshops = [
        { icon: Brush, title: "Arts plastiques", description: "Dessin, peinture et modelage pour exprimer sa créativité." },
        { icon: Drama, title: "Théâtre et expression", description: "Jeux de rôle pour développer l'aisance à l'oral et la confiance en soi." },
        { icon: Mic, title: "Chants et contes", description: "Découverte du patrimoine oral et développement de la mémoire." },
    ]

    return (
        <>
            <section className="bg-secondary py-12 md:py-20">
                <div className="container mx-auto px-4 md:px-6 text-center">
                     <div className="inline-block bg-accent/10 p-4 rounded-full mb-4">
                        <activity.icon className="w-10 h-10 text-accent" />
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
                        <div className="space-y-6">
                            <div className="prose prose-lg max-w-none dark:prose-invert prose-headings:font-headline prose-headings:text-primary">
                                <h2>Pourquoi ces activités ?</h2>
                                <p>L'école ne se résume pas aux apprentissages académiques. Pour un développement harmonieux, l'enfant a besoin d'explorer ses talents, de s'exprimer et de s'ouvrir au monde. Nos activités extrascolaires sont conçues pour :</p>
                                <ul>
                                    <li>Stimuler l'imagination et la créativité.</li>
                                    <li>Renforcer les compétences sociales et le travail d'équipe.</li>
                                    <li>Offrir un espace de détente et de bien-être.</li>
                                    <li>Valoriser la culture locale.</li>
                                </ul>
                            </div>
                             <h3 className="text-2xl font-headline font-semibold text-primary">Exemples d'ateliers</h3>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {workshops.map(w => (
                                    <Card key={w.title}>
                                        <CardHeader className="flex flex-row items-center gap-4">
                                            <w.icon className="w-6 h-6 text-accent" />
                                            <CardTitle className="text-lg">{w.title}</CardTitle>
                                        </CardHeader>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

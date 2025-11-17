import { PlaceHolderImages } from "@/lib/placeholder-images";
import { activities } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Group, MessageCircle, School } from "lucide-react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
  title: "Soutien Parental | Edu Mali",
  description: "Notre programme de formation et d'accompagnement pour impliquer les parents dans la réussite éducative de leurs enfants.",
};

export default function ParentalSupportPage() {
    const activity = activities.find(a => a.slug === 'soutien-parental');
    const image = PlaceHolderImages.find(img => img.id === 'activity-3');

    if (!activity) return null;

    const themes = [
        { icon: MessageCircle, title: "Communication bienveillante", description: "Apprendre à communiquer sans violence pour un climat familial serein." },
        { icon: School, title: "Suivi scolaire à la maison", description: "Comment aider son enfant dans ses devoirs, même sans savoir lire ou écrire." },
        { icon: Group, title: "Droits de l'enfant", description: "Sensibiliser sur l'importance de l'éducation et la lutte contre le travail infantile." },
    ]

    return (
        <>
            <section className="bg-secondary py-12 md:py-20">
                <div className="container mx-auto px-4 md:px-6 text-center">
                    <div className="inline-block bg-green-600/10 p-4 rounded-full mb-4">
                        <activity.icon className="w-10 h-10 text-green-700" />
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
                                <h2>Une alliance pour la réussite</h2>
                                <p>La réussite d'un enfant est le fruit d'une collaboration entre l'école, l'enfant lui-même, et sa famille. Nous considérons les parents comme nos premiers partenaires. Notre programme de soutien parental vise à :</p>
                                <ul>
                                    <li><strong>Valoriser le rôle</strong> des parents dans l'éducation.</li>
                                    <li><strong>Fournir des outils</strong> concrets pour accompagner leur enfant.</li>
                                    <li><strong>Créer un espace d'échange</strong> et de solidarité entre parents.</li>
                                </ul>
                            </div>
                             <h3 className="text-2xl font-headline font-semibold text-primary">Thèmes abordés</h3>
                            <div className="space-y-4">
                                {themes.map(t => (
                                    <Card key={t.title}>
                                        <CardHeader className="flex flex-row items-center gap-4 p-4">
                                            <t.icon className="w-6 h-6 text-primary flex-shrink-0" />
                                            <div>
                                                <CardTitle className="text-lg">{t.title}</CardTitle>
                                                <p className="text-sm text-muted-foreground">{t.description}</p>
                                            </div>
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

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { teamMembers } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Handshake, Users } from "lucide-react";

export const metadata = {
  title: "Équipe & Partenaires | Edu Mali",
  description: "Rencontrez notre équipe dévouée et découvrez les partenaires qui soutiennent notre mission.",
};

export default function TeamPage() {
  return (
    <>
      <section className="bg-secondary py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl font-headline font-bold text-primary">Équipe & Partenaires</h1>
          <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
            Une force collective unie par la même vision pour l'éducation au Mali.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
                <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl text-primary flex items-center justify-center gap-3"><Users className="w-8 h-8"/>Notre Équipe</h2>
                <p className="mt-4 text-muted-foreground">
                    Une équipe de coordination passionnée, soutenue par des bénévoles engagés sur le terrain.
                </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
                {teamMembers.map(member => {
                    const avatar = PlaceHolderImages.find(p => p.id === member.avatarId);
                    return (
                        <Card key={member.id} className="text-center shadow-lg">
                            <CardContent className="pt-6">
                                <Avatar className="w-24 h-24 mx-auto mb-4">
                                    {avatar && <AvatarImage src={avatar.imageUrl} alt={member.name} data-ai-hint={avatar.imageHint} />}
                                    <AvatarFallback>{member.name.substring(0, 2)}</AvatarFallback>
                                </Avatar>
                                <h3 className="text-lg font-semibold">{member.name}</h3>
                                <p className="text-primary font-medium">{member.role}</p>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
             <div className="text-center max-w-2xl mx-auto mb-12">
                <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl text-primary flex items-center justify-center gap-3"><Handshake className="w-8 h-8"/>Nos Partenaires</h2>
                <p className="mt-4 text-muted-foreground">
                    Nous remercions chaleureusement les organisations et entreprises qui nous font confiance et soutiennent nos actions.
                </p>
            </div>
            <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
                <div className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all text-center">
                    <p className="font-bold text-xl">Logo Partenaire 1</p>
                </div>
                 <div className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all text-center">
                    <p className="font-bold text-xl">Logo Partenaire 2</p>
                </div>
                 <div className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all text-center">
                    <p className="font-bold text-xl">Logo Partenaire 3</p>
                </div>
                 <div className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all text-center">
                    <p className="font-bold text-xl">Logo Partenaire 4</p>
                </div>
            </div>
        </div>
      </section>
    </>
  );
}

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export const metadata = {
  title: "Contact | Edu Mali",
  description: "Contactez-nous pour toute question, proposition de partenariat ou pour devenir bénévole. Nous sommes à votre écoute.",
};

export default function ContactPage() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'contact-hero');
  return (
    <>
      <section className="relative bg-secondary py-20 md:py-28 text-center">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover opacity-20"
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="container relative mx-auto px-4 md:px-6">
          <h1 className="text-4xl font-headline font-bold text-primary">Contactez-nous</h1>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
            Une question ? Une suggestion ? Envie de nous rejoindre ? N'hésitez pas à nous écrire.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-headline font-bold text-primary">Formulaire de contact</h2>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="first-name">Prénom</Label>
                    <Input id="first-name" placeholder="Votre prénom" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Nom</Label>
                    <Input id="last-name" placeholder="Votre nom" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="Votre email" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Sujet</Label>
                  <Input id="subject" placeholder="Sujet de votre message" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Votre message" rows={5} />
                </div>
                <Button type="submit" className="w-full">Envoyer le message</Button>
              </form>
            </div>
            
            <div className="space-y-8">
                <h2 className="text-3xl font-headline font-bold text-primary">Nos Coordonnées</h2>
                <Card>
                    <CardContent className="pt-6 space-y-6">
                        <div className="flex items-start gap-4">
                            <MapPin className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                            <div>
                                <h3 className="font-semibold">Adresse</h3>
                                <p className="text-muted-foreground">Bamako, Mali (Siège social)</p>
                                <p className="text-muted-foreground">Centres à Dioïla et Ngolobougou</p>
                            </div>
                        </div>
                         <div className="flex items-start gap-4">
                            <Mail className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                            <div>
                                <h3 className="font-semibold">Email</h3>
                                <a href="mailto:contact@edumali.org" className="text-muted-foreground hover:text-primary">contact@edumali.org</a>
                            </div>
                        </div>
                         <div className="flex items-start gap-4">
                            <Phone className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                            <div>
                                <h3 className="font-semibold">Téléphone</h3>
                                <p className="text-muted-foreground">+223 00 00 00 00</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                 <div className="h-64 bg-muted rounded-lg overflow-hidden">
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d249333.2200236458!2d-8.151139783965586!3d12.65405553226315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xe51d23b8f1b626d%3A0x644532a832694b85!2sBamako%2C%20Mali!5e0!3m2!1sfr!2s!4v1689858348637!5m2!1sfr!2s" 
                        width="100%" 
                        height="100%" 
                        style={{border:0}} 
                        allowFullScreen={true} 
                        loading="lazy" 
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Carte de Bamako"
                    ></iframe>
                 </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

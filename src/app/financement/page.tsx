import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard, Heart, Landmark } from "lucide-react";

export const metadata = {
  title: "Financement & Dons | Edu Mali",
  description: "Soutenez notre action en faisant un don. Chaque contribution, même modeste, fait une différence pour l'avenir d'un enfant.",
};

export default function FundingPage() {
  const donationOptions = [
    { amount: 10, description: "Fournitures scolaires pour un enfant pendant un mois." },
    { amount: 30, description: "Un mois d'aide aux devoirs pour un enfant." },
    { amount: 50, description: "Formation à la parentalité positive pour une famille." },
  ];

  return (
    <>
      <section className="bg-secondary py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl font-headline font-bold text-primary">Soutenez Notre Action</h1>
          <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
            Votre don est un investissement direct dans l'avenir d'un enfant. Ensemble, nous pouvons briser le cycle de la pauvreté par l'éducation.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl text-primary">Comment votre don est utilisé</h2>
            <p className="mt-4 text-muted-foreground">
              La transparence est au cœur de nos valeurs. Voici comment chaque euro que vous donnez se transforme en impact concret.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            {donationOptions.map((option) => (
              <Card key={option.amount} className="text-center shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <CardTitle className="text-4xl font-headline text-primary">
                    {option.amount}€
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{option.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <Card className="max-w-3xl mx-auto shadow-xl">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-headline">Faire un don</CardTitle>
              <CardDescription>Choisissez votre méthode de paiement sécurisée.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90">
                <CreditCard className="mr-2 h-5 w-5" /> PayPal / Stripe
              </Button>
              <Button size="lg" className="w-full sm:w-auto bg-orange-500 text-white hover:bg-orange-600">
                <Heart className="mr-2 h-5 w-5" /> Orange Money
              </Button>
               <Button size="lg" className="w-full sm:w-auto" variant="outline">
                <Landmark className="mr-2 h-5 w-5" /> Virement Bancaire
              </Button>
            </CardContent>
          </Card>
          <div className="text-center mt-8 text-sm text-muted-foreground max-w-2xl mx-auto">
            <p>Les dons à Edu Mali sont éligibles à une déduction fiscale selon la législation en vigueur. Un reçu fiscal vous sera envoyé automatiquement.</p>
          </div>
        </div>
      </section>
    </>
  );
}

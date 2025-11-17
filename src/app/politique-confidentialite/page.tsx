export const metadata = {
  title: "Politique de Confidentialité | Edu Mali",
  description: "Découvrez comment nous collectons, utilisons et protégeons vos données personnelles.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 md:px-6 py-12 md:py-20">
      <header className="mb-8">
        <h1 className="text-4xl font-headline font-bold text-primary">Politique de Confidentialité</h1>
        <p className="mt-2 text-lg text-muted-foreground">Mise à jour le 1er août 2024</p>
      </header>
      <div className="prose prose-lg max-w-none dark:prose-invert">
        <p>
          Edu Mali s'engage à ce que la collecte et le traitement de vos données, effectués à partir du site edumali.org, soient conformes au règlement général sur la protection des données (RGPD) et à la loi Informatique et Libertés.
        </p>

        <h2>1. Collecte des données personnelles</h2>
        <p>
          Nous collectons des informations personnelles lorsque vous :
        </p>
        <ul>
          <li>Faites un don en ligne.</li>
          <li>Remplissez notre formulaire de contact.</li>
          <li>Vous inscrivez à notre newsletter.</li>
        </ul>
        <p>
          Les données collectées peuvent inclure votre nom, prénom, adresse email, adresse postale et informations de paiement.
        </p>

        <h2>2. Utilisation de vos données</h2>
        <p>
          Les données collectées sont utilisées pour :
        </p>
        <ul>
          <li>Gérer et suivre vos dons, et émettre les reçus fiscaux.</li>
          <li>Répondre à vos demandes de contact.</li>
          <li>Vous envoyer notre newsletter et des communications sur nos actions (avec votre consentement).</li>
          <li>Améliorer nos services et réaliser des statistiques anonymes.</li>
        </ul>

        <h2>3. Partage des données</h2>
        <p>
          Edu Mali ne vend, n'échange et ne loue pas vos informations personnelles à des tiers. Vos données peuvent être partagées avec nos prestataires de services (pour le traitement des paiements, l'envoi d'emails) qui sont tenus de respecter la confidentialité de vos informations.
        </p>

        <h2>4. Sécurité des données</h2>
        <p>
          Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles pour protéger vos données personnelles contre la perte, l'altération, la divulgation ou l'accès non autorisé.
        </p>
        
        <h2>5. Vos droits</h2>
        <p>
          Conformément à la réglementation, vous disposez d'un droit d'accès, de rectification, de suppression et de portabilité de vos données. Vous pouvez également vous opposer au traitement de vos données ou en demander la limitation. Pour exercer ces droits, vous pouvez nous contacter par email à : <a href="mailto:contact@edumali.org">contact@edumali.org</a>.
        </p>
        
        <h2>6. Cookies</h2>
        <p>
            Notre site utilise des cookies pour améliorer votre expérience de navigation et réaliser des statistiques de visite. Vous pouvez configurer votre navigateur pour refuser les cookies.
        </p>
      </div>
    </div>
  );
}

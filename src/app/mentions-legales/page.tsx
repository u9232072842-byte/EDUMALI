export const metadata = {
  title: "Mentions Légales | Edu Mali",
  description: "Consultez les mentions légales de l'association Edu Mali.",
};

export default function LegalPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 md:px-6 py-12 md:py-20">
      <header className="mb-8">
        <h1 className="text-4xl font-headline font-bold text-primary">Mentions Légales</h1>
      </header>
      <div className="prose prose-lg max-w-none dark:prose-invert">
        <h2>1. Éditeur du site</h2>
        <p>
          <strong>Nom de l'association :</strong> Edu Mali<br />
          <strong>Forme juridique :</strong> Association à but non lucratif<br />
          <strong>Adresse du siège social :</strong> Bamako, Mali<br />
          <strong>Email :</strong> contact@edumali.org<br />
          <strong>Directeur de la publication :</strong> Aïssata Traoré
        </p>

        <h2>2. Hébergement</h2>
        <p>
          Ce site est hébergé par Firebase Hosting, un service de Google.
        </p>

        <h2>3. Propriété intellectuelle</h2>
        <p>
          L'ensemble de ce site (contenus, photos, logos...) relève de la législation malienne et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques. La reproduction de tout ou partie de ce site sur un support électronique quel qu'il soit est formellement interdite sauf autorisation expresse du directeur de la publication.
        </p>

        <h2>4. Données personnelles</h2>
        <p>
          Les informations recueillies via les formulaires de ce site (contact, don, newsletter) sont enregistrées dans un fichier informatisé par Edu Mali pour la gestion de sa base de contacts. Elles sont conservées pendant 3 ans et sont destinées au service communication et au service donateurs. Pour plus d'informations, veuillez consulter notre <a href="/politique-confidentialite">Politique de confidentialité</a>.
        </p>

        <h2>5. Limitation de responsabilité</h2>
        <p>
          Edu Mali ne saurait être tenu pour responsable des erreurs matérielles qui se seraient glissées dans les documents présents sur le site, malgré tout le soin apporté à leur publication. Les liens hypertextes mis en place dans le cadre du présent site internet en direction d'autres ressources présentes sur le réseau Internet ne sauraient engager la responsabilité de l'association.
        </p>
      </div>
    </div>
  );
}

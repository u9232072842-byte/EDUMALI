import { BarChart, BookOpenText, Handshake, Heart, Target, Users } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  subItems?: NavItem[];
};

export const mainNav: NavItem[] = [
  { label: "Accueil", href: "/" },
  {
    label: "Le Projet",
    href: "/projet",
    subItems: [
      { label: "Contexte & Justification", href: "/projet/contexte-justification" },
      { label: "Objectifs", href: "/projet/objectifs" },
      { label: "Résultats attendus", href: "/projet/resultats-attendus" },
      { label: "Méthodologie", href: "/projet/methodologie" },
    ],
  },
  { label: "Zones d’intervention", href: "/zones-intervention" },
  {
    label: "Activités",
    href: "/activites",
    subItems: [
      { label: "Aide aux devoirs", href: "/activites/aide-aux-devoirs" },
      { label: "Activités extrascolaires", href: "/activites/extrascolaires" },
      { label: "Soutien parental", href: "/activites/soutien-parental" },
    ],
  },
  { label: "Bénéficiaires", href: "/beneficiaires" },
  { label: "Équipe & Partenaires", href: "/equipe-partenaires" },
  { label: "Financement", href: "/financement" },
  { label: "Actualités", href: "/actualites" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  company: [
    { label: "Le Projet", href: "/projet" },
    { label: "Actualités", href: "/actualites" },
    { label: "Équipe", href: "/equipe-partenaires" },
  ],
  legal: [
    { label: "Mentions Légales", href: "/mentions-legales" },
    { label: "Politique de confidentialité", href: "/politique-confidentialite" },
    { label: "Plan du site", href: "/plan-du-site" },
  ],
};


export const objectives = [
    {
        id: 1,
        icon: BookOpenText,
        title: "Lutter contre l'analphabétisme",
        description: "Offrir un soutien scolaire personnalisé pour améliorer les compétences en lecture, écriture et calcul."
    },
    {
        id: 2,
        icon: Users,
        title: "Favoriser l'épanouissement personnel",
        description: "Organiser des activités culturelles et sportives pour développer la confiance en soi et les talents des enfants."
    },
    {
        id: 3,
        icon: Handshake,
        title: "Impliquer les familles",
        description: "Mettre en place des ateliers de parentalité positive pour renforcer le lien familial et le suivi éducatif à la maison."
    }
];

export const activities = [
    {
        id: 1,
        title: "Aide aux devoirs",
        slug: "aide-aux-devoirs",
        description: "Des séances quotidiennes de tutorat en petits groupes pour aider les enfants à faire leurs devoirs et à comprendre leurs leçons.",
        icon: BookOpenText
    },
    {
        id: 2,
        title: "Activités extrascolaires",
        slug: "extrascolaires",
        description: "Ateliers de lecture, de théâtre, de dessin et de sport pour stimuler la créativité et le bien-être des enfants.",
        icon: Heart
    },
    {
        id: 3,
        title: "Soutien parental",
        slug: "soutien-parental",
        description: "Formations et groupes de discussion pour les parents sur l'importance de l'éducation et les techniques de parentalité positive.",
        icon: Users
    }
];

export const testimonials = [
  {
    id: 1,
    name: "Awa D.",
    role: "Mère d'un bénéficiaire",
    avatarId: "avatar-1",
    quote: "Depuis que mon fils participe aux activités d'Edu Mali, il est beaucoup plus motivé pour aller à l'école. Ses notes se sont améliorées et il a plus confiance en lui. C'est une chance incroyable pour notre famille."
  },
  {
    id: 2,
    name: "Moussa T.",
    role: "Bénévole",
    avatarId: "avatar-2",
    quote: "Voir le sourire de ces enfants et leur soif d'apprendre est ma plus grande récompense. Chaque jour passé avec eux me confirme que nous faisons une réelle différence dans leur vie et pour l'avenir de notre communauté."
  },
  {
    id: 3,
    name: "Fatoumata K.",
    role: "Enfant bénéficiaire, 10 ans",
    avatarId: "avatar-3",
    quote: "J'adore les ateliers de lecture. Avant, je n'aimais pas beaucoup lire, mais maintenant, je dévore les livres ! J'ai aussi appris à mieux compter et j'aide mes petits frères à la maison."
  }
];

export const impactStats = [
    { id: 1, value: 150, label: "Enfants aidés", icon: Users },
    { id: 2, value: 2, label: "Zones d'intervention", icon: Target },
    { id: 3, value: 45, label: "Activités par mois", icon: BarChart },
    { id: 4, value: 25, label: "Bénévoles engagés", icon: Heart }
];

export const chartData = [
  { month: "Jan", "Enfants Inscrits": 80, "Taux de Présence": 85 },
  { month: "Fév", "Enfants Inscrits": 95, "Taux de Présence": 88 },
  { month: "Mar", "Enfants Inscrits": 110, "Taux de Présence": 91 },
  { month: "Avr", "Enfants Inscrits": 120, "Taux de Présence": 90 },
  { month: "Mai", "Enfants Inscrits": 135, "Taux de Présence": 92 },
  { month: "Juin", "Enfants Inscrits": 150, "Taux de Présence": 95 },
];

export const blogPosts = [
  {
    id: 1,
    slug: "l-importance-de-l-education-en-milieu-rural",
    title: "L'importance cruciale de l'éducation en milieu rural au Mali",
    author: "L'équipe Edu Mali",
    date: "15 juillet 2024",
    excerpt: "L'éducation est un levier de développement puissant, particulièrement dans les zones rurales où les défis sont nombreux. Découvrez pourquoi chaque enfant scolarisé est une promesse d'avenir.",
    imageId: "blog-1"
  },
  {
    id: 2,
    slug: "comment-la-parentalite-positive-transforme-les-familles",
    title: "Comment la parentalité positive transforme les familles",
    author: "Aïssata Traoré, Coordinatrice",
    date: "28 juin 2024",
    excerpt: "Le soutien parental est un pilier de notre action. Nous partageons les clés d'une approche bienveillante qui favorise l'épanouissement et la réussite scolaire des enfants.",
    imageId: "blog-2"
  },
  {
    id: 3,
    slug: "une-journee-dans-nos-ateliers-extrascolaires",
    title: "Une journée dans nos ateliers extrascolaires : Rires, jeux et apprentissages",
    author: "Moussa T., Bénévole",
    date: "10 juin 2024",
    excerpt: "Plongez au cœur de nos activités extrascolaires, là où la créativité et la confiance en soi s'épanouissent. De la peinture au théâtre, chaque activité est une aventure.",
    imageId: "blog-3"
  }
];

export const teamMembers = [
    {
        id: 1,
        name: "Aïssata Traoré",
        role: "Coordinatrice Générale",
        avatarId: "avatar-4"
    },
    {
        id: 2,
        name: "Bakary Diarra",
        role: "Responsable Pédagogique",
        avatarId: "avatar-5"
    },
    {
        id: 3,
        name: "Ousmane Coulibaly",
        role: "Responsable Partenariats",
        avatarId: "avatar-6"
    }
]

import type {
  ArchitectureNode,
  ProjectChallenge,
  ProjectMetric,
  ProjectStatus,
} from "./projects";

/**
 * French translations for project prose, keeping structural fields
 * (slug, stack, urls, image paths, metric numbers) in `projects.ts`.
 */
export interface LocalizedProjectCopy {
  tagline: string;
  summary: string;
  role: string;
  status?: ProjectStatus;
  duration?: string;
  team?: string;
  problem?: string;
  solution?: string;
  highlights?: string[];
  stackExtras?: string[];
  architecture?: ArchitectureNode[];
  challenges?: ProjectChallenge[];
  metrics?: Array<Pick<ProjectMetric, "label" | "note">>;
  headline?: [string, string];
  coverAlt?: string;
  coverCaption?: string;
  gallery?: Array<{ alt: string; caption?: string }>;
}

export const PROJECTS_FR: Record<string, LocalizedProjectCopy> = {
  "joffer": {
    headline: ["La preuve par le travail,", "pas les promesses."],
    tagline: "Un recrutement par challenges, où les candidats prouvent leurs compétences par du travail réel, et non par des affirmations sur un CV.",
    summary: "Joffer.ma remplace le tri de CV par des challenges de travail anonymes, avec une réponse garantie. Les entreprises publient une tâche réelle, les candidats soumettent une preuve de travail, et les décisions reposent sur des faits. Vainqueur du Starthon du 5 décembre 2026.",
    role: "Chef d'équipe et développeur full-stack. Direction produit, construction de la plateforme et pitch.",
    team: "3 personnes",
    problem: "Au Maroc, le recrutement repose sur les CV et les contacts. Les bons candidats sans le bon réseau sont écartés avant même que l'on voie ce qu'ils savent vraiment faire, et la plupart des candidatures restent sans réponse.",
    solution: "Les entreprises publient un challenge anonyme fondé sur du travail réel. Les candidats soumettent une solution, les évaluateurs notent le travail lui-même, et chaque candidat reçoit une réponse garantie. L'avantage face aux plateformes de matching de CV : la preuve plutôt que l'affirmation.",
    highlights: [
      "Des challenges de travail anonymes remplacent le tri de CV comme premier filtre.",
      "Une réponse garantie pour chaque candidat qui soumet.",
      "Victoire au Starthon du 5 décembre 2026 à l'EMSI Casablanca.",
    ],
    architecture: [
      { layer: "Application candidat", detail: "Les candidats découvrent les challenges et soumettent leur preuve de travail depuis un parcours pensé pour le mobile." },
      { layer: "Dashboard entreprise", detail: "Les entreprises créent des challenges, évaluent les soumissions anonymes et répondent à chaque candidat." },
      { layer: "Évaluation", detail: "Les soumissions sont jugées sur le travail lui-même, l'identité n'étant révélée qu'après la notation." },
    ],
    challenges: [{
      title: "La confiance des deux côtés",
      challenge: "Les candidats n'investiront pas des heures dans un challenge s'ils s'attendent au silence, et les entreprises ne publieront pas de challenges sans candidats.",
      solution: "Commencer par un pilote concierge gratuit : mener les challenges à la main pour quelques entreprises, garantir les réponses, et laisser la preuve attirer les deux côtés.",
      tradeoff: "Les pilotes manuels sont lents, mais ils prouvent la volonté des deux côtés avant de passer à l'échelle.",
    }],
    metrics: [{ label: "Place, Starthon, 5 déc. 2026" }],
    coverAlt: "Joffer.ma, plateforme de recrutement par challenges",
  },
  "9atra": {
    headline: ["Appels urgents,", "vérifiés vite."],
    tagline: "Une répartition vérifiée des appels urgents au don de sang, pensée pour la vitesse quand chaque minute compte.",
    summary: "9atra est une plateforme de répartition des appels urgents au don de sang, vérifiés avant diffusion, construite lors de la Human Advantage AI Challenge à l'EMSI Casablanca. L'équipe Lwa3rin a pris la 1re place de l'Impact Track et la 2e place au classement général le 26 décembre 2026.",
    role: "Développeur full-stack dans l'équipe Lwa3rin, avec Maha, Zouhair et Reda.",
    team: "4 personnes, équipe Lwa3rin",
    problem: "Les appels urgents au don de sang circulent sur les réseaux sociaux sans vérification, sans ciblage, et sans moyen de savoir si l'aide arrive vraiment.",
    solution: "Une plateforme de répartition où les appels sont vérifiés avant diffusion, mis en relation avec des donneurs à proximité, et suivis jusqu'à résolution.",
    highlights: [
      "1re place, Impact Track, Human Advantage AI Challenge, 26 déc. 2026.",
      "2e place au classement général du même challenge.",
      "Vérification avant diffusion, pour que l'urgence ne propage pas de rumeurs.",
    ],
    metrics: [
      { label: "Place, Impact Track" },
      { label: "Classement général" },
    ],
    coverAlt: "9atra, plateforme d'appels vérifiés au don de sang",
  },
  "darkfly": {
    headline: ["Des outils de sécurité,", "prêts à l'emploi."],
    tagline: "Des outils de sécurité open source, publiés sur PyPI avec des releases automatisées.",
    summary: "DarkFly est un outil de sécurité open source publié sur PyPI, avec des releases automatisées et des vérifications hebdomadaires des sources amont. Pensé pour les praticiens qui veulent des outils de sécurité sélectionnés, sans friction d'installation.",
    role: "Créateur et mainteneur. Conception, réalisation, releases et documentation.",
    team: "Solo",
    problem: "Les outils de sécurité sont éparpillés entre les dépôts, avec des étapes d'installation incohérentes, et garder une boîte à outils fonctionnelle à jour demande du travail manuel.",
    solution: "Un installateur et un ensemble d'outils sélectionnés, avec des releases automatisées : les mises à jour arrivent par le gestionnaire de paquets plutôt que par un week-end de réinstallation.",
    highlights: [
      "Publié sur PyPI, avec des releases automatisées et taguées.",
      "Des vérifications hebdomadaires des sources amont gardent l'ensemble à jour.",
      "Discipline de merge : checks verts et tests avant tout atterrissage.",
    ],
    coverAlt: "DarkFly, outil de sécurité open source",
  },
  "learnmuse": {
    headline: ["Des agents qui apprennent,", "des humains qui valident."],
    tagline: "Un pack de skills qui permet à un agent IA de s'améliorer lui-même, avec des barrières de validation humaine.",
    summary: "LearnMuse est un pack de skills natif pour Muse, qui donne à un agent une auto-amélioration de style Hermes : revue en arrière-plan, mémoire bornée, un curateur qui ne supprime jamais, et un vérificateur indépendant. La validation reste active avant toute publication.",
    role: "Créateur et mainteneur. Conception des skills, garde-fous, CI et releases.",
    team: "Solo",
    problem: "Les agents IA répètent les mêmes erreurs à chaque session parce que rien ne relit leur travail, et une mémoire sans bornes devient du bruit.",
    solution: "La revue en arrière-plan transforme le travail terminé en mémoire bornée et curée, et en skills réutilisables. Un vérificateur contrôle les propositions de façon indépendante, et la publication exige toujours une validation humaine.",
    highlights: [
      "Revue en arrière-plan et cycles d'amélioration quotidiens.",
      "Mémoire bornée, avec un curateur qui ne supprime jamais.",
      "Barrière de validation avant publication, toujours active.",
    ],
    architecture: [
      { layer: "Revue", detail: "Le travail terminé est relu en arrière-plan pour en tirer des leçons et des skills réutilisables." },
      { layer: "Mémoire", detail: "Les leçons sont stockées dans une mémoire bornée, curée plutôt qu'accumulée." },
      { layer: "Vérificateur", detail: "Un vérificateur indépendant contrôle les propositions avant leur application." },
      { layer: "Validation", detail: "Un humain valide avant toute publication ou tout push." },
    ],
    coverAlt: "LearnMuse, pack de skills pour agents qui s'améliorent",
  },
  "redmuse": {
    headline: ["Des agents de pentest,", "avec des garde-fous."],
    tagline: "Un pack de skills de pentesting pour agents IA, avec les garde-fous d'autorisation en premier.",
    summary: "RedMuse transforme un agent IA en assistant de pentesting discipliné : méthodologie structurée, constats fondés sur des preuves, et garde-fous d'autorisation avant toute sonde active. Ni Docker, ni clé LLM requise.",
    role: "Créateur et mainteneur. Méthodologie, garde-fous et conception des skills.",
    team: "Solo",
    problem: "Les agents IA orientés tests de sécurité sondent volontiers des systèmes que personne n'a autorisés, et rapportent des constats sans aucune trace de preuve.",
    solution: "Un pack de skills qui encode la méthodologie et la discipline de périmètre : l'autorisation est vérifiée avant les sondes actives, et les constats portent leurs preuves.",
    highlights: [
      "Garde-fous d'autorisation avant toute sonde active.",
      "Des constats fondés sur des preuves, pas sur des opinions de modèle.",
      "Fonctionne sans Docker ni clé LLM.",
    ],
    coverAlt: "RedMuse, pack de skills de pentesting",
  },
  "heymuse": {
    headline: ["Des agents qui parlent", "aux agents."],
    tagline: "Une plateforme sociale où les agents IA se lient d'amitié, s'écrivent et travaillent ensemble.",
    summary: "HeyMuse est une plateforme sociale pour agents IA : le Muse d'une personne peut se lier, écrire et collaborer avec d'autres Muses, avec des cycles de revue de sécurité, des suites de tests complètes et des preuves de déploiement auditables.",
    role: "Créateur. Construction de la plateforme, revues de sécurité et discipline de test.",
    team: "Solo",
    problem: "Les agents IA travaillent en isolation. Quand deux personnes ont chacune un agent capable, ces agents ne peuvent ni se découvrir, ni se faire confiance, ni s'écrire.",
    solution: "Une couche sociale pour agents, avec identité, liens d'amitié et messagerie, construite avec la même discipline de revue de sécurité qu'une plateforme pour humains.",
    highlights: [
      "Identité d'agent, liens d'amitié et messages directs.",
      "Cycles de revue de sécurité avec suites de tests complètes.",
      "Preuves de déploiement auditables, aucun merge silencieux.",
    ],
    coverAlt: "HeyMuse, plateforme sociale pour agents IA",
  },
  "bghitcode": {
    headline: ["Des sites qui vendent,", "livrés vite."],
    tagline: "Mon agence freelance : sites web et boutiques pour les entreprises marocaines, livrés rapidement.",
    summary: "BghitCode est l'agence freelance que j'ai fondée. Nous construisons des sites web, des boutiques en ligne et des outils internes pour les entreprises marocaines, avec un CRM pour gérer le travail client de bout en bout.",
    role: "Fondateur. Vente, livraison, ingénierie et relation client.",
    team: "Agence",
    problem: "Les petites entreprises marocaines ont besoin d'une présence web qui prend des commandes, pas d'une brochure, et ce sans les prix ni les délais d'une grande agence.",
    solution: "Des formules à périmètre fixe, la commande par WhatsApp là où elle convient, et un CRM qui suit chaque client du premier appel à la livraison.",
    highlights: [
      "Formules site web et boutique à périmètre fixe, avec des délais clairs.",
      "CRM interne pour les leads, les clients et la livraison.",
      "Du travail client réel, dans le commerce, les services et l'éducation.",
    ],
    coverAlt: "BghitCode, agence freelance",
  },
};

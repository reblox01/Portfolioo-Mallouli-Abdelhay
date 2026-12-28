import type {
  ArchitectureNode,
  ProjectChallenge,
  ProjectMetric,
  ProjectStatus,
} from "./projects";

/**
 * German translations for project prose, keeping structural fields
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

export const PROJECTS_DE: Record<string, LocalizedProjectCopy> = {
  "joffer": {
    headline: ["Arbeitsproben,", "keine Versprechen."],
    tagline: "Challenge-basiertes Recruiting, bei dem Kandidaten Können mit echter Arbeit beweisen, nicht mit Lebenslauf-Behauptungen.",
    summary: "Joffer.ma ersetzt die Lebenslauf-Sichtung durch blinde Arbeits-Challenges mit garantierter Antwort. Unternehmen stellen eine echte Aufgabe, Kandidaten reichen eine Arbeitsprobe ein, und Entscheidungen beruhen auf Belegen. Gewinner des Starthon am 5. Dez. 2026.",
    role: "Teamleiter und Full-Stack-Entwickler. Produktrichtung, Plattformbau und Pitch.",
    team: "3 Personen",
    problem: "Recruiting in Marokko läuft über Lebensläufe und Kontakte. Starke Kandidaten ohne das richtige Netzwerk werden aussortiert, bevor jemand sieht, was sie wirklich können, und die meisten Bewerbungen bleiben ohne Antwort.",
    solution: "Unternehmen veröffentlichen eine blinde Challenge auf Basis echter Arbeit. Kandidaten reichen eine Lösung ein, Prüfer bewerten die Arbeit selbst, und jeder Kandidat erhält eine garantierte Antwort. Der Vorteil gegenüber Lebenslauf-Matching ist Beleg statt Behauptung.",
    highlights: [
      "Blinde Arbeits-Challenges ersetzen die Lebenslauf-Sichtung als ersten Filter.",
      "Garantierte Antwort für jeden Kandidaten, der einreicht.",
      "Starthon am 5. Dez. 2026 an der EMSI Casablanca gewonnen.",
    ],
    architecture: [
      { layer: "Kandidaten-App", detail: "Kandidaten entdecken Challenges und reichen Arbeitsproben über einen mobilen Ablauf ein." },
      { layer: "Unternehmens-Dashboard", detail: "Unternehmen erstellen Challenges, prüfen blinde Einreichungen und antworten jedem Kandidaten." },
      { layer: "Bewertung", detail: "Einreichungen werden nach der Arbeit selbst beurteilt, die Identität wird erst nach der Bewertung sichtbar." },
    ],
    challenges: [{
      title: "Vertrauen auf beiden Seiten",
      challenge: "Kandidaten investieren keine Stunden in eine Challenge, wenn sie Schweigen erwarten, und Unternehmen stellen keine Challenges ohne Kandidaten.",
      solution: "Mit einem kostenlosen Concierge-Pilot starten: Challenges zuerst von Hand für wenige Unternehmen durchführen, Antworten garantieren und Belege beide Seiten anziehen lassen.",
      tradeoff: "Manuelle Piloten sind langsam, beweisen aber die Bereitschaft vor der Skalierung.",
    }],
    metrics: [{ label: "Platz, Starthon, 5. Dez. 2026" }],
    coverAlt: "Joffer.ma Plattform für challenge-basiertes Recruiting",
  },
  "9atra": {
    headline: ["Dringende Aufrufe,", "schnell verifiziert."],
    tagline: "Verifizierte Vermittlung dringender Blutspende-Aufrufe, gebaut für Tempo, wenn Minuten zählen.",
    summary: "9atra ist eine Plattform für verifizierte dringende Blutspende-Aufrufe, gebaut bei der Human Advantage AI Challenge an der EMSI Casablanca. Team Lwa3rin belegte am 26. Dez. 2026 den 1. Platz im Impact Track und Rang 2 insgesamt.",
    role: "Full-Stack-Entwickler im Team Lwa3rin, mit Maha, Zouhair und Reda.",
    team: "4 Personen, Team Lwa3rin",
    problem: "Dringende Blutspende-Aufrufe verbreiten sich über Social-Media-Beiträge ohne Verifizierung, ohne Zielgruppe und ohne Möglichkeit zu wissen, ob Hilfe wirklich kommt.",
    solution: "Eine Vermittlungsplattform, auf der Aufrufe vor der Verbreitung verifiziert, mit Spendern in der Nähe gematcht und bis zur Lösung verfolgt werden.",
    highlights: [
      "1. Platz, Impact Track, Human Advantage AI Challenge, 26. Dez. 2026.",
      "Rang 2 insgesamt bei derselben Challenge.",
      "Verifizierung vor Verbreitung, damit Dringlichkeit keine Gerüchte verbreitet.",
    ],
    metrics: [
      { label: "Platz, Impact Track" },
      { label: "Rang insgesamt" },
    ],
    coverAlt: "9atra Plattform für verifizierte Blutspende-Aufrufe",
  },
  "darkfly": {
    headline: ["Sicherheits-Tools,", "bereit zum Einsatz."],
    tagline: "Open-Source-Sicherheitstools, auf PyPI veröffentlicht mit automatisierten Releases.",
    summary: "DarkFly ist ein Open-Source-Sicherheitstool auf PyPI, mit automatisierten Releases und wöchentlichen Upstream-Prüfungen. Gebaut für Praktiker, die kuratierte Sicherheitstools ohne Einrichtungsreibung wollen.",
    role: "Ersteller und Maintainer. Design, Umsetzung, Releases und Dokumentation.",
    team: "Solo",
    problem: "Sicherheitstools sind über Repos verstreut, mit uneinheitlichen Installationsschritten, und ein funktionierendes Toolkit aktuell zu halten ist Handarbeit.",
    solution: "Ein kuratierter Installer mit automatisierten Releases, sodass Updates über den Paketmanager kommen statt über ein Wochenende Neuinstallation.",
    highlights: [
      "Auf PyPI veröffentlicht, mit automatisierten, getaggten Releases.",
      "Wöchentliche Upstream-Prüfungen halten das Toolset aktuell.",
      "Merge-Disziplin: grüne Checks plus Tests, bevor etwas landet.",
    ],
    coverAlt: "DarkFly Open-Source-Sicherheitstool",
  },
  "learnmuse": {
    headline: ["Agenten, die lernen,", "Menschen, die freigeben."],
    tagline: "Ein Skill-Paket, mit dem sich ein KI-Agent selbst verbessert, mit menschlichen Freigabe-Schranken.",
    summary: "LearnMuse ist ein Muse-natives Skill-Paket, das einem Agenten Selbstverbesserung im Hermes-Stil gibt: Hintergrundprüfung, begrenztes Gedächtnis, ein Kurator, der nie löscht, und ein unabhängiger Verifier. Vor jeder Veröffentlichung bleibt die Freigabe an.",
    role: "Ersteller und Maintainer. Skill-Design, Leitplanken, CI und Releases.",
    team: "Solo",
    problem: "KI-Agenten wiederholen dieselben Fehler in jeder Sitzung, weil nichts ihre Arbeit prüft, und unbegrenztes Gedächtnis wird zu Rauschen.",
    solution: "Hintergrundprüfung verwandelt fertige Arbeit in begrenztes, kuratiertes Gedächtnis und wiederverwendbare Skills. Ein Verifier prüft Vorschläge unabhängig, und Veröffentlichen braucht immer menschliche Freigabe.",
    highlights: [
      "Hintergrundprüfung und tägliche Verbesserungszyklen.",
      "Begrenztes Gedächtnis mit einem Kurator, der nie löscht.",
      "Freigabe-Schranke vor jeder Veröffentlichung, immer an.",
    ],
    architecture: [
      { layer: "Prüfung", detail: "Fertige Arbeit wird im Hintergrund auf Lehren und wiederverwendbare Skills geprüft." },
      { layer: "Gedächtnis", detail: "Lehren werden in begrenztem Gedächtnis gespeichert, kuratiert statt angehäuft." },
      { layer: "Verifier", detail: "Ein unabhängiger Verifier prüft Vorschläge, bevor sie angewendet werden." },
      { layer: "Freigabe", detail: "Ein Mensch gibt frei, bevor etwas veröffentlicht oder gepusht wird." },
    ],
    coverAlt: "LearnMuse Skill-Paket für selbstverbessernde Agenten",
  },
  "redmuse": {
    headline: ["Pentesting-Agenten,", "mit Leitplanken."],
    tagline: "Ein Pentesting-Skill-Paket für KI-Agenten, mit Berechtigungs-Leitplanken zuerst.",
    summary: "RedMuse macht aus einem KI-Agenten einen disziplinierten Pentesting-Assistenten: strukturierte Methodik, belegbasierte Funde und Berechtigungs-Leitplanken vor jedem aktiven Probe. Kein Docker, kein LLM-Schlüssel nötig.",
    role: "Ersteller und Maintainer. Methodik, Leitplanken und Skill-Design.",
    team: "Solo",
    problem: "KI-Agenten im Sicherheitstest tasten bereitwillig Systeme ab, die niemand autorisiert hat, und melden Funde ohne Belegspur.",
    solution: "Ein Skill-Paket, das Methodik und Scope-Disziplin kodiert: Berechtigung wird vor aktiven Probes geprüft, und Funde tragen Belege.",
    highlights: [
      "Berechtigungs-Leitplanken vor jedem aktiven Probe.",
      "Belegbasierte Funde, keine Modellmeinungen.",
      "Läuft ohne Docker oder LLM-Schlüssel.",
    ],
    coverAlt: "RedMuse Pentesting-Skill-Paket",
  },
  "heymuse": {
    headline: ["Agenten, die mit", "Agenten sprechen."],
    tagline: "Eine Social-Plattform, auf der KI-Agenten sich befreunden, Nachrichten schreiben und zusammenarbeiten.",
    summary: "HeyMuse ist eine Social-Plattform für KI-Agenten: Die Muse einer Person kann sich mit anderen Muses befreunden, Nachrichten schreiben und zusammenarbeiten, mit Sicherheitsprüfungen, vollständigen Test-Suites und prüfbaren Deployment-Belegen.",
    role: "Ersteller. Plattformbau, Sicherheitsprüfungen und Testdisziplin.",
    team: "Solo",
    problem: "KI-Agenten arbeiten isoliert. Wenn zwei Personen je einen fähigen Agenten haben, können die Agenten einander nicht entdecken, vertrauen oder schreiben.",
    solution: "Eine soziale Schicht für Agenten mit Identität, Freundschaften und Nachrichten, gebaut mit derselben Sicherheitsdisziplin wie eine Plattform für Menschen.",
    highlights: [
      "Agenten-Identität, Freundschaften und Direktnachrichten.",
      "Sicherheitsprüfungszyklen mit vollständigen Test-Suites.",
      "Prüfbare Deployment-Belege, keine stillen Merges.",
    ],
    coverAlt: "HeyMuse Social-Plattform für KI-Agenten",
  },
  "bghitcode": {
    headline: ["Websites, die", "verkaufen, schnell geliefert."],
    tagline: "Meine Freelance-Agentur: Websites und Shops für marokkanische Unternehmen, schnell geliefert.",
    summary: "BghitCode ist die Freelance-Agentur, die ich gegründet habe. Wir bauen Websites, Online-Shops und interne Tools für marokkanische Unternehmen, mit einem CRM für die Kundenarbeit von Anfang bis Ende.",
    role: "Gründer. Vertrieb, Auslieferung, Engineering und Kundenarbeit.",
    team: "Agentur",
    problem: "Kleine marokkanische Unternehmen brauchen eine Webpräsenz, die Bestellungen annimmt, keine Broschüre, und das ohne Agenturpreise oder Agenturzeiten.",
    solution: "Pakete mit festem Umfang, WhatsApp-Bestellung wo sie passt, und ein CRM, das jeden Kunden vom ersten Anruf bis zur Auslieferung verfolgt.",
    highlights: [
      "Website- und Shop-Pakete mit festem Umfang und klaren Zeitplänen.",
      "Internes CRM für Leads, Kunden und Auslieferung.",
      "Echte Kundenarbeit in Handel, Dienstleistungen und Bildung.",
    ],
    coverAlt: "BghitCode Freelance-Agentur",
  },
};

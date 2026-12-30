import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { localeAlternates, localisedPath, routing } from "@/i18n/routing";
import { SITE } from "@/data/content";
import { getPublicPageSeo, getPublicProfile } from "@/lib/content-db";
import { LANGUAGES } from "@/data/career";
import { SmoothScroll } from "@/components/providers/SmoothScroll";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

/** Keep the original lettering on the name marks and project artwork. */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500"],
  preload: false,
  subsets: ["latin"],
  display: "swap",
});

/** OG `locale` wants a full language_TERRITORY tag, not a bare code. */
const OG_LOCALE: Record<string, string> = {
  en: "en_US",
  fr: "fr_MA",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const [profile, seo] = await Promise.all([
    getPublicProfile(locale),
    getPublicPageSeo("/", locale),
  ]);

  const title = seo?.title || `${profile.name} - ${profile.role}`;
  const description = seo?.description || t("description");

  const keywords = [
    t("role"), "Sohail Koutari", "Casablanca", "Cybersecurity", "OWASP",
    "AI Agents", "MCP", "RAG", "React", "Next.js", "TypeScript", "Python",
  ];

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || profile.siteUrl || SITE.url;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s - ${profile.siteName}`,
    },
    description,
    keywords,
    authors: [{ name: profile.name, url: siteUrl }],
    creator: profile.name,
    publisher: profile.name,
    category: "technology",
    alternates: localeAlternates("", locale),
    openGraph: {
      title,
      description,
      url: localisedPath("", locale),
      siteName: profile.siteName,
      type: "website",
      locale: OG_LOCALE[locale] ?? OG_LOCALE.en,
      images: [
        {
          url: "/" + locale + "/opengraph-image",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/" + locale + "/opengraph-image"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

/**
 * Builds multi-entity JSON-LD structured data localized for the active locale.
 */
function buildStructuredData({
  name,
  role,
  description,
  email,
  siteUrl,
  location,
  sameAs,
}: {
  name: string;
  role: string;
  description: string;
  email: string;
  siteUrl: string;
  location: string;
  sameAs: string[];
}) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name,
      jobTitle: role,
      description,
      email: `mailto:${email}`,
      url: siteUrl,
      address: {
        "@type": "PostalAddress",
        addressLocality: location.split(",")[0] || "Casablanca",
        addressCountry: "Morocco",
      },
      sameAs,
      knowsAbout: [
        "Cybersecurity", "Application Security", "OWASP", "Pentesting",
        "Secure AI Agent Systems", "MCP Connectors", "RAG",
        "Full Stack Web Development",
        "React.js",
        "Next.js",
        "Node.js",
        "Python",
        "TypeScript",
      ],
      knowsLanguage: LANGUAGES.map((language) => language.name),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: `${name} - ${role}`,
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
      inLanguage: ["en", "fr"],
    },
  ];
}

export const viewport: Viewport = {
  colorScheme: "light dark",
  /*
   * Matches --color-canvas so mobile browser chrome blends with the page.
   * This read #f8fafc — a cool slate from an earlier palette — against a warm
   * bone canvas, which is exactly the seam the comment claims it prevents.
   */
  themeColor: "#f0efec",
};

/**
 * Pre-render both locales at build time rather than on first request.
 */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  /* An unsupported segment 404s rather than silently rendering English at a
     URL that implies another language. */
  if (!hasLocale(routing.locales, locale)) notFound();

  /* Enables static rendering — without it, anything reading a translation
     opts the whole route into dynamic rendering. */
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "nav" });
  const tMeta = await getTranslations({ locale, namespace: "meta" });
  const { nav, common, career, journey, certifications, projects, caseStudy } = await getMessages();
  const profile = await getPublicProfile(locale);
  const structuredData = buildStructuredData({
    name: profile.name,
    role: profile.role,
    description: tMeta("description"),
    email: profile.contact.email,
    siteUrl: profile.siteUrl || SITE.url,
    location: profile.location,
    sameAs: [profile.contact.github, profile.contact.linkedin],
  });

  return (
    <html
      lang={locale}
      className={`${manrope.variable} ${plexMono.variable} ${inter.variable} h-full`}
      suppressHydrationWarning
    >
      {/*
       * `suppressHydrationWarning` covers attributes that browser extensions
       * inject into <body> before React hydrates — ColorZilla's
       * `cz-shortcut-listen`, password managers, and similar. Those are
       * outside our control and produce a mismatch on every load.
       *
       * Scoped to this one element and to attributes only: it does not
       * suppress mismatched children, so a real content mismatch anywhere in
       * the tree still surfaces normally.
       */}
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('sohail-theme');if(t==='dark'||t==='light'){document.documentElement.dataset.theme=t}else if(matchMedia('(prefers-color-scheme: dark)').matches){document.documentElement.dataset.theme='dark'}}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          /* Serialised from structured literals we control — no untrusted input. */
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          {t("skipToContent")}
        </a>

        <NextIntlClientProvider messages={{ nav, common, career, journey, certifications, projects, caseStudy }}>
          <SmoothScroll />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

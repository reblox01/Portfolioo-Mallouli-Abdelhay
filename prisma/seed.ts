import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { PROJECTS } from "../src/data/projects";
import { PROJECTS_FR } from "../src/data/projects-fr";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from "../src/data/career";
import { SKILL_GROUPS, SKILLS } from "../src/data/skills";
import { SITE } from "../src/data/content";
import en from "../src/messages/en.json";
import fr from "../src/messages/fr.json";

/**
 * Seeds Sohail's real content into a fresh database.
 * Each table is only seeded when empty, so re-running the seed after
 * admin deletions never resurrects deleted records.
 */
const url = process.env.DIRECT_URL ?? process.env.DATABASE_URL;
if (!url) throw new Error("Set DATABASE_URL or DIRECT_URL before seeding.");

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: url }),
});

async function main() {
  if ((await prisma.project.count()) === 0) {
    for (const [index, project] of PROJECTS.entries()) {
      const tr = PROJECTS_FR[project.slug];
      await prisma.project.create({
        data: {
          slug: project.slug,
          title: project.title,
          taglineEn: project.tagline,
          taglineFr: tr?.tagline ?? "",
          summaryEn: project.summary,
          summaryFr: tr?.summary ?? "",
          roleEn: project.role,
          roleFr: tr?.role ?? "",
          year: project.year,
          status: project.status ?? "Live",
          categories: project.categories,
          stack: project.stack,
          stackExtras: project.stackExtras ?? [],
          highlightsEn: project.highlights ?? [],
          highlightsFr: tr?.highlights ?? [],
          problemEn: project.problem ?? null,
          problemFr: tr?.problem ?? null,
          solutionEn: project.solution ?? null,
          solutionFr: tr?.solution ?? null,
          coverSrc: project.cover?.src ?? null,
          coverAltEn: project.cover?.alt ?? "",
          coverAltFr: tr?.coverAlt ?? "",
          accent: project.poster?.accent ?? "#00d4ff",
          headlineEn: project.poster?.headline ?? [],
          headlineFr: tr?.headline ?? [],
          liveUrl: project.links?.live ?? null,
          sourceUrl: project.links?.source ?? null,
          displayUrl: project.url ?? null,
          team: project.team ?? null,
          featured: Boolean(project.featured),
          published: true,
          sortOrder: index,
        },
      });
    }
    console.log(`Seeded ${PROJECTS.length} projects`);
  }

  if ((await prisma.education.count()) === 0) {
    for (const entry of EDUCATION) {
      const copyEn = en.career.education[entry.id];
      const copyFr = fr.career.education[entry.id];
      await prisma.education.create({
        data: {
          key: entry.id, school: entry.school, location: entry.location,
          startDate: new Date(entry.startDate), endDate: new Date(entry.endDate),
          programmeEn: copyEn.programme, programmeFr: copyFr.programme,
          periodEn: copyEn.period, periodFr: copyFr.period,
          detailEn: copyEn.detail, detailFr: copyFr.detail,
          detailsEn: copyEn.details, detailsFr: copyFr.details,
          tech: entry.tech ?? [], published: true, sortOrder: entry.order,
        },
      });
    }
    console.log(`Seeded ${EDUCATION.length} education entries`);
  }

  if ((await prisma.experience.count()) === 0) {
    for (const entry of EXPERIENCE) {
      const copyEn = en.career.experience[entry.id];
      const copyFr = fr.career.experience[entry.id];
      await prisma.experience.create({
        data: {
          key: entry.id, company: entry.company,
          employmentType: entry.employmentType, location: entry.location,
          startDate: entry.startDate ? new Date(entry.startDate) : null,
          endDate: entry.endDate ? new Date(entry.endDate) : null,
          roleEn: copyEn.role, roleFr: copyFr.role,
          periodEn: copyEn.period, periodFr: copyFr.period,
          summaryEn: copyEn.summary, summaryFr: copyFr.summary,
          achievementsEn: copyEn.achievements, achievementsFr: copyFr.achievements,
          headingsEn: copyEn.headings, headingsFr: copyFr.headings,
          published: true, sortOrder: entry.order,
        },
      });
    }
    console.log(`Seeded ${EXPERIENCE.length} experience entries`);
  }

  if ((await prisma.certification.count()) === 0) {
    for (const [index, cert] of CERTIFICATIONS.entries()) {
      await prisma.certification.create({
        data: { ...cert, href: cert.href ?? null, published: true, sortOrder: index },
      });
    }
    console.log(`Seeded ${CERTIFICATIONS.length} certifications`);
  }

  if ((await prisma.techstack.count()) === 0) {
    let order = 0;
    for (const group of SKILL_GROUPS) {
      for (const key of group.items) {
        await prisma.techstack.create({
          data: {
            key, label: SKILLS[key].label, group: group.id,
            published: true, sortOrder: order++,
          },
        });
      }
    }
    console.log(`Seeded ${order} techstack entries`);
  }

  if ((await prisma.contact.count()) === 0) {
    await prisma.contact.create({
      data: {
        email: SITE.email, github: SITE.github, linkedin: SITE.linkedin,
        location: SITE.location, resumeHref: SITE.resumeHref,
      },
    });
  }
  if ((await prisma.admin.count()) === 0) {
    await prisma.admin.create({
      data: {
        name: SITE.name, roleEn: en.meta.role, roleFr: fr.meta.role,
        bioEn: en.about.intro, bioFr: fr.about.intro,
        aboutParagraphsEn: en.about.paragraphs,
        aboutParagraphsFr: fr.about.paragraphs,
        location: SITE.location,
        avatarUrl: "/imgs/sohail-koutari.jpg",
      },
    });
  }
  if ((await prisma.siteSettings.count()) === 0) {
    await prisma.siteSettings.create({
      data: {
        siteName: SITE.name, siteUrl: SITE.url,
        availabilityEn: en.hero.availability, availabilityFr: fr.hero.availability,
        heroIntroEn: en.hero.intro, heroIntroFr: fr.hero.intro,
      },
    });
  }
  if ((await prisma.pageSEO.count()) === 0) {
    await prisma.pageSEO.createMany({
      data: [
        {
          path: "/", titleEn: `${SITE.name} - ${en.meta.role}`,
          titleFr: `${SITE.name} - ${fr.meta.role}`,
          descriptionEn: en.meta.description, descriptionFr: fr.meta.description,
        },
        {
          path: "/candidature", titleEn: en.candidature.metaTitle,
          titleFr: fr.candidature.metaTitle,
          descriptionEn: en.candidature.metaDescription,
          descriptionFr: fr.candidature.metaDescription,
        },
        {
          path: "/projects", titleEn: en.projects.metaTitle,
          titleFr: fr.projects.metaTitle,
          descriptionEn: en.projects.metaDescription,
          descriptionFr: fr.projects.metaDescription,
        },
      ],
    });
  }
  console.log("Seed complete");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

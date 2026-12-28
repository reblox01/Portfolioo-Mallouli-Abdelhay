import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { PROJECTS } from "../src/data/projects";
import { PROJECTS_DE } from "../src/data/projects-de";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from "../src/data/career";
import { SKILL_GROUPS, SKILLS } from "../src/data/skills";
import { SITE } from "../src/data/content";
import en from "../src/messages/en.json";
import de from "../src/messages/de.json";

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
      const tr = PROJECTS_DE[project.slug];
      await prisma.project.create({
        data: {
          slug: project.slug,
          title: project.title,
          taglineEn: project.tagline,
          taglineDe: tr?.tagline ?? "",
          summaryEn: project.summary,
          summaryDe: tr?.summary ?? "",
          roleEn: project.role,
          roleDe: tr?.role ?? "",
          year: project.year,
          status: project.status ?? "Live",
          categories: project.categories,
          stack: project.stack,
          stackExtras: project.stackExtras ?? [],
          highlightsEn: project.highlights ?? [],
          highlightsDe: tr?.highlights ?? [],
          problemEn: project.problem ?? null,
          problemDe: tr?.problem ?? null,
          solutionEn: project.solution ?? null,
          solutionDe: tr?.solution ?? null,
          coverSrc: project.cover?.src ?? null,
          coverAltEn: project.cover?.alt ?? "",
          coverAltDe: tr?.coverAlt ?? "",
          accent: project.poster?.accent ?? "#00d4ff",
          headlineEn: project.poster?.headline ?? [],
          headlineDe: tr?.headline ?? [],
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
    for (const [index, entry] of EDUCATION.entries()) {
      const copyEn = en.career.education[entry.id];
      const copyDe = de.career.education[entry.id];
      await prisma.education.create({
        data: {
          key: entry.id, school: entry.school, location: entry.location,
          startDate: new Date(entry.startDate), endDate: new Date(entry.endDate),
          programmeEn: copyEn.programme, programmeDe: copyDe.programme,
          periodEn: copyEn.period, periodDe: copyDe.period,
          detailEn: copyEn.detail, detailDe: copyDe.detail,
          detailsEn: copyEn.details, detailsDe: copyDe.details,
          tech: entry.tech ?? [], published: true, sortOrder: index,
        },
      });
    }
    console.log(`Seeded ${EDUCATION.length} education entries`);
  }

  if ((await prisma.experience.count()) === 0) {
    for (const [index, entry] of EXPERIENCE.entries()) {
      const copyEn = en.career.experience[entry.id];
      const copyDe = de.career.experience[entry.id];
      await prisma.experience.create({
        data: {
          key: entry.id, company: entry.company,
          employmentType: entry.employmentType, location: entry.location,
          startDate: new Date(entry.startDate),
          endDate: entry.endDate ? new Date(entry.endDate) : null,
          roleEn: copyEn.role, roleDe: copyDe.role,
          periodEn: copyEn.period, periodDe: copyDe.period,
          summaryEn: copyEn.summary, summaryDe: copyDe.summary,
          achievementsEn: copyEn.achievements, achievementsDe: copyDe.achievements,
          headingsEn: copyEn.headings, headingsDe: copyDe.headings,
          published: true, sortOrder: index,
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
        name: SITE.name, roleEn: en.meta.role, roleDe: de.meta.role,
        bioEn: en.about.intro, bioDe: de.about.intro, location: SITE.location,
        avatarUrl: "https://github.com/reblox01.png",
      },
    });
  }
  if ((await prisma.siteSettings.count()) === 0) {
    await prisma.siteSettings.create({
      data: {
        siteName: SITE.name, siteUrl: SITE.url,
        availabilityEn: en.hero.availability, availabilityDe: de.hero.availability,
      },
    });
  }
  if ((await prisma.pageSEO.count()) === 0) {
    await prisma.pageSEO.createMany({
      data: [
        {
          path: "/", titleEn: `${SITE.name} - ${en.meta.role}`,
          titleDe: `${SITE.name} - ${de.meta.role}`,
          descriptionEn: en.meta.description, descriptionDe: de.meta.description,
        },
        {
          path: "/projects", titleEn: en.projects.metaTitle,
          titleDe: de.projects.metaTitle,
          descriptionEn: en.projects.metaDescription,
          descriptionDe: de.projects.metaDescription,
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

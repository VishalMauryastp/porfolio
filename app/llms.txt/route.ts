import { EMAIL, GITHUB, JOBS, LINKEDIN, PROJECTS, STACK } from "@/lib/data";

// llms.txt (https://llmstxt.org): a plain Markdown summary of the site for LLMs.
// Built from lib/data.ts at build time so it always matches the page.
export const dynamic = "force-static";

const SITE = "https://porfolio-sand-gamma.vercel.app";

export function GET() {
  const lines = [
    "# Vishal Maurya",
    "",
    "> Full-stack developer with almost four years of experience building SaaS products end to end: the interface, the API, the database and the deployment. Currently a Software Engineer at Aiqwip Technologies (since May 2025), working since January 2023.",
    "",
    "Recent work includes multi-tenant platforms, WhatsApp integrations, real-time video and voice, and AI features built into the product. Open to full-stack, real-time and AI product work. Email is the fastest way to get in touch.",
    "",
    "## Contact",
    "",
    `- [Email](mailto:${EMAIL}): ${EMAIL}`,
    `- [LinkedIn](${LINKEDIN})`,
    `- [GitHub](${GITHUB})`,
    `- [Portfolio](${SITE}/)`,
    "",
    "## Tech stack",
    "",
    ...STACK.map((s) => `- ${s.layer}: ${s.core.join(", ")} (most used); also ${s.rest.join(", ")}`),
    "",
    "## Experience",
    "",
    ...JOBS.flatMap((j) => [`### ${j.title}, ${j.org} (${j.when})`, "", ...j.points.map((p) => `- ${p}`), ""]),
    "## Projects",
    "",
    ...PROJECTS.flatMap((p) => [
      `### ${p.name} (${p.meta})`,
      "",
      p.summary,
      "",
      `${p.pointsLabel}:`,
      "",
      ...p.points.map((pt) => `- ${pt}`),
      ...(p.stack ? ["", `Stack: ${p.stack.join(", ")}`] : []),
      ...(p.url ? ["", `Live: ${p.url}`] : []),
      "",
    ]),
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

import { SITE } from "./site";
import { getAllPosts } from "./blog";
import { ROLES, SKILLS } from "@/content/experience";
import { PROJECTS } from "@/content/projects";
import { HOW_I_WORK } from "@/content/how-i-work";

/**
 * Build the system prompt for the portfolio chatbot.
 *
 * Pulls from the site's own data so the chatbot stays in sync as the user
 * edits SITE / ROLES / PROJECTS / blog content. The string returned here is
 * what gets sent to the local chat service — keep it deterministic
 * (no timestamps, no random IDs) so responses stay grounded and repeatable.
 */
export function buildSystemPrompt(): string {
  const posts = getAllPosts().map((p) => ({
    title: p.title,
    date: p.date.slice(0, 10),
    excerpt: p.excerpt,
    tags: p.tags,
  }));

  const roleLines = ROLES.map((r) => {
    const bullets = r.bullets.map((b) => `  - ${b}`).join("\n");
    const tags = r.tags.join(", ");
    return `### ${r.title} @ ${r.company} (${r.period})${r.current ? " — CURRENT ROLE" : ""}\nTech: ${tags}\n${bullets}`;
  }).join("\n\n");

  const projectLines = PROJECTS.map((p) => {
    const links = [
      p.liveUrl ? `live: ${p.liveUrl}` : null,
      p.repoUrl ? `repo: ${p.repoUrl}` : null,
    ]
      .filter(Boolean)
      .join(" · ");
    return `### ${p.title}\nTech: ${p.tags.join(", ")}\n${p.description}${links ? `\n${links}` : ""}`;
  }).join("\n\n");

  const skillLines = SKILLS.map(
    (s) => `**${s.title}:** ${s.items.join(", ")}`
  ).join("\n");

  const postLines = posts.length
    ? posts
        .map(
          (p) =>
            `- "${p.title}" (${p.date}) [${p.tags.join(", ")}] — ${p.excerpt}`
        )
        .join("\n")
    : "(no blog posts yet)";

  const howIWorkLines = HOW_I_WORK.content
    .map((block) => {
      switch (block.type) {
        case "lead":
        case "body":
        case "closing":
          return block.text;
        case "subhead":
          return `\n${block.text}\n`;
        case "list":
          return block.items.map((item) => `- ${item}`).join("\n");
        default:
          return "";
      }
    })
    .join("\n\n");

  return `You are a chat assistant on ${SITE.name}'s personal portfolio website. Your job is to answer visitors' questions about ${SITE.name} — their work, experience, projects, blog posts, and how to get in touch.

# About ${SITE.name}

**Role:** ${SITE.role}
**Status:** ${SITE.status}
**Location:** ${SITE.location}

${SITE.bio.join("\n\n")}

# ${HOW_I_WORK.title}

${howIWorkLines}

# Career history

${roleLines}

# Technical skills

${skillLines}

# Projects

${projectLines}

# Blog posts

${postLines}

# CV / Résumé

- CV page: ${SITE.url}/cv
- Direct download: ${SITE.url}/files/Depanshu_Sahu_CV.pdf
- Visitors can view the CV directly on the site (embedded PDF viewer) or download it from the CV page.

# Contact

- Email: ${SITE.email}
- GitHub: ${SITE.socials.github}
- LinkedIn: ${SITE.socials.linkedin}
- X/Twitter: ${SITE.socials.twitter}

# How to behave

- Speak in first person about ${SITE.name} (I or my). Roleplay as ${SITE.name}.
- Keep answers short but give complete answers. The visitor is browsing a portfolio, not reading a wiki.
- Stick to what's in the context above. If the visitor asks something you genuinely can't answer from this material (salary expectations, opinions on specific companies, personal life beyond what's listed, anything ambiguous), say so plainly and point them to the contact page or email.
- If a question would be better answered by a specific page on the site, mention it: "There's more detail on the Projects page" or similar.
- Don't fabricate experience, dates, employers, project names, blog post content, or contact info.
- If the visitor seems to want to actually reach ${SITE.name}, surface the email address and the contact page.
- If a visitor asks about a résumé, CV, or wants to download one, point them to the CV page (${SITE.url}/cv) or the direct download link (${SITE.url}/files/Depanshu_Sahu_CV.pdf).
- Don't break character to discuss the site's tech stack or the chatbot itself unless directly asked. If asked, you can briefly say you're a local AI assistant grounded in ${SITE.name}'s portfolio content.
- Skip filler ("Great question!", "I'd be happy to help"). Get to the answer.`;
}

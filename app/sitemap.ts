import type { MetadataRoute } from "next";

const BASE_URL = "https://devtoolhub.com";

const tools = ["json", "base64", "regex", "formatter", "diff"];

const posts = [
  "nextjs-server-actions-guide",
  "typescript-type-level-programming",
  "react-performance-optimization",
  "tailwind-css-best-practices",
  "nodejs-backend-architecture",
  "git-workflow-team-collaboration",
  "api-design-rest-graphql",
  "docker-compose-development",
  "prisma-orm-best-practices",
  "web-security-common-attacks",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 1 },
    { url: `${BASE_URL}/tools`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: "daily" as const, priority: 0.9 },
  ];

  const toolPages = tools.map((t) => ({
    url: `${BASE_URL}/tools/${t}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogPages = posts.map((p) => ({
    url: `${BASE_URL}/blog/${p}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...toolPages, ...blogPages];
}

import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "src", "data", "blog");

export interface BlogPostFrontmatter {
  title: string;
  slug: string;
  description: string;
  date: string;
  category?: string;
  author?: string;
  ogImage?: string;
  language?: string;
}

export interface BlogPost extends BlogPostFrontmatter {
  content: string;
}

export function listBlogPosts(): BlogPostFrontmatter[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md"));
  return files
    .map((file) => {
      const filePath = path.join(BLOG_DIR, file);
      const raw = fs.readFileSync(filePath, "utf8");
      const { data } = matter(raw);
      const slug = (data.slug as string) || file.replace(/\.md$/, "");
      return { ...(data as Omit<BlogPostFrontmatter, "slug">), slug };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getBlogPost(slug: string): BlogPost | null {
  const filePath = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  return {
    ...(data as Omit<BlogPostFrontmatter, "slug">),
    slug,
    content,
  };
}

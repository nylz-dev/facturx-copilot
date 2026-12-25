import fs from 'fs';
import path from 'path';
import { marked } from 'marked';
import { addHeadingIds, formatDateShort, readingMinutes, stripLeadingH1, wrapKeyTakeaways, type PostSummary, type TocItem } from '@/lib/blog-utils';
import { supabaseBlog } from '@/lib/supabase-blog';

// Articles live in content/blog/*.md so the blog never depends on a database
// being up. Supabase articles (written by the agents) are merged in when the
// project is reachable; local files win on slug conflicts.

const SITE_ID = 'facturexpro';
const CONTENT_DIR = path.join(process.cwd(), 'content', 'blog');

const PARIS_DATE_FORMATTER = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Paris',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function getParisToday(now = new Date()): string {
  const parts = PARIS_DATE_FORMATTER.formatToParts(now);
  const year = parts.find((p) => p.type === 'year')?.value;
  const month = parts.find((p) => p.type === 'month')?.value;
  const day = parts.find((p) => p.type === 'day')?.value;
  return `${year}-${month}-${day}`;
}

export function isPublishedDate(dateStr?: string): boolean {
  if (process.env.BLOG_PREVIEW_FUTURE === '1') return true;
  if (!dateStr) return false;
  const trimmed = dateStr.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed <= getParisToday();
  const parsed = Date.parse(trimmed);
  if (Number.isNaN(parsed)) return false;
  return parsed <= Date.now();
}

export interface Faq {
  q: string;
  a: string;
}

export interface Post {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  html: string;
  faq: Faq[];
  cover?: string;
  readingMinutes: number;
  toc: TocItem[];
}

// Heading ids (anchors + table of contents), the "En bref" callout and the reading time.
function enrich(rawHtml: string) {
  const html = stripLeadingH1(rawHtml);
  const { html: withIds, toc } = addHeadingIds(html);
  return { html: wrapKeyTakeaways(withIds), toc, readingMinutes: readingMinutes(html) };
}

function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: normalized };
  const data: Record<string, string> = {};
  for (const line of match[1].split('\n')) {
    const i = line.indexOf(':');
    if (i === -1) continue;
    data[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, '$1');
  }
  return { data, body: match[2] };
}

export function stripMarkdown(s: string): string {
  return s
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([\s\S]+?)\*\*/g, '$1')
    .replace(/__([\s\S]+?)__/g, '$1')
    .replace(/\*(\S(?:[^*\n]*?\S)?)\*/g, '$1')
    .replace(/(?<![\p{L}\p{N}_])_(\S(?:[^_\n]*?\S)?)_(?![\p{L}\p{N}_])/gu, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

// A "## Questions fréquentes" section made of "### question" + paragraph pairs
// is also exposed as FAQPage structured data.
export function extractFaq(body: string): Faq[] {
  const section = body.split(/^## Questions fréquentes\s*$/m)[1]?.split(/^## /m)[0];
  if (!section) return [];
  const faq: Faq[] = [];
  for (const block of section.split(/^### /m).slice(1)) {
    const [q, ...rest] = block.split('\n');
    const question = stripMarkdown(q);
    const a = stripMarkdown(rest.join('\n'));
    if (question && a) faq.push({ q: question, a });
  }
  return faq;
}

function readLocalPosts(): Post[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const { data, body } = parseFrontmatter(fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8'));
      return { file, data, body };
    })
    .filter(({ data }) => isPublishedDate(data.date))
    .map(({ file, data, body }) => ({
      slug: file.replace(/\.md$/, ''),
      title: data.title,
      description: data.description,
      category: data.category || 'Guide',
      publishedAt: data.date,
      updatedAt: data.updated || data.date,
      ...enrich(marked.parse(body, { async: false }) as string),
      faq: extractFaq(body),
      cover: data.cover || undefined,
    }));
}

async function readRemotePosts(): Promise<Post[]> {
  if (!supabaseBlog) return [];
  try {
    let query = supabaseBlog
      .from('articles')
      .select('*')
      .eq('site_id', SITE_ID)
      .eq('status', 'published');
    if (process.env.BLOG_PREVIEW_FUTURE !== '1') {
      query = query.lte('published_at', new Date().toISOString());
    }
    const { data, error } = await Promise.race([
      query,
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), 4000)),
    ]);
    if (error || !data) return [];
    return data
      .map((a: any) => ({
        slug: a.slug,
        title: a.title,
        description: a.meta_description || a.excerpt || '',
        category: a.category || 'Guide',
        publishedAt: a.published_at || a.created_at,
        updatedAt: a.updated_at || a.published_at || a.created_at,
        ...enrich(/^\s*</.test(a.content) ? a.content : (marked.parse(a.content, { async: false }) as string)),
        faq: [],
        cover: a.cover_image || undefined,
      }))
      .filter((p) => isPublishedDate(p.publishedAt));
  } catch {
    return [];
  }
}

export async function getAllPosts(): Promise<Post[]> {
  const local = readLocalPosts();
  const localSlugs = new Set(local.map((p) => p.slug));
  const remote = (await readRemotePosts()).filter((p) => !localSlugs.has(p.slug));
  return [...local, ...remote].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return (await getAllPosts()).find((p) => p.slug === slug);
}

// Same-category articles first, then the most recent ones: keeps internal links on topic.
export async function getRelatedPosts(post: Post, limit = 3): Promise<Post[]> {
  const others = (await getAllPosts()).filter((p) => p.slug !== post.slug);
  return [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, limit);
}

export function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' });
}

export function toSummary(post: Post): PostSummary {
  return {
    slug: post.slug,
    title: post.title,
    description: post.description,
    category: post.category,
    publishedAt: post.publishedAt,
    dateLabel: formatDateShort(post.publishedAt),
    readingMinutes: post.readingMinutes,
    cover: post.cover,
  };
}

// Categories with their post count, most used first.
export function getCategories(posts: Post[]): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const p of posts) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  return [...counts.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'fr'));
}

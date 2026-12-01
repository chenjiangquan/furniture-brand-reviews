import { discoverableComparisons } from "@/lib/comparison-config";
import { getComparisonPageData, type ComparisonPageData } from "@/lib/comparison-data";
import { getCompanies } from "@/lib/data";
import { shouldIndexPublishedBlog, shouldIndexBrandPage, shouldIndexCategoryPage, shouldIndexRankingPage } from "@/lib/indexing-rules";
import { getSupabase } from "@/lib/supabase";
import { siteUrl } from "@/lib/seo";
import { categoryConfigs, getCategoryCompanies, getRankingCompanies, rankingConfigs } from "@/lib/seo-page-config";
import type { BlogPost } from "@/lib/blogs";
import { sofaDeliveryResearchPath } from "@/lib/sofa-delivery-research";

export type SitemapEntry = {
  url: string;
  lastmod?: string;
  changefreq: "daily" | "weekly" | "monthly";
  priority: string;
};

function latestRecordedDate(...values: Array<string | null | undefined>) {
  const now = Date.now();
  const dates = values
    .map((value) => value ? Date.parse(value) : NaN)
    .filter((date) => Number.isFinite(date) && date <= now);
  return dates.length ? new Date(Math.max(...dates)).toISOString() : undefined;
}

function absolute(path: string) {
  return `${siteUrl}${path}`;
}

export function getStaticSitemapEntries(): SitemapEntry[] {
  return [
    { url: absolute("/"), changefreq: "daily", priority: "1.0" },
    { url: absolute("/brands"), changefreq: "daily", priority: "0.8" },
    { url: absolute("/category"), changefreq: "weekly", priority: "0.7" },
    { url: absolute("/compare"), changefreq: "weekly", priority: "0.7" },
    { url: absolute("/blog"), changefreq: "weekly", priority: "0.7" },
    { url: absolute(sofaDeliveryResearchPath), changefreq: "monthly", priority: "0.5" },
    { url: absolute("/about"), changefreq: "monthly", priority: "0.5" },
    { url: absolute("/how-it-works"), changefreq: "monthly", priority: "0.5" },
    { url: absolute("/review-guidelines"), changefreq: "monthly", priority: "0.5" },
    { url: absolute("/reviewer-rules"), changefreq: "monthly", priority: "0.5" },
    { url: absolute("/privacy-choices"), changefreq: "monthly", priority: "0.5" },
    { url: absolute("/help-centre"), changefreq: "monthly", priority: "0.5" },
    { url: absolute("/trust-and-safety"), changefreq: "monthly", priority: "0.5" },
    { url: absolute("/content-policy"), changefreq: "monthly", priority: "0.5" },
    { url: absolute("/business-guidelines"), changefreq: "monthly", priority: "0.5" },
    { url: absolute("/report-a-review"), changefreq: "monthly", priority: "0.5" },
    { url: absolute("/contact"), changefreq: "monthly", priority: "0.5" },
    { url: absolute("/privacy-policy"), changefreq: "monthly", priority: "0.5" },
    { url: absolute("/terms"), changefreq: "monthly", priority: "0.5" },
    { url: absolute("/cookie-policy"), changefreq: "monthly", priority: "0.5" },
    { url: absolute("/system-status"), changefreq: "monthly", priority: "0.5" }
  ];
}

export async function getBrandSitemapEntries(): Promise<SitemapEntry[]> {
  const companies = await getCompanies();
  return companies
    .filter((company) => shouldIndexBrandPage(company, Number(company.review_count || 0)))
    .sort((first, second) => Number(second.review_count || 0) - Number(first.review_count || 0))
    .map((company) => ({
      url: absolute(`/review/${company.slug}`),
      lastmod: latestRecordedDate(company.last_review_at, company.updated_at, company.created_at),
      changefreq: "daily",
      priority: "0.8"
    }));
}

export async function getCategorySitemapEntries(): Promise<SitemapEntry[]> {
  const companies = await getCompanies();
  return categoryConfigs
    .filter((category) => shouldIndexCategoryPage(getCategoryCompanies(companies, category).length))
    .map((category) => ({
      url: absolute(`/category/${category.slug}`),
      changefreq: "weekly",
      priority: "0.7"
    }));
}

export async function getRankingSitemapEntries(): Promise<SitemapEntry[]> {
  const companies = await getCompanies();
  return rankingConfigs
    .filter((ranking) => shouldIndexRankingPage(getRankingCompanies(companies, ranking, 5).length))
    .map((ranking) => ({
      url: absolute(`/${ranking.slug}`),
      changefreq: "weekly",
      priority: "0.7"
    }));
}

export async function getComparisonSitemapEntries(): Promise<SitemapEntry[]> {
  const comparisonData = await Promise.all(discoverableComparisons.map((comparison) => getComparisonPageData(comparison)));
  return comparisonData
    .filter((comparison): comparison is ComparisonPageData => Boolean(comparison?.shouldIndex))
    .map((comparison) => ({
      url: absolute(`/compare/${comparison.comparison.slug}`),
      changefreq: "weekly",
      priority: "0.7"
    }));
}

export async function getBlogSitemapEntries(): Promise<SitemapEntry[]> {
  const supabase = getSupabase();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .eq("status", "published");

  if (error || !data) return [];

  return (data as BlogPost[])
    .filter(shouldIndexPublishedBlog)
    .map((blog) => ({
      url: absolute(`/blog/${blog.slug}`),
      lastmod: latestRecordedDate(blog.updated_at, blog.published_at, blog.created_at),
      changefreq: "weekly",
      priority: "0.7"
    }));
}

export function escapeXml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function renderUrlSet(entries: SitemapEntry[]) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) => `  <url>
    <loc>${escapeXml(entry.url)}</loc>${entry.lastmod ? `\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>` : ""}
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;
}

export function renderSitemapIndex(entries: Array<{ loc: string }>) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) => `  <sitemap>
    <loc>${escapeXml(entry.loc)}</loc>
  </sitemap>`
  )
  .join("\n")}
</sitemapindex>`;
}

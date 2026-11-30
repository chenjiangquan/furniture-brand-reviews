import { NextResponse } from "next/server";
import { renderSitemapIndex } from "@/lib/sitemap-data";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 3600;

export async function GET() {
  const xml = renderSitemapIndex([
    { loc: `${siteUrl}/sitemap-pages.xml` },
    { loc: `${siteUrl}/sitemap-brands.xml` },
    { loc: `${siteUrl}/sitemap-categories.xml` },
    { loc: `${siteUrl}/sitemap-compare.xml` },
    { loc: `${siteUrl}/sitemap-blog.xml` }
  ]);

  return new NextResponse(xml, {
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "cache-control": "public, max-age=0, s-maxage=3600"
    }
  });
}

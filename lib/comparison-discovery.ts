import { unstable_noStore as noStore } from "next/cache";
import type { FeaturedComparison } from "@/lib/comparison-config";
import { approvedReviewListLimit } from "@/lib/data";
import { shouldIndexComparisonPage } from "@/lib/indexing-rules";
import { getReviewsForIntelligence } from "@/lib/review-intelligence";
import { sampleCompanies, sampleReviews } from "@/lib/sample-data";
import { getSupabase } from "@/lib/supabase";

async function hasEnoughReviews(companyId: string, supabase: ReturnType<typeof getSupabase>) {
  if (!supabase) {
    const reviews = sampleReviews.filter((review) => review.company_id === companyId);
    return shouldIndexComparisonPage(getReviewsForIntelligence(reviews).length, 0);
  }

  const pageSize = 25;
  let count = 0;
  // Match the detail page's review window and exclusions, stopping once eligible.
  for (let offset = 0; offset < approvedReviewListLimit; offset += pageSize) {
    const end = Math.min(offset + pageSize, approvedReviewListLimit);
    const { data, error } = await supabase
      .from("reviews")
      .select("status, title, content, reviewer_name")
      .eq("company_id", companyId)
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .range(offset, end - 1);

    if (error) {
      console.error(error);
      return false;
    }
    count += getReviewsForIntelligence(data).length;
    if (shouldIndexComparisonPage(count, 0)) return true;
    if (data.length < end - offset) break;
  }
  return false;
}

export async function getIndexableComparisonSummaries(comparisons: FeaturedComparison[]) {
  noStore();
  const slugs = Array.from(new Set(comparisons.flatMap(({ brandASlug, brandBSlug }) => [brandASlug, brandBSlug])));
  if (!slugs.length) return [];

  const supabase = getSupabase();
  const brands = new Map(sampleCompanies.filter(({ slug }) => slugs.includes(slug)).map(({ id, slug, name }) => [slug, { id, name }]));
  if (supabase) {
    const { data, error } = await supabase.from("companies").select("id, slug, name").in("slug", slugs);
    if (error) console.error(error);
    for (const { id, slug, name } of data ?? []) brands.set(slug, { id, name });
  }

  const ids = Array.from(new Set(Array.from(brands.values(), ({ id }) => id)));
  const eligibility = new Map(await Promise.all(ids.map(async (id) => [id, await hasEnoughReviews(id, supabase)] as const)));

  return comparisons.flatMap(({ slug, brandASlug, brandBSlug }) => {
    const a = brands.get(brandASlug);
    const b = brands.get(brandBSlug);
    if (!a || !b || a.id === b.id || (!eligibility.get(a.id) && !eligibility.get(b.id))) return [];
    return [{ slug, label: `${a.name} vs ${b.name}` }];
  });
}

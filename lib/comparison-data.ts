import { getApprovedReviewStatsForCompany, getApprovedReviewsForCompany, getCompanies, getCompanyBySlug, type ApprovedReviewStats } from "@/lib/data";
import { buildReviewIntelligence, getReviewsForIntelligence, type ReviewIntelligence } from "@/lib/review-intelligence";
import type { FeaturedComparison } from "@/lib/comparison-config";
import { shouldIndexComparisonPage } from "@/lib/indexing-rules";
import type { Company, ReviewWithReply } from "@/lib/types";

export type ComparisonBrandData = {
  company: Company;
  reviews: ReviewWithReply[];
  intelligence: ReviewIntelligence;
  ratingStats: ApprovedReviewStats;
};

export type ComparisonPageData = {
  comparison: FeaturedComparison;
  brandA: ComparisonBrandData;
  brandB: ComparisonBrandData;
  latestReviews: ReviewWithReply[];
  relatedComparisons: Array<{ slug: string; label: string }>;
  shouldIndex: boolean;
};

export function isComparisonIndexable(brandA: ComparisonBrandData, brandB: ComparisonBrandData) {
  return shouldIndexComparisonPage(brandA.intelligence.approvedReviewCount, brandB.intelligence.approvedReviewCount);
}

function buildComparisonBrand(company: Company, rawReviews: ReviewWithReply[], stats: ApprovedReviewStats): ComparisonBrandData {
  const reviews = getReviewsForIntelligence(rawReviews);
  return {
    company,
    reviews,
    intelligence: buildReviewIntelligence(reviews),
    ratingStats: stats.count ? stats : { ...stats, count: company.review_count, averageRating: company.average_rating }
  };
}

function getLatestComparisonReviews(reviewsA: ReviewWithReply[], reviewsB: ReviewWithReply[]) {
  return [...reviewsA, ...reviewsB]
    .sort((first, second) => new Date(second.created_at).getTime() - new Date(first.created_at).getTime())
    .slice(0, 6);
}

function getRelatedComparisons(companyA: Company, companyB: Company, companies: Company[]) {
  return companies
    .filter((company) => company.slug !== companyA.slug && company.slug !== companyB.slug)
    .filter((company) => company.category === companyA.category || company.category === companyB.category)
    .sort((first, second) => Number(second.review_count ?? 0) - Number(first.review_count ?? 0))
    .slice(0, 4)
    .map((company) => ({
      slug: `${companyA.slug}-vs-${company.slug}`,
      label: `${companyA.name} vs ${company.name}`
    }));
}

export async function getComparisonPageData(comparison: FeaturedComparison): Promise<ComparisonPageData | null> {
  if (comparison.brandASlug === comparison.brandBSlug) return null;

  const [companyA, companyB] = await Promise.all([
    getCompanyBySlug(comparison.brandASlug),
    getCompanyBySlug(comparison.brandBSlug)
  ]);

  if (!companyA || !companyB || companyA.id === companyB.id) return null;

  const [rawReviewsA, rawReviewsB, companies, statsA, statsB] = await Promise.all([
    getApprovedReviewsForCompany(companyA.id),
    getApprovedReviewsForCompany(companyB.id),
    getCompanies(),
    getApprovedReviewStatsForCompany(companyA.id),
    getApprovedReviewStatsForCompany(companyB.id)
  ]);

  const brandA = buildComparisonBrand(companyA, rawReviewsA, statsA);
  const brandB = buildComparisonBrand(companyB, rawReviewsB, statsB);

  return {
    comparison,
    brandA,
    brandB,
    latestReviews: getLatestComparisonReviews(brandA.reviews, brandB.reviews),
    relatedComparisons: getRelatedComparisons(companyA, companyB, companies),
    shouldIndex: isComparisonIndexable(brandA, brandB)
  };
}

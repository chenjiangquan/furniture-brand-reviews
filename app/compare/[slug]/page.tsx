import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import { ComparisonPage } from "@/components/ComparisonPage";
import { featuredComparisons, getComparisonConfig, getEditorialComparisonRedirect } from "@/lib/comparison-config";
import { comparisonBuyingGuides } from "@/lib/comparison-buying-guides";
import { getComparisonPageData } from "@/lib/comparison-data";
import { createNoIndexMetadata, createSeoMetadata } from "@/lib/seo";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return featuredComparisons.map((comparison) => ({ slug: comparison.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if (getEditorialComparisonRedirect(params.slug)) return {};
  const comparison = getComparisonConfig(params.slug);
  if (!comparison) return createNoIndexMetadata("Comparison not found", "This furniture brand comparison could not be found.");

  const data = await getComparisonPageData(comparison);
  if (!data) return createNoIndexMetadata("Comparison not found", "This furniture brand comparison could not be found.");

  const brandA = data.brandA.company.name;
  const brandB = data.brandB.company.name;
  if (data.comparison.slug === "xxxlutz-vs-ikea") {
    return createSeoMetadata({
      title: "XXXLutz vs IKEA Germany | Total Cost, Delivery & Assembly",
      description: "Compare delivered costs in Germany with a worked basket example, official delivery and assembly information, and separate customer ratings.",
      path: "/compare/xxxlutz-vs-ikea",
      absoluteTitle: true,
      noindex: !data.shouldIndex
    });
  }
  if (data.comparison.slug === "dfs-vs-furniture-village") {
    return createSeoMetadata({
      title: "DFS vs Furniture Village Sofa Beds | UK Guest Room Guide",
      description: "Compare DFS and Furniture Village sofa beds for a UK guest room: open dimensions, mattress, delivery, setup and returns.",
      path: "/compare/dfs-vs-furniture-village",
      absoluteTitle: true,
      noindex: !data.shouldIndex
    });
  }
  const guide = comparisonBuyingGuides[data.comparison.slug];
  const title = guide?.title ?? `${brandA} vs ${brandB} Reviews | Ratings, Delivery & Complaints Compared`;
  const description =
    guide?.intro ?? (data.brandA.intelligence.approvedReviewCount > 0 && data.brandB.intelligence.approvedReviewCount > 0
      ? `Compare ${brandA} and ${brandB} using approved customer reviews on Furniture Brand Reviews. See ratings, delivery feedback, product quality, customer service and complaints.`
      : `Compare ${brandA} and ${brandB} based on customer reviews, average ratings, delivery feedback, product quality, customer service and complaints.`);

  return createSeoMetadata({
    title,
    description,
    path: `/compare/${data.comparison.slug}`,
    absoluteTitle: true,
    noindex: !data.shouldIndex
  });
}

export default async function ComparePage({ params }: Props) {
  const redirectSlug = getEditorialComparisonRedirect(params.slug);
  if (redirectSlug) permanentRedirect(`/compare/${redirectSlug}`);

  const comparison = getComparisonConfig(params.slug);
  if (!comparison) notFound();

  const data = await getComparisonPageData(comparison);
  if (!data) notFound();

  return <ComparisonPage data={data} />;
}

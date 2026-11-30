import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, Clock3, ExternalLink, Flag, Globe2, Mail, MessageSquareReply, ShieldCheck } from "lucide-react";
import { BrandCard } from "@/components/BrandCard";
import { BrandReviewGuide } from "@/components/BrandReviewGuide";
import { BrandShareActions } from "@/components/BrandShareActions";
import { CompanyLogo } from "@/components/CompanyLogo";
import { DaalsReviewEvidence } from "@/components/DaalsReviewEvidence";
import { JsonLd } from "@/components/JsonLd";
import { Rating } from "@/components/Rating";
import { ReviewIntelligence } from "@/components/ReviewIntelligence";
import { ReviewSummaryWithFilters } from "@/components/ReviewSummaryWithFilters";
import { getApprovedReviewStatsForCompany, getApprovedReviewsForCompany, getCompanies, getCompanyBySlug, getRatingBreakdownFromStats } from "@/lib/data";
import { getPublishedBlogs } from "@/lib/blogs";
import {
  buildBrandOrganizationSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildGraph,
  buildReviewItemListSchema
} from "@/lib/jsonLd";
import { getRelatedBlogs, getRelatedBrands, getRelatedCategories, getRelatedComparisons, getRelatedRankingPages } from "@/lib/internal-links";
import { shouldIndexBrandPage } from "@/lib/indexing-rules";
import { buildReviewIntelligence, getPilotEvidenceReviews, getReviewsForIntelligence, getReviewsMentioningTopic } from "@/lib/review-intelligence";
import { formatReviewDate } from "@/lib/format";
import { createNoIndexMetadata, siteUrl } from "@/lib/seo";
import { getAwinAffiliateLink } from "@/lib/awin";
import { sofaDeliveryResearchPath, sofaDeliveryResearchTitle, sofaDeliverySample } from "@/lib/sofa-delivery-research";
import type { ReviewWithReply } from "@/lib/types";

type Props = { params: { slug: string } };

const baseUrl = siteUrl;

const pilotQuestions = new Map([
  ["urban-outfitters-home", { question: "What do customers say about Urban Outfitters Home furniture quality?", topic: "Product quality" }],
  ["ethan-allen", { question: "Is Ethan Allen furniture worth the money?", topic: "Value for money" }]
]);

const deliveryKeywords = ["delivery", "delivered", "shipping", "courier", "dispatch", "arrived", "late", "delay"];
const complaintKeywords = ["complaint", "problem", "issue", "damaged", "refund", "return", "late", "delay", "poor", "broken", "fault"];

function reviewText(review: ReviewWithReply) {
  return `${review.title} ${review.content}`.toLowerCase();
}

function countMentions(reviews: ReviewWithReply[], keywords: string[]) {
  return reviews.filter((review) => keywords.some((keyword) => reviewText(review).includes(keyword))).length;
}

function pluralize(count: number, singular: string, plural = `${singular}s`) {
  return `${count} ${count === 1 ? singular : plural}`;
}

function getCustomerThemes(reviews: ReviewWithReply[]) {
  const eligibleReviews = getReviewsForIntelligence(reviews);
  if (eligibleReviews.length < 3) return null;

  const themes = [
    { label: "Delivery experience", count: countMentions(eligibleReviews, deliveryKeywords) },
    { label: "Product quality", count: countMentions(eligibleReviews, ["quality", "solid", "comfortable", "material", "finish", "assembly"]) },
    { label: "Customer service", count: countMentions(eligibleReviews, ["service", "support", "reply", "help", "staff", "team"]) },
    { label: "Value for money", count: countMentions(eligibleReviews, ["value", "price", "expensive", "cheap", "cost", "money"]) },
    { label: "Returns or after-sales support", count: countMentions(eligibleReviews, ["return", "refund", "after-sales", "replacement", "warranty"]) }
  ];

  return themes.map((theme) => ({
    ...theme,
    text:
      theme.count > 0
        ? `${theme.count} approved ${theme.count === 1 ? "review mentions" : "reviews mention"} ${theme.label.toLowerCase()}.`
        : `Not enough approved reviews mention ${theme.label.toLowerCase()} yet.`
  }));
}

function getDeliverySummary(companyName: string, reviews: ReviewWithReply[]) {
  const deliveryCount = countMentions(reviews, deliveryKeywords);
  if (deliveryCount === 0) {
    return `There are not enough approved ${companyName} reviews mentioning delivery to identify a clear delivery feedback pattern yet.`;
  }

  return `${deliveryCount} approved ${deliveryCount === 1 ? "review mentions" : "reviews mention"} delivery, shipping, courier timing or arrival experience for ${companyName}. Read the individual reviews for the full customer context.`;
}

function getComplaintsSummary(companyName: string, reviews: ReviewWithReply[]) {
  const complaintReviews = reviews.filter(
    (review) => review.rating <= 2 || complaintKeywords.some((keyword) => reviewText(review).includes(keyword))
  );

  if (complaintReviews.length === 0) {
    return `There are no clear approved complaint patterns for ${companyName} yet. Furniture Brand Reviews does not invent complaints where there is not enough customer feedback.`;
  }

  return `${complaintReviews.length} approved ${complaintReviews.length === 1 ? "review includes" : "reviews include"} a low rating or complaint-related wording. Check the review cards above for the exact customer comments before making a buying decision.`;
}

function buildFaq(companyName: string, reviews: ReviewWithReply[], totalApprovedReviewCount: number) {
  const themes = getCustomerThemes(reviews);
  const verifiedCount = reviews.filter((review) => review.is_verified).length;

  return [
    {
      question: `Is ${companyName} a good furniture brand?`,
      answer:
        totalApprovedReviewCount > 0
          ? `${companyName} has ${totalApprovedReviewCount} approved customer ${totalApprovedReviewCount === 1 ? "review" : "reviews"} on Furniture Brand Reviews with an average rating based on currently published feedback.`
          : `There are not enough approved reviews yet to say how customers rate ${companyName}.`
    },
    {
      question: `Where can I read ${companyName} reviews?`,
      answer: `You can read approved ${companyName} reviews on this Furniture Brand Reviews profile page.`
    },
    {
      question: `What do customers mention about ${companyName}?`,
      answer: themes
        ? themes.map((theme) => theme.text).join(" ")
        : "There are not enough detailed reviews yet to identify clear customer feedback patterns."
    },
    {
      question: `Can I write a review for ${companyName}?`,
      answer: `Yes. Customers can submit a review for ${companyName}. New reviews are moderated before publishing.`
    },
    {
      question: "Does Furniture Brand Reviews verify reviews?",
      answer:
        verifiedCount > 0
          ? `${verifiedCount} approved ${verifiedCount === 1 ? "review is" : "reviews are"} currently marked as verified. Reviews are moderated before publishing, but Furniture Brand Reviews does not claim every published review is verified.`
          : "Reviews are moderated before publishing. A review is only shown as verified when the database marks it as verified."
    }
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const company = await getCompanyBySlug(params.slug);
  if (!company) return createNoIndexMetadata("Brand not found", "This furniture brand review page could not be found.");

  const approvedStats = await getApprovedReviewStatsForCompany(company.id);
  const approvedReviewCount = approvedStats.count || company.review_count;
  const approvedAverageRating = approvedStats.count ? approvedStats.averageRating : company.average_rating;
  const title = company.slug === "kave-home"
    ? "Kave Home Reviews: Ratings & Customer Feedback"
    : `${company.name} Reviews | Customer Ratings, Delivery & Complaints`;
  const hasReviews = approvedReviewCount > 0 && approvedAverageRating > 0;
  const description = company.slug === "kave-home"
    ? "Read published Kave Home customer reviews and see how many contributed to the overall rating. Check the size and limits of the review sample."
    : hasReviews
      ? `Read ${approvedReviewCount} approved ${company.name} reviews with an average rating of ${approvedAverageRating.toFixed(1)}/5. Compare delivery, product quality, customer service and complaints.`
      : `Read and write independent ${company.name} reviews. Compare furniture delivery, product quality, customer service and complaints.`;
  const canonical = `${baseUrl}/review/${company.slug}`;
  const image = company.logo_url ?? company.cover_image_url ?? company.og_image_url ?? "/logo.png";
  const shouldIndex = shouldIndexBrandPage(company, approvedReviewCount);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Furniture Brand Reviews",
      images: [{ url: image, alt: title }],
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image]
    },
    robots: shouldIndex ? undefined : { index: false, follow: true }
  };
}

export default async function CompanyReviewPage({ params }: Props) {
  const company = await getCompanyBySlug(params.slug);
  if (!company) notFound();
  const affiliateLink = company.website ? getAwinAffiliateLink(company.website, company.slug) : null;
  const websiteUrl = affiliateLink?.url ?? company.website;
  const websiteRel = affiliateLink ? "sponsored nofollow noopener noreferrer" : "noopener noreferrer";

  const reviews = await getApprovedReviewsForCompany(company.id);
  const approvedReviewStats = await getApprovedReviewStatsForCompany(company.id);
  const totalApprovedReviewCount = approvedReviewStats.count || company.review_count;
  const averageApprovedRating = approvedReviewStats.count ? approvedReviewStats.averageRating : company.average_rating;
  const breakdown = getRatingBreakdownFromStats(
    approvedReviewStats.count
      ? approvedReviewStats
      : {
          count: company.review_count,
          averageRating: company.average_rating,
          ratingCounts: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
        }
  );
  const companies = await getCompanies();
  const blogs = await getPublishedBlogs();
  const relatedBrands = getRelatedBrands(company, companies, 6);
  const relatedCategories = getRelatedCategories(company, 4);
  const relatedRankingPages = getRelatedRankingPages(company, 3);
  const relatedComparisons = getRelatedComparisons(company, relatedBrands, 4);
  const relatedBlogs = getRelatedBlogs(company, blogs, 3);
  const intelligenceSample = buildReviewIntelligence(reviews);
  const intelligence = {
    ...intelligenceSample,
    analysisReviewCount: intelligenceSample.approvedReviewCount,
    approvedReviewCount: totalApprovedReviewCount,
    averageRating: averageApprovedRating,
    starDistribution: breakdown.map((item) => ({
      rating: item.rating as 5 | 4 | 3 | 2 | 1,
      count: item.count,
      percentage: item.percentage
    })),
    hasEnoughForPatterns: totalApprovedReviewCount >= 3,
    hasEnoughForTopics: totalApprovedReviewCount >= 5,
    hasEnoughForSummaries: totalApprovedReviewCount >= 10
  };
  const customerThemes = getCustomerThemes(reviews);
  const pilot = pilotQuestions.get(params.slug);
  const pilotSample = pilot ? getPilotEvidenceReviews(reviews) : [];
  const pilotMatches = pilot ? getReviewsMentioningTopic(pilotSample, pilot.topic) : [];
  const visiblePilotExamples = pilot ? reviews.slice(0, 10).filter((review) => pilotMatches.includes(review)).slice(0, 2) : [];
  const kaveEvidenceCount = company.slug === "kave-home" ? getPilotEvidenceReviews(reviews).length : 0;
  const rejuvenationExample = company.slug === "rejuvenation"
    ? getPilotEvidenceReviews(reviews.filter((review) => review.id === "31cafe73-0cf6-416f-929b-f93bf0969eb9"))[0]
    : undefined;
  const faqs = buildFaq(company.name, reviews, totalApprovedReviewCount);
  const canonical = `${baseUrl}/review/${company.slug}`;
  const writeReviewUrl = `${baseUrl}/review/${company.slug}/write`;
  const aboutText =
    company.description || `${company.name} is listed on Furniture Brand Reviews as part of our UK furniture brand review directory.`;
  const verifiedReviewCount = reviews.filter((review) => review.is_verified).length;
  const replyCount = reviews.filter((review) => review.company_replies?.length).length;
  const latestReviewDate = company.last_review_at ?? reviews[0]?.created_at ?? null;

  const companyForSchema = {
    ...company,
    average_rating: averageApprovedRating,
    review_count: totalApprovedReviewCount
  };
  const brandOrganizationSchema = buildBrandOrganizationSchema(companyForSchema);
  const reviewSchema = buildReviewItemListSchema(company, reviews, canonical);
  const faqSchema = buildFaqSchema(faqs);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: `${baseUrl}/` },
    { name: "Furniture Brands", url: `${baseUrl}/brands` },
    { name: `${company.name} Reviews`, url: canonical }
  ]);

  return (
    <div className="bg-white">
      <JsonLd data={buildGraph([brandOrganizationSchema, reviewSchema, faqSchema, breadcrumbSchema])} />

      <div className="border-b border-gray-200 bg-wash">
        <section className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 md:py-10 lg:px-8">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex flex-col items-center gap-5 text-center md:flex-row md:items-start md:text-left">
                {websiteUrl ? (
                  <a
                    href={websiteUrl}
                    target="_blank"
                    rel={websiteRel}
                    aria-label={`Visit ${company.name} website`}
                    title={`Visit ${company.name} website`}
                    className="shrink-0 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-trust"
                  >
                    <CompanyLogo name={company.name} logoUrl={company.logo_url ?? company.cover_image_url ?? company.og_image_url ?? company.website_screenshot_url} size="lg" />
                  </a>
                ) : (
                  <CompanyLogo name={company.name} logoUrl={company.logo_url ?? company.cover_image_url ?? company.og_image_url ?? company.website_screenshot_url} size="lg" />
                )}
                <div>
                  <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ring-1 ${company.is_claimed ? "bg-purple-50 text-trust-dark ring-purple-200" : "bg-white text-muted ring-line"}`}>
                      {company.is_claimed ? "✓ Claimed Business" : "Unclaimed"}
                    </span>
                    <span className="rounded-full bg-wash px-3 py-1 text-xs font-bold text-trust-dark">{company.category}</span>
                  </div>
                  <h1 className="mt-3 text-4xl font-bold tracking-tight text-ink md:text-5xl">{company.name}</h1>
                  <p className="mt-3 max-w-3xl text-base leading-7 text-muted">
                    Customer reviews, ratings, delivery feedback and buying experiences for {company.name}.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
                    <Link href={`/review/${company.slug}/write`} className="rounded-full bg-trust px-5 py-3 text-sm font-bold text-white hover:bg-trust-dark">
                      Write a review
                    </Link>
                    <Link href={`/review/${company.slug}/write`} className="rounded-full border border-line bg-white px-5 py-3 text-sm font-bold text-trust-dark hover:border-trust">
                      Share your experience
                    </Link>
                  </div>
                  {websiteUrl && (
                    <a
                      href={websiteUrl}
                      target="_blank"
                      rel={websiteRel}
                      className="mt-3 inline-flex items-center justify-center gap-2 text-sm font-semibold text-muted hover:text-trust-dark md:justify-start"
                    >
                      <Globe2 size={16} />
                      {(affiliateLink?.destination ?? company.website).replace(/^https?:\/\//, "")}
                    </a>
                  )}
                </div>
              </div>

              <div className="grid gap-4 rounded-xl border border-gray-200 bg-wash p-4 sm:min-w-72">
                <Rating value={averageApprovedRating} count={totalApprovedReviewCount} size="medium" />
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  <Link href={`/review/${company.slug}/write`} className="rounded-full bg-trust px-5 py-3 text-center font-bold text-white hover:bg-trust-dark">
                    Write a review
                  </Link>
                  {websiteUrl && (
                    <a
                      href={websiteUrl}
                      target="_blank"
                      rel={websiteRel}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-3 font-bold text-ink hover:border-trust hover:text-trust-dark"
                    >
                      Visit website <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="mx-auto grid max-w-[1280px] gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:px-8">
        <main className="grid gap-8">
          {company.slug === "daals" ? <DaalsReviewEvidence reviews={reviews} /> : null}
          {company.slug === "rejuvenation" ? (
            <section aria-labelledby="rejuvenation-quality-evidence" className="border-b border-line pb-6">
              <h2 id="rejuvenation-quality-evidence" className="text-2xl font-bold text-ink">What do Rejuvenation reviews tell us about build quality?</h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                There is not enough distinct, furniture-specific feedback here to judge how Rejuvenation sofas or other furniture hold up over time. Comments about lighting and cabinet hardware do not establish furniture durability.
              </p>
              {rejuvenationExample ? (
                <>
                  <p className="mt-2 text-sm leading-6 text-muted">One published review describes individually wrapped handles and the appearance of a glass shade. It does not report how furniture held up in use.</p>
                  <details className="mt-2 text-sm leading-6 text-muted">
                    <summary className="cursor-pointer font-semibold text-trust-dark">Read the lighting and hardware review ({formatReviewDate(rejuvenationExample.created_at)})</summary>
                    <p className="mt-2 whitespace-pre-line break-words">{rejuvenationExample.content}</p>
                  </details>
                </>
              ) : null}
              <p className="mt-3 text-sm leading-6 text-muted">
                For a piece you are considering, check the frame and cushion specifications. The{" "}
                <a href="https://www.rejuvenation.com/products/vailer-sofa/" className="font-semibold text-trust-dark underline underline-offset-4">Vailer sofa product specifications</a>{" "}
                are an example of manufacturer information, not an independent durability test.
              </p>
            </section>
          ) : null}
          {company.slug === "kave-home" ? (
            <section aria-labelledby="kave-review-coverage" className="border-b border-line pb-6">
              <h2 id="kave-review-coverage" className="text-xl font-bold text-ink">Kave Home review coverage</h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                The overall rating uses {pluralize(totalApprovedReviewCount, "published review")}. The narrower sample available for topic analysis contains {pluralize(kaveEvidenceCount, "review")} marked Verified with no known import marker. This is a separate count, not a second rating or a basis for conclusions about quality, delivery or service.
              </p>
            </section>
          ) : null}
          {pilot ? (
            <section aria-labelledby="customer-review-snapshot" className="border-b border-line pb-6">
              <h2 id="customer-review-snapshot" className="text-2xl font-bold text-ink">{pilot.question}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                {totalApprovedReviewCount > 0
                  ? `${company.name} averages ${averageApprovedRating.toFixed(1)}/5 across ${pluralize(totalApprovedReviewCount, "published review")} on Furniture Brand Reviews. This is the overall brand rating, not a separate score for ${pilot.topic.toLowerCase()}.`
                  : `Furniture Brand Reviews does not yet have a published rating for ${company.name}.`}
              </p>
              {pilotSample.length > 0 ? (
                <p className="mt-2 text-sm leading-6 text-muted">
                  {pilotMatches.length} of {pluralize(pilotSample.length, "review")} in the text sample mention {pilot.topic.toLowerCase()}. The sample uses reviews marked Verified without a known import marker, dated {formatReviewDate(pilotSample[pilotSample.length - 1].created_at)} to {formatReviewDate(pilotSample[0].created_at)}. A mention can be positive or negative and does not establish how an individual item will perform.
                </p>
              ) : (
                <p className="mt-2 text-sm leading-6 text-muted">There are not enough eligible reviews for a separate summary of {pilot.topic.toLowerCase()}.</p>
              )}
              {visiblePilotExamples.length > 0 ? (
                <ul className="mt-3 space-y-1 text-sm">
                  {visiblePilotExamples.map((review) => (
                    <li key={review.id}>
                      <a className="font-semibold text-trust-dark underline underline-offset-4" href={`#review-${review.id}`}>{review.title}</a>
                    </li>
                  ))}
                </ul>
              ) : null}
              {totalApprovedReviewCount > 0 ? (
                <a className="mt-3 inline-block text-sm font-semibold text-trust-dark underline underline-offset-4" href="#published-reviews">
                  Read published {company.name} reviews
                </a>
              ) : null}
            </section>
          ) : null}

          <ReviewSummaryWithFilters
            companyName={company.name}
            averageRating={averageApprovedRating}
            reviews={reviews}
            totalReviewCount={totalApprovedReviewCount}
            loadedReviewCount={reviews.length}
            breakdown={breakdown}
            brandSlug={company.slug}
            writeReviewHref={`/review/${company.slug}/write`}
            reviewsSectionId={pilot ? "published-reviews" : undefined}
          />

          <ReviewIntelligence companyName={company.name} intelligence={intelligence} />
          {sofaDeliverySample.some((brand) => brand.slug === company.slug) ? (
            <Link href={sofaDeliveryResearchPath} className="font-semibold text-trust-dark underline underline-offset-4">{sofaDeliveryResearchTitle}</Link>
          ) : null}

          <section className="grid gap-5 rounded-xl border border-purple-100 bg-white p-6 shadow-sm">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-trust-dark">Trust and review activity</p>
              <h2 className="mt-2 text-2xl font-bold text-ink">How Furniture Brand Reviews works for {company.name}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                This brand profile is built from approved customer reviews. Reviews are moderated before publishing, and only approved reviews affect the public rating, review count, structured data and review intelligence on this page.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-xl bg-wash p-4">
                <div className="flex items-center gap-2 text-trust-dark">
                  <ShieldCheck size={18} />
                  <p className="text-sm font-bold">Moderated reviews</p>
                </div>
                <p className="mt-3 text-2xl font-bold text-ink">{totalApprovedReviewCount}</p>
                <p className="mt-1 text-xs font-semibold text-muted">approved reviews used publicly</p>
              </div>

              <div className="rounded-xl bg-wash p-4">
                <div className="flex items-center gap-2 text-trust-dark">
                  <CheckCircle2 size={18} />
                  <p className="text-sm font-bold">Verified customers</p>
                </div>
                <p className="mt-3 text-2xl font-bold text-ink">{verifiedReviewCount}</p>
                <p className="mt-1 text-xs font-semibold text-muted">marked verified in the loaded review sample</p>
              </div>

              <div className="rounded-xl bg-wash p-4">
                <div className="flex items-center gap-2 text-trust-dark">
                  <MessageSquareReply size={18} />
                  <p className="text-sm font-bold">Business replies</p>
                </div>
                <p className="mt-3 text-2xl font-bold text-ink">{replyCount}</p>
                <p className="mt-1 text-xs font-semibold text-muted">public replies shown in the loaded review sample</p>
              </div>

              <div className="rounded-xl bg-wash p-4">
                <div className="flex items-center gap-2 text-trust-dark">
                  <Clock3 size={18} />
                  <p className="text-sm font-bold">Latest activity</p>
                </div>
                <p className="mt-3 text-lg font-bold text-ink">{latestReviewDate ? formatReviewDate(latestReviewDate) : "No reviews yet"}</p>
                <p className="mt-1 text-xs font-semibold text-muted">latest approved review date</p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-line bg-white p-4">
                <h3 className="font-bold text-ink">Companies cannot pay to remove reviews</h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Approved reviews are not removed because a company dislikes the rating. Reviews may be moderated when they break platform rules.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-white p-4">
                <h3 className="font-bold text-ink">Only approved reviews affect scores</h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Pending, rejected, deleted and hidden reviews are not used for public ratings, JSON-LD, review intelligence or ranking pages.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-white p-4">
                <h3 className="font-bold text-ink">Suspicious reviews can be reported</h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Shoppers and business users can flag reviews for manual moderation when content appears suspicious, harmful or unrelated.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 rounded-xl border border-purple-100 bg-purple-50 p-4 text-sm leading-6 text-muted md:flex-row md:items-center md:justify-between">
              <p>
                {company.is_claimed
                  ? `${company.name} is marked as a claimed business and may reply publicly to customer reviews.`
                  : `${company.name} is currently unclaimed. Brand representatives can request access to manage profile details and reply to reviews.`}
              </p>
              <Link href="/claim-your-profile" className="shrink-0 rounded-full bg-white px-4 py-2 text-sm font-bold text-trust-dark ring-1 ring-purple-100 hover:ring-trust">
                Claim profile
              </Link>
            </div>
          </section>

          <BrandReviewGuide
            brandName={company.name}
            brandSlug={company.slug}
            category={company.category}
            approvedReviewCount={totalApprovedReviewCount}
            averageRating={averageApprovedRating}
            relatedCategories={relatedCategories}
            relatedRankingPages={relatedRankingPages}
          />

          <section className="rounded-xl border border-purple-100 bg-purple-50 p-6">
            <h2 className="text-2xl font-bold text-ink">Share your furniture buying experience</h2>
            <p className="mt-2 leading-7 text-muted">
              Have you bought from {company.name}? Share your review to help other furniture buyers compare delivery, product quality and customer service.
            </p>
            <Link href={`/review/${company.slug}/write`} className="mt-5 inline-flex rounded-full bg-trust px-5 py-3 font-bold text-white hover:bg-trust-dark">
              Write a review for {company.name}
            </Link>
          </section>

          <section className="grid gap-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:grid-cols-3">
            <div>
              <h2 className="text-lg font-bold text-ink">Moderated reviews</h2>
              <p className="mt-2 text-sm leading-6 text-muted">Reviews are moderated before publishing so shoppers can compare furniture brands using checked customer feedback.</p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-ink">No paid removal</h2>
              <p className="mt-2 text-sm leading-6 text-muted">Companies cannot pay Furniture Brand Reviews to remove approved reviews or change customer ratings.</p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-ink">Disclosure rules</h2>
              <p className="mt-2 text-sm leading-6 text-muted">Incentivised reviews must be disclosed, and suspicious content can be reported for manual review.</p>
            </div>
          </section>

          <section className="grid gap-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-ink">About {company.name}</h2>
            <p className="leading-7 text-muted">{aboutText}</p>
          </section>

          <section className="grid gap-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-ink">Is {company.name} legit?</h2>
            <p className="leading-7 text-muted">
              Furniture Brand Reviews provides customer-submitted reviews and brand information to help shoppers compare furniture companies. Always check the brand&apos;s official website, policies, delivery information and recent customer feedback before purchasing.
            </p>
          </section>

          <section className="rounded-xl border border-gray-200 bg-wash p-6">
            <h2 className="text-2xl font-bold text-ink">Write a review for {company.name}</h2>
            <p className="mt-2 leading-7 text-muted">Share your furniture buying experience to help other shoppers compare delivery, quality and customer service.</p>
            <Link href={`/review/${company.slug}/write`} className="mt-5 inline-flex rounded-full bg-trust px-5 py-3 font-bold text-white hover:bg-trust-dark">
              Write a review
            </Link>
          </section>
          <BrandShareActions brandName={company.name} reviewPageUrl={canonical} writeReviewUrl={writeReviewUrl} />
        </main>

        <aside className="grid h-fit gap-5 lg:sticky lg:top-6">
          {company.cover_image_url && (
            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="aspect-video bg-wash bg-cover bg-center" style={{ backgroundImage: `url("${company.cover_image_url}")` }} aria-label={`${company.name} cover image`} />
            </section>
          )}
          <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-ink">Company details</h2>
            <div className="mt-5 grid gap-5 text-sm">
              <div>
                <p className="font-bold text-ink">About this brand</p>
                <p className="mt-2 leading-6 text-muted">{aboutText}</p>
              </div>
              <div className="grid gap-3">
                {websiteUrl && (
                  <a href={websiteUrl} target="_blank" rel={websiteRel} className="flex items-center gap-2 text-muted hover:text-trust-dark">
                    <Globe2 size={16} />
                    Website
                  </a>
                )}
                <p className="flex items-center gap-2 text-muted">
                  <Mail size={16} />
                  Contact info not provided yet
                </p>
                <p className="flex items-center gap-2 text-muted">
                  <CheckCircle2 size={16} />
                  {company.is_claimed ? "Claimed Business" : "Unclaimed profile"}
                </p>
              </div>
              <div className="rounded-xl bg-wash p-4">
                <p className="font-bold text-ink">Review activity</p>
                <div className="mt-3 grid gap-3 text-muted">
                  <p className="flex items-center gap-2">
                    <MessageSquareReply size={16} />
                    {pluralize(replyCount, "public reply", "public replies")} in the loaded review sample
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock3 size={16} />
                    Latest approved review: {latestReviewDate ? formatReviewDate(latestReviewDate) : "No reviews yet"}
                  </p>
                  <p className="flex items-center gap-2">
                    <Flag size={16} />
                    Suspicious reviews can be reported for manual checks
                  </p>
                </div>
              </div>
              <p className="rounded-full bg-wash px-4 py-2 text-center font-bold text-trust-dark">{company.category}</p>
              <a href={canonical} className="break-all text-xs text-muted hover:text-trust-dark">
                {canonical}
              </a>
            </div>
          </section>
        </aside>
      </div>

      <section className="mx-auto max-w-[1280px] px-4 pb-10 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-gray-200 bg-wash p-6">
          <h2 className="text-2xl font-bold text-ink">FAQ</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-bold text-ink">{faq.question}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-10 sm:px-6 lg:px-8">
        {relatedComparisons.length > 0 ? (
          <div className="mb-10 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-ink">Compare with similar brands</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {relatedComparisons.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full bg-wash px-4 py-2 text-sm font-bold text-trust-dark ring-1 ring-line hover:ring-trust"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        ) : null}

        {relatedCategories.length > 0 ? (
          <div className="mb-10 rounded-xl border border-gray-200 bg-wash p-6">
            <h2 className="text-2xl font-bold text-ink">Related furniture categories</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {relatedCategories.map((category) => (
                <Link
                  key={category.href}
                  href={category.href}
                  className="rounded-full bg-white px-4 py-2 text-sm font-bold text-trust-dark ring-1 ring-line hover:ring-trust"
                >
                  {category.label}
                </Link>
              ))}
              {relatedRankingPages.map((ranking) => (
                <Link
                  key={ranking.href}
                  href={ranking.href}
                  className="rounded-full bg-white px-4 py-2 text-sm font-bold text-trust-dark ring-1 ring-line hover:ring-trust"
                >
                  {ranking.label}
                </Link>
              ))}
            </div>
          </div>
        ) : null}

        {relatedBlogs.length > 0 ? (
          <div className="mb-10 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-ink">Related buying guides</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {relatedBlogs.map((blog) => (
                <Link key={blog.href} href={blog.href} className="rounded-xl border border-line bg-wash p-4 hover:border-trust">
                  <h3 className="font-bold leading-snug text-ink">{blog.label}</h3>
                  {blog.description ? <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{blog.description}</p> : null}
                </Link>
              ))}
            </div>
          </div>
        ) : null}

        {relatedBrands.length > 0 ? (
          <>
            <h2 className="text-2xl font-bold text-ink">Related furniture brands</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {relatedBrands.map((brand) => (
                <BrandCard key={brand.id} company={brand} />
              ))}
            </div>
          </>
        ) : null}
      </section>
    </div>
  );
}

import Link from "next/link";
import { createSeoMetadata } from "@/lib/seo";
import { sofaDeliveryComparisonSlug, sofaDeliveryResearchPath, sofaDeliveryResearchTitle, sofaDeliverySample } from "@/lib/sofa-delivery-research";

const description = "A small Furniture Brand Reviews snapshot of structured sofa and sofa-bed delivery answers, with sample counts, selection criteria and limits.";
const sampleSize = sofaDeliverySample.reduce((total, brand) => total + brand.sofa + brand.sofaBed, 0);

export const metadata = createSeoMetadata({
  title: sofaDeliveryResearchTitle,
  description,
  path: sofaDeliveryResearchPath
});

export default function SofaDeliveryResearchPage() {
  return (
    <main>
      <header className="border-b border-line bg-wash">
        <div className="mx-auto max-w-[920px] px-4 py-10 sm:px-6 md:py-14">
          <nav aria-label="Breadcrumb" className="text-sm font-semibold text-muted">
            <Link href="/" className="hover:text-trust-dark">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/category/sofa-brands" className="hover:text-trust-dark">Sofa brands</Link>
          </nav>
          <h1 className="mt-4 text-3xl font-bold text-ink sm:text-4xl">{sofaDeliveryResearchTitle}</h1>
          <p className="mt-3 text-sm text-muted">Furniture Brand Reviews · Data checked <time dateTime="2026-11-30">30 November 2026</time></p>
          <p className="mt-5 text-lg leading-8 text-ink">
            In this small sample, all {sampleSize} sofa or sofa-bed reviews selected &ldquo;On time&rdquo; for delivery. No review selected &ldquo;Delayed&rdquo;. These counts describe the sample, not how often any brand delivers on time.
          </p>
        </div>
      </header>

      <article className="mx-auto max-w-[920px] space-y-8 px-4 py-10 text-base leading-7 text-muted sm:px-6">
        <section aria-labelledby="delivery-sample">
          <h2 id="delivery-sample" className="text-2xl font-bold text-ink">What the sample contains</h2>
          <p className="mt-2">The {sampleSize} reviews were entered between 12 and 28 November 2026 and cover three brands. Seven of the reviews were for one brand.</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="pb-2 text-left text-muted">Review counts by brand and product type. All counted answers were &ldquo;On time&rdquo;.</caption>
              <thead className="border-y border-line bg-wash text-ink">
                <tr>
                  <th scope="col" className="px-3 py-2">Brand</th>
                  <th scope="col" className="px-3 py-2 text-right">Sofa</th>
                  <th scope="col" className="px-3 py-2 text-right">Sofa bed</th>
                </tr>
              </thead>
              <tbody>
                {sofaDeliverySample.map((brand) => (
                  <tr key={brand.slug} className="border-b border-line">
                    <th scope="row" className="px-3 py-2 font-semibold">
                      <Link href={`/review/${brand.slug}`} className="text-trust-dark underline underline-offset-4">{brand.name}</Link>
                    </th>
                    <td className="px-3 py-2 text-right">{brand.sofa}</td>
                    <td className="px-3 py-2 text-right">{brand.sofaBed}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="font-bold text-ink">
                <tr>
                  <th scope="row" className="px-3 py-2">Total</th>
                  <td className="px-3 py-2 text-right">{sofaDeliverySample.reduce((total, brand) => total + brand.sofa, 0)}</td>
                  <td className="px-3 py-2 text-right">{sofaDeliverySample.reduce((total, brand) => total + brand.sofaBed, 0)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>

        <section aria-labelledby="delivery-method">
          <h2 id="delivery-method" className="text-2xl font-bold text-ink">How the reviews were selected</h2>
          <p className="mt-2">We selected published reviews marked Verified that had a recorded Furniture Brand Reviews approval email, a sofa or sofa-bed product label, and an answer in the optional delivery field. We excluded identifiable imports and draft records. An approval email is a moderation record, not independent proof of purchase or delivery.</p>
          <p className="mt-3">We counted the selected answer once per review. A delivery mention in the text was not counted as a delay. The form distinguishes &ldquo;Delayed&rdquo;, &ldquo;Damaged on arrival&rdquo; and &ldquo;Not delivered yet&rdquo; from &ldquo;On time&rdquo;.</p>
        </section>

        <section aria-labelledby="delivery-limits">
          <h2 id="delivery-limits" className="text-2xl font-bold text-ink">What these numbers do not show</h2>
          <p className="mt-2">The sample is small, uneven across brands and limited to people who left a review and answered the delivery question. We did not establish the delivery country or check carrier records. These counts are not UK market estimates, brand reliability rankings or the overall brand ratings shown on the review pages.</p>
          <p className="mt-3">Before ordering, confirm whether the delivery estimate is for dispatch or arrival, whether it applies to your postcode and product option, and what happens if the booked date is missed.</p>
        </section>

        <nav aria-label="Related sofa reviews" className="flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5 font-semibold text-trust-dark">
          <Link href="/category/sofa-brands" className="underline underline-offset-4">Explore sofa brand reviews</Link>
          <Link href={`/compare/${sofaDeliveryComparisonSlug}`} className="underline underline-offset-4">Compare Weilai Concept and Le Di Vita</Link>
        </nav>
      </article>
    </main>
  );
}

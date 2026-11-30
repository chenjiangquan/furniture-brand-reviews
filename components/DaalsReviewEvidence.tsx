import { formatReviewDate } from "@/lib/format";
import { getPilotEvidenceReviews } from "@/lib/review-intelligence";
import type { ReviewWithReply } from "@/lib/types";

const examples = [
  {
    id: "f79f4b99-e80e-44f0-bb4f-7902dcfbed77",
    topic: "Office chair durability and after-sales",
    observation: "One reviewer reported that an office chair base cracked after a few months and that a replacement was refused."
  },
  {
    id: "1cd7612d-7880-487a-8502-9acdc7e117a0",
    topic: "Dining table quality and delivery updates",
    observation: "A marble dining table buyer described the quality as reasonable for the price and reported clear delivery updates and quick support replies."
  },
  {
    id: "e92364ca-5a33-4b5d-a628-77ac845791f8",
    topic: "Coffee table finish and delivery",
    observation: "An oak coffee table buyer said delivery took longer than estimated and described the quality as decent but uneven."
  }
];

export function DaalsReviewEvidence({ reviews }: { reviews: ReviewWithReply[] }) {
  const selectedIds = new Set(examples.map((example) => example.id));
  const selected = new Map(getPilotEvidenceReviews(reviews.filter((review) => selectedIds.has(review.id))).map((review) => [review.id, review]));
  const dates = Array.from(selected.values(), (review) => review.created_at).sort();

  return (
    <section aria-labelledby="daals-review-evidence" className="border-b border-line pb-6">
      <h2 id="daals-review-evidence" className="text-2xl font-bold text-ink">What do customers say about Daals?</h2>
      {dates.length > 0 ? (
        <>
          <p className="mt-3 text-sm leading-6 text-muted">
            Published examples: {selected.size}. We selected reviews with specific product or service details, marked Verified on Furniture Brand Reviews and without a known import marker. Review dates: {formatReviewDate(dates[0])}{dates.length > 1 ? ` to ${formatReviewDate(dates[dates.length - 1])}` : ""}. These examples are not a representative sample or the basis for the overall score.
          </p>
          <ul className="mt-4 grid gap-4 text-sm leading-6 text-muted">
            {examples.map(({ id, topic, observation }) => {
              const review = selected.get(id);
              if (!review) return null;
              return (
                <li key={id}>
                  <h3 className="font-bold text-ink">{topic}</h3>
                  <p>{observation}</p>
                  <details className="mt-1">
                    <summary className="cursor-pointer font-semibold text-trust-dark">Read the published review: {review.title} ({review.rating}/5)</summary>
                    <p className="mt-2 whitespace-pre-line break-words">{review.content}</p>
                  </details>
                </li>
              );
            })}
          </ul>
        </>
      ) : null}
      <p className="mt-4 text-sm leading-6 text-muted">
        Before ordering, check the seller details, delivery estimate and return conditions for your item. Reviews do not guarantee how an order will turn out.
      </p>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-trust-dark">
        <li><a className="underline underline-offset-4" href="https://www.daals.co.uk/">Daals UK website</a></li>
        <li><a className="underline underline-offset-4" href="https://www.daals.co.uk/pages/returns-policy">Daals returns information</a></li>
        <li><a className="underline underline-offset-4" href="https://www.daals.co.uk/pages/contact-us">Contact Daals</a></li>
      </ul>
    </section>
  );
}

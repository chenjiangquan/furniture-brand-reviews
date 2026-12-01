import { comparisonBuyingGuides } from "@/lib/comparison-buying-guides";

export function ComparisonBuyingGuide({ slug }: { slug: string }) {
  const guide = comparisonBuyingGuides[slug];
  if (!guide) return null;
  const [checkedDate, checkedLabel] = guide.checkedOn ?? ["2026-11-30", "30 November 2026"];

  return (
    <section aria-labelledby="comparison-buying-guide" className="border-b border-line pb-6">
      <h2 id="comparison-buying-guide" className="text-2xl font-bold text-ink">{guide.title}</h2>
      <p className="mt-3 max-w-4xl text-sm leading-6 text-muted">{guide.intro}</p>
      <p className="mt-2 text-sm text-muted">{guide.market} retailer information checked on <time dateTime={checkedDate}>{checkedLabel}</time>.</p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left text-sm leading-6">
          <caption className="sr-only">{guide.title} buying checks</caption>
          <thead className="border-y border-line bg-wash text-ink">
            <tr>
              <th scope="col" className="px-3 py-2">Check</th>
              {guide.brands.map((brand) => <th key={brand} scope="col" className="w-[42%] px-3 py-2">{brand}</th>)}
            </tr>
          </thead>
          <tbody className="text-muted">
            {guide.checks.map(([topic, firstBrand, secondBrand]) => (
              <tr key={topic} className="border-b border-line align-top">
                <th scope="row" className="px-3 py-3 font-bold text-ink">{topic}</th>
                <td className="px-3 py-3">{firstBrand}</td>
                <td className="px-3 py-3">{secondBrand}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3 className="mt-4 text-sm font-bold text-ink">Official retailer sources</h3>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-trust-dark">
        {guide.sources.map(([label, url]) => (
          <li key={url}><a href={url} className="underline underline-offset-4">{label}</a></li>
        ))}
      </ul>
      <p className="mt-3 text-sm leading-6 text-muted">The customer ratings below cover the brands overall, not the items or services in this guide. {guide.note}</p>
    </section>
  );
}

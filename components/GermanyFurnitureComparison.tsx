const germanyComparisonRows = [
  {
    topic: "Delivery",
    xxxlutz: ["Parcel or freight delivery depends on the item. Room delivery is available for some orders; check the product details and seller.", "https://www.xxxlutz.de/c/onlinelieferung"],
    ikea: ["Eligible orders may be delivered by parcel, to the kerb or to a room. Available options and costs are shown when ordering.", "https://www.ikea.com/de/de/customer-service/services/delivery/"]
  },
  {
    topic: "Returns",
    xxxlutz: ["The German online shop describes a 30-day change-of-mind period for eligible orders. Return arrangements vary by delivery method.", "https://www.xxxlutz.de/c/retouren-reklamationen"],
    ikea: ["Many items bought from IKEA Germany can be returned within 365 days if unused, clean and undamaged, with proof of purchase. Exceptions apply.", "https://www.ikea.com/de/de/customer-service/knowledge/articles/edb6e76g-4g8e-43d6-9f3f-2e433dbggcf2.html"]
  },
  {
    topic: "Assembly",
    xxxlutz: ["Paid assembly is available on selected products. Check whether the option appears in the basket.", "https://www.xxxlutz.de/faq/versand-lieferung/lieferkosten"],
    ikea: ["Assembly for many furniture items is available through Taskrabbit. Check availability and the quote for the item and postcode.", "https://www.ikea.com/de/de/customer-service/knowledge/articles/8544a9f4-b6b3-4b5f-83b8-bca276496286.html"]
  },
  {
    topic: "Sofa range",
    xxxlutz: ["The German catalogue lists sofas and corner sofas. Compare the dimensions, upholstery and seller for each model.", "https://www.xxxlutz.de/sofas-couches-C1C1"],
    ikea: ["The German catalogue lists sofas and modular ranges. Compare the configuration, upholstery and cover options for each model.", "https://www.ikea.com/de/de/cat/sofas-fu003/"]
  }
] as const;

export function GermanyFurnitureComparison() {
  return (
    <section aria-labelledby="germany-purchase-comparison" className="border-b border-line pb-6">
      <h2 id="germany-purchase-comparison" className="text-2xl font-bold text-ink">XXXLutz vs IKEA in Germany: delivery, returns and assembly</h2>
      <p className="mt-3 max-w-4xl text-sm leading-6 text-muted">
        Compare the total cost for the same postcode, including delivery and assembly where needed. This table covers the retailers in Germany only. It uses official retailer information checked on <time dateTime="2026-11-30">30 November 2026</time>, not customer review scores. At XXXLutz, check whether a marketplace seller has different terms.
      </p>
      <div className="mt-5 border-l-2 border-line pl-4 text-sm leading-6 text-muted">
        <h3 className="text-lg font-bold text-ink">Worked example: an &euro;800 furniture basket</h3>
        <p className="mt-2">Assume the goods cost &euro;800 at each retailer, with no assembly, membership discounts or postcode surcharges. The product amount is illustrative, not a matched product or a live checkout quote.</p>
        <ul className="mt-2 space-y-2">
          <li><strong className="text-ink">XXXLutz:</strong> &euro;800 + <a href="https://www.xxxlutz.de/faq/versand-lieferung/lieferkosten" className="font-semibold text-trust-dark underline underline-offset-4">&euro;59.99 advertised freight</a> = <strong className="text-ink">&euro;859.99</strong>.</li>
          <li><strong className="text-ink">IKEA:</strong> &euro;800 + <a href="https://www.ikea.com/de/de/customer-service/services/delivery/" className="font-semibold text-trust-dark underline underline-offset-4">&euro;99 standard room-of-choice delivery at this basket value</a> = <strong className="text-ink">&euro;899.00</strong>.</li>
        </ul>
        <p className="mt-2">The published services are not necessarily equivalent. Enter the same postcode in both baskets and confirm the same drop-off point, including whether the item goes into the room. Add the actual assembly quote and any separate seller or postcode fee before comparing totals. Do not treat a kerbside option as the same service as room delivery.</p>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[540px] border-collapse text-left text-sm leading-6">
          <caption className="sr-only">German retailer policies for furniture orders</caption>
          <thead className="border-y border-line bg-wash text-ink">
            <tr>
              <th scope="col" className="px-3 py-2">Topic</th>
              <th scope="col" className="w-[42%] px-3 py-2">XXXLutz Germany</th>
              <th scope="col" className="w-[42%] px-3 py-2">IKEA Germany</th>
            </tr>
          </thead>
          <tbody className="text-muted">
            {germanyComparisonRows.map(({ topic, xxxlutz, ikea }) => (
              <tr key={topic} className="border-b border-line align-top">
                <th scope="row" className="px-3 py-3 font-bold text-ink">{topic}</th>
                {[xxxlutz, ikea].map(([text, url], index) => (
                  <td key={url} className="px-3 py-3">
                    <p>{text}</p>
                    <a href={url} className="font-semibold text-trust-dark underline underline-offset-4">
                      {index === 0 ? "XXXLutz" : "IKEA"} Germany: {topic.toLowerCase()}
                    </a>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted">The review counts below differ substantially and are not a Germany-only sample. They do not establish which retailer has better quality or service in Germany.</p>
    </section>
  );
}

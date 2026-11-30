const topics = [
  {
    name: "Living-room sofas",
    dfs: ["Start with the sofa range for corner, recliner and other seating configurations. Check the exact dimensions and upholstery on the model page.", "https://www.dfs.co.uk/sofas"],
    oak: ["Compare the sofa range alongside furniture for dining and bedrooms. Check the actual sofa specification rather than assuming it matches the construction of the wood furniture range.", "https://www.oakfurnitureland.co.uk/"]
  },
  {
    name: "Delivery and setup",
    dfs: ["DFS lists room-of-choice setup and assembly for eligible standard sofa deliveries. Check the service and charge for your product and postcode.", "https://www.dfs.co.uk/help/terms-and-conditions"],
    oak: ["Oak Furnitureland lists front-door, room-of-choice and premium services, depending on the item. Check which service is available for the sofa and whether setup is included.", "https://www.oakfurnitureland.co.uk/page/delivery.html"]
  },
  {
    name: "Returns and cancellations",
    dfs: ["DFS describes a 14-day cooling-off period for eligible website and phone purchases where the product was not seen. Bespoke items are excluded, and return costs can apply.", "https://www.dfs.co.uk/help/terms-and-conditions"],
    oak: ["Check the policy for your purchase channel and item. Oak Furnitureland lists a 14-day money-back period for eligible online orders, with exclusions and collection fees depending on the item.", "https://www.oakfurnitureland.co.uk/page/terms-and-conditions.html"]
  }
] as const;

export function UkSofaPurchaseComparison() {
  return (
    <section aria-labelledby="uk-sofa-purchase-comparison" className="border-b border-line pb-6">
      <h2 id="uk-sofa-purchase-comparison" className="text-2xl font-bold text-ink">DFS vs Oak Furnitureland: what to compare before buying</h2>
      <p className="mt-3 max-w-4xl text-sm leading-6 text-muted">
        For a fair price comparison, use the same sofa size and configuration, then add the delivery and setup charges for your postcode. UK retailer information checked on <time dateTime="2026-11-30">30 November 2026</time>.
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[510px] border-collapse text-left text-sm leading-6">
          <caption className="sr-only">UK product ranges and order conditions</caption>
          <thead className="border-y border-line bg-wash text-ink">
            <tr>
              <th scope="col" className="px-3 py-2">Topic</th>
              <th scope="col" className="w-[42%] px-3 py-2">DFS</th>
              <th scope="col" className="w-[42%] px-3 py-2">Oak Furnitureland</th>
            </tr>
          </thead>
          <tbody className="text-muted">
            {topics.map(({ name, dfs, oak }) => (
              <tr key={name} className="border-b border-line align-top">
                <th scope="row" className="px-3 py-3 font-bold text-ink">{name}</th>
                <td className="px-3 py-3">
                  <p>{dfs[0]}</p>
                  <a href={dfs[1]} className="font-semibold text-trust-dark underline underline-offset-4">DFS: {name.toLowerCase()}</a>
                </td>
                <td className="px-3 py-3">
                  <p>{oak[0]}</p>
                  <a href={oak[1]} className="font-semibold text-trust-dark underline underline-offset-4">Oak Furnitureland: {name.toLowerCase()}</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted">The published reviews below do not provide comparable long-term ownership evidence. They cannot establish which brand is more durable or better value.</p>
    </section>
  );
}

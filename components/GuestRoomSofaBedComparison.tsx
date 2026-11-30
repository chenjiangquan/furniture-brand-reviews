const guestRoomChecks = [
  {
    title: "Room fit and sleeping space",
    dfs: "Browse the two-seater, three-seater and corner sofa-bed ranges. Check the fully opened depth and mattress size for the exact configuration.",
    village: "Compare chair beds, compact two-seaters and pull-out models. The Nap three-seater, for example, lists a 16 cm memory-foam mattress; check its full dimensions separately.",
    dfsUrl: "https://www.dfs.co.uk/sofa-beds",
    villageUrl: "https://www.furniturevillage.co.uk/nap-3-seater-fabric-sofa-bed/N-AP3SSBFAB-041.html"
  },
  {
    title: "Delivery and setup",
    dfs: "Eligible standard sofa deliveries can include room-of-choice setup and assembly. Check the quote and lead time for the sofa bed and postcode.",
    village: "Check the product page for self-assembly. Furniture Village says self-assembly items are delivered boxed to the room of choice under its delivery terms.",
    dfsUrl: "https://www.dfs.co.uk/help/terms-and-conditions",
    villageUrl: "https://www.furniturevillage.co.uk/customer-service/about-us/terms.html"
  },
  {
    title: "Change-of-mind returns",
    dfs: "Check the conditions for the purchase channel. The website and phone cooling-off terms exclude bespoke items made to your specification, and return costs can apply.",
    village: "Furniture Village asks online buyers to notify it within 14 calendar days of receipt. Confirm that the specific sofa bed is eligible and how collection or return transport is arranged.",
    dfsUrl: "https://www.dfs.co.uk/help/terms-and-conditions",
    villageUrl: "https://www.furniturevillage.co.uk/faqs.html"
  }
];

export function GuestRoomSofaBedComparison() {
  return (
    <section aria-labelledby="guest-room-sofa-bed-comparison" className="border-b border-line pb-6">
      <h2 id="guest-room-sofa-bed-comparison" className="text-2xl font-bold text-ink">DFS vs Furniture Village: which sofa bed fits a guest room?</h2>
      <p className="mt-3 max-w-4xl text-sm leading-6 text-muted">
        For occasional overnight guests, shortlist by mattress width and fully opened depth, not by how many people the sofa seats. Mark the open footprint on the floor and make sure the door and any drawers still open. UK retailer information checked on <time dateTime="2026-11-30">30 November 2026</time>.
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left text-sm leading-6">
          <caption className="sr-only">UK sofa-bed checks for a guest room</caption>
          <thead className="border-y border-line bg-wash text-ink">
            <tr>
              <th scope="col" className="px-3 py-2">Check</th>
              <th scope="col" className="w-[42%] px-3 py-2">DFS</th>
              <th scope="col" className="w-[42%] px-3 py-2">Furniture Village</th>
            </tr>
          </thead>
          <tbody className="text-muted">
            {guestRoomChecks.map(({ title, dfs, village, dfsUrl, villageUrl }) => (
              <tr key={title} className="border-b border-line align-top">
                <th scope="row" className="px-3 py-3 font-bold text-ink">{title}</th>
                <td className="px-3 py-3">
                  <p>{dfs}</p>
                  <a href={dfsUrl} className="font-semibold text-trust-dark underline underline-offset-4">DFS: {title.toLowerCase()}</a>
                </td>
                <td className="px-3 py-3">
                  <p>{village}</p>
                  <a href={villageUrl} className="font-semibold text-trust-dark underline underline-offset-4">Furniture Village: {title.toLowerCase()}</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted">
        Compare the final basket for the same postcode: configured sofa bed, any separately priced mattress or required parts, and equivalent delivery and setup. Check the packaging dimensions against doorways and stairs as well as the room. Keep any possible return collection fee separate from the purchase total.
      </p>
      <p className="mt-2 text-sm leading-6 text-muted">The reviews below cover each brand more broadly. They do not establish which retailer has better sofa beds, delivery or after-sales service.</p>
    </section>
  );
}

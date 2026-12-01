type Guide = {
  title: string;
  market: "UK" | "US";
  intro: string;
  brands: [string, string];
  checks: Array<[topic: string, firstBrand: string, secondBrand: string]>;
  sources: Array<[label: string, url: string]>;
  note?: string;
  checkedOn?: [date: string, label: string];
};

const dfsTerms = "https://www.dfs.co.uk/help/terms-and-conditions";
const villageTerms = "https://www.furniturevillage.co.uk/customer-service/about-us/terms.html";
const ikeaDelivery = "https://www.ikea.com/gb/en/customer-service/services/delivery/";
const dunelmDelivery = "https://www.dunelm.com/info/help/delivery";

export const comparisonBuyingGuides: Partial<Record<string, Guide>> = {
  "dfs-vs-oak-furnitureland": {
    title: "DFS vs Oak Furnitureland: comparing fabric sofa value",
    market: "UK",
    intro: "Compare two fabric sofas of the same width and configuration. Add the cost of an equivalent delivery and setup service before deciding which offer is better value.",
    brands: ["DFS", "Oak Furnitureland"],
    checks: [
      ["Match the size", "Compare a three-seater with another three-seater of similar external width. Check usable seat width as well as the full frame.", "Match the external width and seat layout. Do not compare a straight three-seater with a chaise or a sofa-and-chair bundle."],
      ["Match the fabric", "Note the fabric code and colour for the selected configuration. Check care instructions for that fabric, rather than the range as a whole.", "Use the listing for the exact fabric variant and check whether upholstery, feet and any cushions in the photos are included."],
      ["Compare the full cost", "Check which delivery and setup services apply to the product and postcode, then verify the return terms for the order.", "Check the available service tier for the sofa and whether it includes room placement and setup. Compare any return collection costs separately."]
    ],
    sources: [["DFS fabric sofas", "https://www.dfs.co.uk/sofas/fabric-sofas"], ["DFS terms", dfsTerms], ["Oak Furnitureland fabric sofas", "https://www.oakfurnitureland.co.uk/category/fabric-ranges-sofas/"], ["Oak Furnitureland delivery", "https://www.oakfurnitureland.co.uk/page/delivery.html"]],
    note: "The published review samples do not establish which fabric or frame will wear better over time. Prices and offers are not compared here."
  },
  "dfs-vs-sofology": {
    title: "DFS vs Sofology: what to check on your first fabric sofa",
    market: "UK",
    intro: "Start with the exact configuration and delivery route, not a showroom photo. Save the fabric code, expected delivery window and route measurements before you order.",
    brands: ["DFS", "Sofology"],
    checks: [
      ["Configuration", "Confirm the fabric, size and any optional recliner or chaise for the exact model. For a corner sofa, verify the facing on the order.", "Confirm the fabric and facing before you compare. Sofology lists fabric corner configurations; compare usable seat space, not just the stated number of seats."],
      ["Will it fit?", "Measure the narrowest doorway, stair turn and lift opening. Ask for the largest delivery-piece dimensions, not just the assembled sofa width.", "Use the delivery preparation guidance and check the path to the room, including the turning space. Ask which sections or feet arrive detached."],
      ["Lead time and follow-up", "Check the estimate for the selected fabric and postcode. Keep the order number and terms handy in case the date or condition changes.", "Check the lead time for the selected configuration. Keep the order confirmation and use the retailer support route if there is an issue after delivery."]
    ],
    sources: [["DFS fabric sofas", "https://www.dfs.co.uk/sofas/fabric-sofas"], ["DFS terms", dfsTerms], ["Sofology fabric corner sofas", "https://www.sofology.co.uk/corner-sofas/fabric"], ["Sofology delivery preparation", "https://help.sofology.co.uk/hc/en-us/articles/19237309948434-How-can-I-prepare-for-delivery"], ["Sofology support", "https://help.sofology.co.uk/hc/en-us/articles/19237629328146-How-do-I-get-help-with-my-sofa"]]
  },
  "sofology-vs-furniture-village": {
    title: "Sofology vs Furniture Village: sofa returns, repairs and complaints",
    market: "UK",
    intro: "Both retailers have a route for reporting a damaged sofa. The practical differences are who to contact, how an eligible change-of-mind return is collected, and which structural guarantee applies to your order.",
    checkedOn: ["2026-12-01", "1 December 2026"],
    brands: ["Sofology", "Furniture Village"],
    checks: [
      ["Damage or a missing part", "Flag visible damage to the delivery team and contact Customer Care with the order reference and photos. Section 17 says you can reject faulty or damaged goods at delivery or discuss a repair if you keep them.", "Flag visible damage to the delivery team and contact Customer Care. Its guidance says you can reject faulty or damaged goods at delivery; if you keep a usable item, it can arrange a technician."],
      ["Change-of-mind return", "For eligible distance orders, section 13 gives 14 calendar days starting the day after delivery to request a return. Collection is up to 15% per item, capped at \u00a3300 per order. Check whether your order qualifies, particularly if you saw the goods in store.", "For eligible online orders, section 3.1.7 calls for written notice within 14 days of receipt. You can arrange the return at your own cost, or request a collection quote; the terms state 25% per returned item for retailer collection. Confirm the quote for your goods and location."],
      ["Warranty or repair", "Section 16 describes lifetime structural cover for specified ranges and purchase dates, and two years for listed manufacturing defects. Ask Customer Care whether your item and fault are covered before arranging an independent repair.", "The published 20-year guarantee covers structural elements on eligible sofas and excludes clearance. Report the fault to Customer Care, which may ask for photos or arrange an inspection. Structural cover is not the same as cover for wear or accidental damage."],
      ["Escalate a complaint", "Start with Customer Care. If unresolved, section 26 lists the Regulatory & Financial Complaints Team and the Furniture & Home Improvement Ombudsman for further escalation.", "Start with Customer Care, then use the My Experience Team listed on its complaints page. The terms identify its membership of the furniture ombudsman; the separate finance complaint route goes via the credit provider."]
    ],
    sources: [["Sofology terms: returns, warranty, faults and complaints (sections 13, 16, 17 and 26)", "https://www.sofology.co.uk/terms-and-conditions"], ["Sofology Customer Care contact form", "https://help.sofology.co.uk/hc/en-us/requests/new"], ["Furniture Village terms: online returns and ombudsman (sections 3.1.7 and 18)", villageTerms], ["Furniture Village Customer Care: faults and complaints", "https://www.furniturevillage.co.uk/help-and-advice/customer-care.html"], ["Furniture Village returns and structural guarantee summary", "https://www.furniturevillage.co.uk/help-and-advice/returns-and-cancellations.html"]],
    note: "The collection charges above describe eligible change-of-mind returns, not remedies for faulty goods. Before ordering, ask for the return cost and cover for your exact item in writing."
  },
  "jysk-vs-ikea": {
    title: "JYSK vs IKEA UK: a small-bedroom shopping list",
    market: "UK",
    intro: "Build the same shopping list at each retailer: bed frame, compatible base, mattress and storage. Compare the whole list rather than just the starting price of the bed.",
    brands: ["JYSK", "IKEA"],
    checks: [
      ["Frame and base", "Check the frame listing for the mattress size and whether bed slats or a base are included. Measure the external frame, not only the mattress.", "Compare the exact bed-frame combination. Check whether the slatted base, drawers or other parts must be selected separately."],
      ["Mattress and storage", "Match mattress dimensions in centimetres and measure the clearance for any under-bed boxes or drawers.", "Check that the mattress and base dimensions match the selected frame. Measure drawer opening space as well as the space under the bed."],
      ["Complete the basket", "Enter your postcode and check whether collection or delivery works for the longest package. Add any setup costs.", "Check the package list, local collection or delivery options and any separately booked assembly. Compare totals for the same components."]
    ],
    sources: [["JYSK UK beds", "https://jysk.co.uk/bedroom/beds"], ["JYSK UK bedroom range", "https://jysk.co.uk/bedroom"], ["IKEA UK beds", "https://www.ikea.com/gb/en/cat/beds-bm003/"], ["IKEA UK delivery", ikeaDelivery]]
  },
  "wayfair-vs-dunelm": {
    title: "Wayfair UK vs Dunelm: delivery and returns for bulky furniture",
    market: "UK",
    intro: "Compare the exact furniture item and postcode before ordering. A delivery option or returns process for a small parcel is not a reliable guide for a wardrobe, sofa or dining set.",
    brands: ["Wayfair UK", "Dunelm"],
    checks: [
      ["Delivery handover", "Check the listing and order summary for the delivery method and handover point. Confirm what happens if a large box cannot reach the room.", "Check whether the item is listed as standard, large-furniture or made-to-order delivery. Confirm the service, postcode availability and access restrictions."],
      ["Returns transport", "Use the UK help centre to confirm whether the specific large item needs collection and what the charge would be before placing the order.", "Check the furniture return instructions for your item rather than assuming it can be taken to a shop. Confirm the collection process and any cost."],
      ["Save the order terms", "Save the product dimensions and agreed delivery method. Keep the order number available for the help centre.", "Keep the listing and confirmation. For a made-to-order item, check the applicable conditions before you confirm the purchase."]
    ],
    sources: [["Wayfair UK help", "https://www.wayfair.co.uk/help-and-contact"], ["Wayfair UK delivery information", "https://www.wayfair.co.uk/v/free_shipping_details/index"], ["Dunelm delivery", dunelmDelivery], ["Dunelm returns", "https://www.dunelm.com/info/help/returns-policy"]]
  },
  "habitat-vs-dunelm": {
    title: "Habitat vs Dunelm: a four-seater table for a small room",
    market: "UK",
    intro: "Measure the table plus chair pull-out space, then compare the total price for the same number of seats. A four-seater table listing is not necessarily a four-chair set.",
    brands: ["Habitat", "Dunelm"],
    checks: [
      ["Table or set?", "Habitat lists tables and dining sets separately. Check whether the selected listing includes four chairs or the table only.", "Start in the four-seater table range. Check whether chairs are included before comparing with a set."],
      ["Room fit", "Use the product dimensions, not just the label. A pedestal and four-corner legs can leave different space for chair legs.", "Compare fixed and extendable options in both positions. Allow for chairs and a clear route when extended."],
      ["Like-for-like cost", "Add any separately sold chairs and check delivery and assembly on the listing before comparing the total.", "Price the same number of chairs, delivery and any setup costs. Check whether the table and chairs ship separately."]
    ],
    sources: [["Habitat dining tables", "https://www.habitat.co.uk/browse/furniture/dining-tables/c%3A809211/"], ["Habitat dining sets", "https://www.habitat.co.uk/browse/furniture/dining-table-and-chair-sets/c%3A809210/"], ["Dunelm four-seater tables", "https://www.dunelm.com/category/home-and-furniture/furniture/dining-room-furniture/dining-tables?number-of-seats=4-seater"], ["Dunelm delivery", dunelmDelivery]]
  },
  "pottery-barn-vs-ethan-allen": {
    title: "Pottery Barn vs Ethan Allen: ordering a custom fabric sofa",
    market: "US",
    intro: "Choose the same sofa dimensions and fabric type before comparing. Get the exact upholstery selection, estimated arrival and cancellation conditions in writing.",
    brands: ["Pottery Barn", "Ethan Allen"],
    checks: [
      ["Fabric and configuration", "Use the fabric guide and check the swatch for the exact colour and material you intend to order. Confirm arm style and cushion configuration.", "Use the seating guide to identify the configuration and confirm the exact upholstery code with the retailer. Compare a selected finish rather than a photo."],
      ["Lead time and handover", "Check the estimate and delivery service on the selected item. Do not use an in-stock estimate for a made-to-order configuration.", "Ask for the estimated arrival and what the delivery service includes for your ZIP code before confirming the configuration."],
      ["Cancellation and returns", "Check the current return policy for the selected upholstery, especially if listed as made to order.", "Read the applicable sales terms for the custom order and confirm the cancellation conditions before paying."]
    ],
    sources: [["Pottery Barn fabric guide", "https://www.potterybarn.com/pbimgs/rk/images/i/201635/0009/images/shop/pip_pdfs/Fabric-Guide.pdf"], ["Pottery Barn customer service", "https://www.potterybarn.com/customer-service/catalogext/"], ["Ethan Allen seating guide", "https://www.ethanallen.com/on/demandware.static/-/Library-Sites-ethanallen-shared/default/dwe60cde7d/pdf/buying-guides/living_seating_buying_guide.pdf"], ["Ethan Allen sales terms", "https://www.ethanallen.com/en_US/footer-terms-conditions.html"]]
  },
  "john-lewis-vs-ikea": {
    title: "John Lewis vs IKEA UK: getting a sofa into a flat",
    market: "UK",
    intro: "Measure the largest delivery piece against the narrowest part of the route, including any turn on the stairs. Then compare delivery to the same point and whether assembly is included.",
    brands: ["John Lewis", "IKEA"],
    checks: [
      ["Measure the delivery route", "Find the package or delivery-piece dimensions for the selected model. Check the lift opening and stair turn, not just the flat entrance.", "Check each package separately. On a sectional, the largest module matters more for access than the sofa width after assembly."],
      ["Where does it arrive?", "Check the delivery service offered for the product and postcode. Ask what happens if the team cannot get it into the selected room.", "Check whether the basket offers to-the-door or in-the-home service. Confirm how the team handles any access restriction."],
      ["Assembly and returns", "Confirm what assembly the selected service includes, and which terms apply if the sofa needs to be returned.", "Compare any separate assembly booking and the options for collecting a bulky online return. Check who pays for the collection."]
    ],
    sources: [["John Lewis UK delivery", "https://www.johnlewis.com/customer-services/delivery-information/uk-delivery"], ["John Lewis home furnishing services", "https://www.johnlewis.com/our-services/home-furnishings"], ["IKEA UK delivery options", "https://www.ikea.com/gb/en/customer-service/knowledge/articles/84667ffe-1557-4108-b40d-71bf0b8cce47.html"], ["IKEA UK online returns", "https://www.ikea.com/gb/en/customer-service/knowledge/articles/44c8066g-856e-4cdg-8f9f-f707b8c1ce19.html"]]
  },
  "weilai-concept-vs-rit-concept": {
    title: "Weilai Concept vs Rit Concept: sofa beds for a small room",
    market: "UK",
    intro: "Compare the same intended use: occasional guest sleeping or regular use. Start with the open footprint and actual sleeping width, not the seat count or the label on the collection.",
    brands: ["Weilai Concept", "Rit Concept"],
    checks: [
      ["Closed and open size", "Use the sofa-bed range to shortlist compact options. Check both the closed width and the fully opened depth on the exact model.", "Compare the selected size within the sofa-bed range. Compact and two-seater options can still need different clearances when open."],
      ["Sleeping surface", "Check whether the model has a distinct mattress or uses the seat cushions. Record sleeping width and length, not the outer sofa dimensions.", "Identify the mechanism and sleeping surface on the exact variant. Check mattress thickness or cushion joins if you expect regular overnight use."],
      ["Delivered and ready to use", "Check the delivery page and the model listing for handover, assembly and lead time at your postcode.", "Check delivery and any assembly options for the exact variant. Compare the delivered cost and any collection charge, not the starting price."]
    ],
    sources: [["Weilai Concept sofa beds", "https://weilaiconcept.com/collections/sofa-beds-chair-beds"], ["Weilai Concept delivery", "https://weilaiconcept.com/pages/delivery"], ["Rit Concept sofa beds", "https://www.ritconcept.com/collections/sofa-beds"], ["Rit Concept delivery", "https://www.ritconcept.com/pages/delivery"]]
  },
  "rit-concept-vs-dc-concept": {
    title: "Rit Concept vs DC Concept: how to compare dining tables",
    market: "UK",
    intro: "Set the seating target first, then compare a tabletop of similar size and construction. Price chairs and installation separately so a table-only price is not compared with a furnished dining set.",
    brands: ["Rit Concept", "DC Concept"],
    checks: [
      ["Fit and seating", "Compare round, rectangular and extending options against the floor plan. Check room for chairs when the table is fully open.", "Use the exact diameter or width on the model page. Check leg or pedestal placement before assuming the stated seat count will work with your chairs."],
      ["Top and base", "Check the stated tabletop material and finish for the selected version, and verify what the frame or base is made of.", "Check whether the specification says natural stone, a stone finish or another material. Compare the care instructions and top construction, not just appearance."],
      ["Delivered cost", "Confirm whether chairs are included, the delivery handover point and the assembly quote for your postcode.", "Confirm whether the price is table-only and what delivery or setup covers. Check the access route for large or heavy tabletop packages."]
    ],
    sources: [["Rit Concept dining tables", "https://www.ritconcept.com/collections/dining-tables"], ["Rit Concept delivery", "https://www.ritconcept.com/pages/delivery"], ["DC Concept dining tables", "https://dcconcept.co.uk/collections/dining-tables"], ["DC Concept delivery and order help", "https://dcconcept.co.uk/pages/help-faqs"]]
  }
};

import type { ServiceArea } from "@/lib/types/location";

/**
 * SERVICE AREAS
 * ----------------------------------------------------------------------------
 * READ BEFORE LAUNCH
 *
 * 1. CONFIRM EVERY MARKET. A location page is a statement that Viora Hosting
 *    takes on work in that market. Set `active: false` for any market you do
 *    not serve - the page, its nav links, its sitemap entry and its structured
 *    data all disappear. Do not leave a market listed "to see if it ranks".
 *
 * 2. THE REGULATORY NOTES ARE A STARTING POINT, NOT LEGAL ADVICE. Short-term
 *    rental rules in Canada change frequently and vary by municipality, and
 *    several of these regimes have been amended recently. Verify each note
 *    against the current municipal or provincial source before launch, and
 *    re-check on a schedule. The pages tell owners to confirm the current
 *    requirements themselves, and that wording should stay.
 *
 * 3. DO NOT MASS-GENERATE THESE. There is intentionally no loop that fans a
 *    template across Canadian cities. Each record must carry content that is
 *    genuinely specific to the market, or it should not exist.
 */
export const serviceAreas: ServiceArea[] = [
  {
    slug: "waterloo-region",
    city: "Waterloo Region",
    province: "ON",
    active: true,
    summary:
      "Co-hosting and short-term rental management across Kitchener, Waterloo and Cambridge - the market our own managed properties sit in.",
    intro: [
      "Waterloo Region is where most of the homes we manage are: a townhome in Kitchener and a family house in Waterloo, both run by the team that would run yours. That is Airbnb property management for Kitchener-Waterloo as we actually do it, and everything below comes from operating here rather than from a market report.",
      "Demand is unusual for a mid-sized Ontario market because it is driven by institutions rather than tourism. The University of Waterloo's co-op calendar moves students in and out on four-month cycles, Wilfrid Laurier and Conestoga add their own terms, and the tech corridor around Uptown Waterloo brings contractors and relocating staff who need somewhere furnished for weeks rather than nights. The hospitals of the Waterloo Regional Health Network (the former Grand River and St. Mary's) add a steady stream of visiting families and travelling medical staff.",
      "That mix rewards a different strategy from a cottage or a downtown Toronto condo. The strongest months here are rarely the ones a nightly-rate model would predict, and for many properties a blend of longer stays and shorter gaps earns more than chasing weekend bookings.",
    ],
    areasServed: [
      "Kitchener",
      "Waterloo",
      "Cambridge",
      "Uptown Waterloo",
      "Clair Hills",
      "Downtown Kitchener",
      "Elmira and Woolwich",
      "Baden and Wilmot",
    ],
    localNotes: [
      {
        title: "The rules differ between Kitchener and Waterloo, and the gap is large",
        body:
          "Each city has its own page: [Airbnb management in Kitchener](/locations/kitchener) and [Airbnb management in Waterloo](/locations/waterloo). These are neighbouring cities with opposite regimes, so the address decides the strategy. The City of Waterloo licenses short-term rentals - defined as stays of 30 days or less - and requires that the owner lives in the unit, caps rentals at 275 days a year, and adds criminal record checks and further documentation for applications from 1 July 2026. Kitchener council rejected a proposed licensing programme in 2025 and currently has no equivalent licence. Confirm the current position with the city your property sits in before listing: this is the single most consequential local fact in the region, and it has changed more than once.",
      },
      {
        title: "Stays over 30 days are a different product, not a fallback",
        body:
          "Because Waterloo's licensing regime turns on the 30-day line, and because co-op terms and contract work run in months, mid-term furnished stays are a deliberate strategy here rather than what you do when nightly bookings dry up. They price differently, turn over far less often and attract a steadier guest - but they also change which platform, agreement and insurance you should be using. In the City of Waterloo they are not licence-free either: a rental of more than 30 days in a house, townhouse or other low-rise unit needs a long-term rental licence. Our [guide to mid-term rentals in Kitchener-Waterloo](/blog/mid-term-rentals-kitchener-waterloo) covers the details.",
      },
      {
        title: "The calendar follows the universities, not the summer",
        body:
          "Co-op terms begin in January, May and September, and the weeks around each transition are the busiest of the year. Convocation and Orientation create short, sharp peaks, and Oktoberfest fills the region in October. February and the back half of December are genuinely quiet. Pricing set to a generic Ontario seasonal curve misses all of this.",
      },
      {
        title: "Parking, stairs and winter are the recurring operational facts",
        body:
          "Much of the region's rental stock is multi-level townhouses and older houses with stairs between floors, which needs saying plainly in a listing rather than discovered on arrival. Driveway parking is a genuine selling point to guests driving in from Toronto, and winter brings snow clearing obligations that have to be somebody's named responsibility before December.",
      },
    ],
    highlightedServices: ["airbnb-co-hosting", "short-term-rental-management", "revenue-management", "property-care"],
    coordinates: { lat: 43.4516, lng: -80.4925 },
    heading: "Airbnb co-hosting in Kitchener, Waterloo and Cambridge",
    seoTitle: "Airbnb Co-Hosting in Kitchener-Waterloo",
    seoDescription:
      "Airbnb co-hosting and rental management in Kitchener, Waterloo and Cambridge, from the team that runs homes here. Waterloo and Kitchener rules explained.",
  },

  {
    slug: "kitchener",
    city: "Kitchener",
    province: "ON",
    active: true,
    propertyQuery: { city: "Kitchener" },
    guides: ["ontario-short-term-rental-rules", "how-much-does-an-airbnb-co-host-charge-canada"],
    summary:
      "Airbnb management and co-hosting in Kitchener, a city with no short-term rental licence today, where we run a two-bedroom townhome.",
    intro: [
      "Kitchener is where we run a modern two-bedroom townhome: three levels, free parking, a workspace and self check-in, minutes from Highway 7/8 and the 401. It is a good example of what works here, and running it is where the notes below come from.",
      "Kitchener's guests come for the same institutions that drive the rest of Waterloo Region, plus a few of its own. Both main hospitals of the Waterloo Regional Health Network are in Kitchener - WRHN @ Midtown (formerly Grand River Hospital) and WRHN @ Queen's Blvd. (formerly St. Mary's) - and bring visiting families and travelling medical staff. Conestoga College's main campus is in Doon, and the tech offices in Downtown Kitchener bring contractors and relocating staff who need a furnished place for weeks rather than nights. Oktoberfest fills the city in October.",
      "The biggest difference from Waterloo next door is the rulebook. Kitchener decided in 2025 not to license short-term rentals, so the question here is less whether a home may be listed and more how to run it well and stay a good neighbour. For Airbnb management in Kitchener that means clear house rules, quick replies to guests and turnovers that keep the home in good shape.",
    ],
    updatedAt: "2026-12-16",
    management: {
      heading: "Airbnb management in Kitchener, by a team that hosts here",
      intro: [
        "Viora Hosting runs short-term rentals in Kitchener for owners who would rather not handle the day-to-day. The listing stays in your own Airbnb account and Airbnb pays you directly. We take on the guest messages, pricing, cleaning, supplies and repairs, and send you a clear report every month.",
        "It starts with a visit to your home. We walk through it with you, stage it and get it ready for guests, and put our fee and the scope in writing before anything begins.",
      ],
      points: [
        {
          title: "Guests and arrivals",
          body: "Our Kitchener townhome runs on self check-in, so late arrivals off the 401 are not a problem. We set yours up the same way where the lock allows, and answer guests from first question to checkout.",
        },
        {
          title: "Pricing for Kitchener's calendar",
          body: "Oktoberfest, college terms, hospital visits and contract work all move demand here. We review rates and minimum stays against what is coming up, not one flat price for the year.",
        },
        {
          title: "Cleaning and turnovers",
          body: "Turnovers are booked against the live calendar and done to a written checklist, with supplies restocked and any damage photographed the same day.",
        },
        {
          title: "Good-neighbour rules",
          body: "With no City licence, complaints go through the noise and property by-laws. We set clear quiet hours, guest limits and parking instructions, and deal with problems early.",
        },
      ],
    },
    faqs: [
      {
        question: "Do I need a licence to run an Airbnb in Kitchener?",
        answer:
          "Not from the City today. Council decided in June 2025 not to license short-term rentals, and we found no newer decision when we checked in December 2026. Zoning, the Fire Code, condo rules, insurance and tax still apply, so confirm with the City before you list.",
      },
      {
        question: "Can I rent out a Kitchener home I do not live in?",
        answer:
          "The City has no rule that a short-term rental must be your main home, which is the big difference from Waterloo next door. Your zoning, condo declaration, mortgage or lease, and insurance can still limit it, so check those first.",
      },
      {
        question: "How much does Airbnb management cost in Kitchener?",
        answer:
          "It depends on the home and how much you hand over, so we do not publish one price. We visit the home, then give you the fee and exactly what it covers in writing. The estimate is free and there is no obligation.",
      },
      {
        question: "Can you take over a Kitchener listing I already have?",
        answer:
          "Yes. The listing stays in your account, so it keeps its reviews and history. We join as co-host and agree any changes to the photos, pricing or house rules with you first.",
      },
      {
        question: "Do you manage longer stays in Kitchener too?",
        answer:
          "Yes. Furnished stays of a month or more suit travelling medical staff, contractors and families between homes. They need a different agreement and insurance from nightly stays, so we look at which fits your home before listing it.",
      },
    ],
    areasServed: [
      "Downtown Kitchener",
      "Victoria Park",
      "Belmont Village",
      "Forest Heights",
      "Doon and Pioneer Park",
      "Stanley Park",
      "Laurentian Hills",
      "Huron Park",
    ],
    localNotes: [
      {
        title: "No City licence, for now",
        body:
          "On 23 June 2025 Kitchener City Council decided not to pursue a licensing programme for short-term rentals. When we last checked, in December 2026, there was no newer decision, so there is no City licence, principal-residence rule or night cap. Complaints are handled through existing by-laws such as the Noise By-law and the Property Standards By-law. Council could revisit this, so confirm the current position with the City before you list.",
      },
      {
        title: "No licence does not mean no rules",
        body:
          "Zoning, the Ontario Fire Code, your condo documents and your insurance policy all still apply, and so does tax: income tax on what the home earns and, once accommodation revenue passes $30,000 over four calendar quarters, GST/HST registration. A condo declaration can prohibit short stays even where the City does not.",
      },
      {
        title: "Accommodation tax: check before you list",
        body:
          "Airbnb's help centre lists a municipal accommodation tax it collects in the Waterloo Regional Tourism District, which includes Kitchener. We could not confirm the short-term rental rate on an official City or Region page, so check your platform's tax settings and ask the City.",
      },
      {
        title: "Townhouses, stairs and winter",
        body:
          "Much of Kitchener's rental stock is multi-level townhouses, including the one we run, so stairs need saying plainly in the listing rather than discovered on arrival. Free driveway parking matters to guests driving in on the 401, and snow clearing has to be somebody's named job before December.",
      },
    ],
    highlightedServices: ["airbnb-co-hosting", "short-term-rental-management", "guest-communication", "property-care"],
    coordinates: { lat: 43.45, lng: -80.49 },
    heading: "Airbnb management and co-hosting in Kitchener",
    seoTitle: "Airbnb Management in Kitchener, Ontario",
    seoDescription:
      "Airbnb management in Kitchener, Ontario, by a team that hosts here: guests, pricing, cleaning and upkeep. We visit your home and quote in writing.",
  },

  {
    slug: "waterloo",
    city: "Waterloo",
    province: "ON",
    active: true,
    propertyQuery: { city: "Waterloo" },
    guides: ["ontario-short-term-rental-rules", "how-much-does-an-airbnb-co-host-charge-canada"],
    summary:
      "Airbnb management and co-hosting in Waterloo, where a licence, an owner-occupancy rule and a 275-day cap apply, and where we run a three-bedroom house.",
    intro: [
      "Waterloo is where we run a pet-friendly three-bedroom house minutes from the University of Waterloo and Wilfrid Laurier. It is a family-sized home, which is what this city's guests most often ask for.",
      "Demand follows the universities and the tech sector rather than tourism. Co-op terms at the University of Waterloo start in January, May and September, Laurier adds its own calendar, and Uptown Waterloo and the research park bring contractors, researchers and relocating staff who stay for weeks. Move-in weekends and convocation bring visiting families.",
      "Waterloo also has one of the stricter regimes in the region. Before pricing or photos, the first question for an Airbnb co-host in Waterloo is whether your home can be licensed, and that depends on whether you live in it.",
    ],
    updatedAt: "2026-12-16",
    management: {
      heading: "Airbnb management in Waterloo, by a team that hosts here",
      intro: [
        "Viora Hosting looks after short-term rentals in Waterloo for homeowners: guest messages, pricing, cleaning, supplies and repairs, with a clear report every month. The listing stays in your own Airbnb account and Airbnb pays you directly.",
        "It starts with a visit to your home. We walk through it with you, talk through whether the City can license it, and stage it so it is ready for guests. Our fee and the scope are in writing before anything begins.",
      ],
      points: [
        {
          title: "The licence question first",
          body: "We go through the City's checklist with you before talking about photos or pricing: who lives there, the floor and parking plans, the inspections and the record check. The application is yours to make, and the listing waits until the licence is in place.",
        },
        {
          title: "Pricing for the university calendar",
          body: "Co-op terms turn over in January, May and September, and move-in and convocation weekends fill early. We set rates and minimum stays around those dates, and plan which nights to use within the 275-day cap.",
        },
        {
          title: "Homes set up for families",
          body: "Our Waterloo house has three queen bedrooms, two living areas and a fenced yard, and it takes pets. Visiting parents and relocating families look for exactly that, so we help you show what your home does well.",
        },
        {
          title: "Cleaning and upkeep",
          body: "Turnovers are booked against the live calendar and done to a written checklist. Small repairs go ahead within a limit you set, and anything bigger comes to you first.",
        },
      ],
    },
    faqs: [
      {
        question: "Do I need a licence to run an Airbnb in Waterloo?",
        answer:
          "Yes, for stays of 30 days or less. New licences cost $460 to $600 for houses, townhouses and secondary units (Class B) and $520 to $675 for apartments (Class S), depending on bedrooms. You must have the licence before you advertise.",
      },
      {
        question: "Can I Airbnb a Waterloo house I do not live in?",
        answer:
          "Not for stays of 30 days or less. The City says you cannot operate a short-term rental if you do not live in the unit. Stays of more than 30 days are possible, but most homes then need the City's long-term rental licence instead.",
      },
      {
        question: "How many nights a year can I rent out my Waterloo home?",
        answer:
          "Up to 275 days a year with a short-term rental licence, with no single stay longer than 30 days and no more than five bedrooms.",
      },
      {
        question: "How much does Airbnb management cost in Waterloo?",
        answer:
          "It depends on the home and how much you hand over, so we do not publish one price. We visit the home, then give you the fee and exactly what it covers in writing. The estimate is free and there is no obligation.",
      },
      {
        question: "When is Waterloo busiest for short-term rentals?",
        answer:
          "Around the start of university terms in January, May and September, at convocation, and during Oktoberfest in October. February and late December are usually quiet, which is when pricing and longer stays matter most.",
      },
    ],
    areasServed: [
      "Uptown Waterloo",
      "Clair Hills",
      "Beechwood",
      "Laurelwood",
      "Columbia Forest",
      "Lakeshore",
      "Northdale and the university district",
      "Eastbridge",
    ],
    localNotes: [
      {
        title: "A licence, and the owner must live there",
        body:
          "The City of Waterloo licenses any rental of 30 days or less under its Rental Housing Licensing By-law, revised from 1 July 2026. The owner must live in the unit (the by-law counts people holding at least 33% of the title), and tenants cannot license a short-term rental. Class B covers houses, townhouses and secondary units; Class S covers apartments.",
      },
      {
        title: "275 days a year, 30 days a stay, five bedrooms",
        body:
          "A licensed home can be rented for up to 275 days a year, for no more than 30 days per stay, with up to five bedrooms. New Class B licences cost from $460 to $600 and Class S from $520 to $675; renewals cost less. From 1 July 2026 new applications also need a criminal record check, photo ID and a heating appliance inspection or declaration.",
      },
      {
        title: "Over 30 days is a different product",
        body:
          "Because the short-term licence turns on the 30-day line, furnished stays of a month or more for co-op students, researchers and relocating staff are a strategy of their own here, not a fallback. They are not licence-free: the City requires a long-term rental licence for any rental of more than 30 days outside large apartment buildings (Class A if you do not live there, from $520 new). Our [guide to mid-term rentals in Kitchener-Waterloo](/blog/mid-term-rentals-kitchener-waterloo) covers the details.",
      },
      {
        title: "Condos need a letter, and the licence comes first",
        body:
          "Apartment (Class S) applicants need a letter from the building owner, property manager or condo board confirming short-term rentals are allowed. The by-law also prohibits advertising a short-term rental without a licence, so get the licence before the listing goes live. These rules changed in 2026; confirm the current position with the City.",
      },
    ],
    highlightedServices: ["airbnb-co-hosting", "short-term-rental-management", "revenue-management", "property-care"],
    coordinates: { lat: 43.46, lng: -80.52 },
    heading: "Airbnb management and co-hosting in Waterloo, Ontario",
    seoTitle: "Airbnb Management in Waterloo, Ontario",
    seoDescription:
      "Airbnb management in Waterloo, Ontario: guests, pricing, cleaning and upkeep by a team that hosts here, plus the City licence and 275-day cap explained.",
  },

  {
    slug: "london-ontario",
    city: "London",
    province: "ON",
    active: true,
    summary:
      "Airbnb, vacation and short-term rental management in London, Ontario, under one of the province's more detailed licensing regimes, where we run a three-bedroom townhouse.",
    intro: [
      "London is where we manage a three-bedroom townhouse that sleeps six, with two living areas and a dedicated workspace. It is the kind of home this city's guests ask for, and running it is how we know what the market actually needs.",
      "Demand here is driven less by tourism than by institutions. Western University and Fanshawe College bring visiting families at move-in, convocation and homecoming, and the London Health Sciences Centre hospitals and St. Joseph's draw patients' families and travelling medical staff throughout the year. Its position on the Highway 401 and 402 corridor brings contractors and people relocating who need a furnished place for weeks rather than nights.",
      "London also licenses short-term rentals more tightly than many Ontario cities, and the rules changed again on 1 October 2026. For owners, the first question is whether a property can be licensed at all, and only then how to run it well.",
    ],
    updatedAt: "2026-12-16",
    management: {
      heading: "Airbnb and vacation rental management in London, by a team that hosts here",
      intro: [
        "Viora Hosting manages Airbnbs and other short-term rentals in London, Ontario, for homeowners who want the income without the day-to-day. The listing stays in your own Airbnb account and Airbnb pays you directly. We take on the guest messages, pricing, cleaning, supplies and repairs, and send you a clear report every month.",
        "It starts with a visit to your home. We walk through it with you, stage it and get it ready for guests, and put our fee and the scope in writing before anything begins.",
      ],
      points: [
        {
          title: "Licence-ready from the start",
          body: "We go through the City's list with you before the listing goes live: the floor plan, the emergency contact, the two inspections and the licence number that every ad must show. The application is yours to make.",
        },
        {
          title: "Pricing for London's calendar",
          body: "Western and Fanshawe move-in, homecoming and convocation fill the city, while hospital visits bring guests all year. We set rates and minimum stays around those dates, not one flat price.",
        },
        {
          title: "Room for groups and families",
          body: "Our London townhouse sleeps six, with two living areas, an office and a gas fireplace. We know what groups ask before they book here, and we write and photograph your listing to answer it.",
        },
        {
          title: "Cleaning, supplies and repairs",
          body: "Turnovers are booked against the live calendar and done to a written checklist. Small repairs go ahead within a limit you set, and anything bigger comes to you first.",
        },
      ],
    },
    faqs: [
      {
        question: "Do I need a licence to run an Airbnb in London, Ontario?",
        answer:
          "Yes, for stays of 28 days or less, and you need it before you advertise. The first year costs $552: $201 for the licence and a one-time $351 for the property standards and fire inspections. After that it is $201 a year. The licence number must appear in every listing.",
      },
      {
        question: "Can I Airbnb a London house I do not live in?",
        answer:
          "Not for stays of 28 days or less. The City ties the licence to your resident address, the place you normally live. It may also allow one other legal unit on that same property, such as a basement apartment. Ask the City about your address before you spend money on it.",
      },
      {
        question: "What tax do guests pay on a London short-term rental?",
        answer:
          "A 5% Municipal Accommodation Tax plus HST on the room cost, shown as a separate line on the guest's receipt. Check whether your booking platform collects it for you. If it does not, sending it in is your job as the licence holder.",
      },
      {
        question: "How much does Airbnb management cost in London?",
        answer:
          "It depends on the home and how much you hand over, so we do not publish one price. We visit the home, then give you the fee and exactly what it covers in writing. The estimate is free and there is no obligation.",
      },
      {
        question: "Can you take over a London listing I already have?",
        answer:
          "Yes. The listing stays in your account, so it keeps its reviews and history. We join as co-host and agree any changes to the photos, pricing or house rules with you first.",
      },
    ],
    areasServed: [
      "Downtown London",
      "Old East Village",
      "Wortley Village",
      "Old North",
      "Masonville",
      "Hyde Park",
      "Byron",
      "Westmount",
      "White Oaks",
    ],
    localNotes: [
      {
        title: "The licence is tied to where you live",
        body:
          "London requires a Short-Term Accommodation Provider Licence before you advertise or host a stay of 28 days or less, and the rental must be at your resident address - the place you normally live, owned or rented. From 1 October 2026 each provider is limited to one short-term accommodation and one licence. In practice, a London investment property you do not live in cannot be licensed for short stays. The licence number must appear in every listing. Confirm the current requirements with the City of London before you list: this regime has changed more than once.",
      },
      {
        title: "Inspections and an emergency contact come with the licence",
        body:
          "Since 31 March 2026 every short-term accommodation has had to pass a property standards inspection and a fire safety inspection. Unhosted rentals are limited to five bedrooms, and a local emergency contact must be able to attend within one hour. Condo owners need written authorization from the board and renters need it from their landlord before applying.",
      },
      {
        title: "Accommodation tax: 5% plus HST",
        body:
          "London charges a 5% Municipal Accommodation Tax on the room cost of short stays, plus HST, shown as a separate line on the guest's receipt. That was the rate on the City's licensing and tax pages when we checked in December 2026. Do not assume the platform collects it for you here.",
      },
      {
        title: "Mid-term stays suit this market",
        body:
          "Because the short-term licence turns on stays of 28 days or less, and because hospital rotations, relocations and contract work run in months, furnished stays of a month or more are a genuine strategy in London rather than a fallback. They price differently and turn over far less often, and they change which platform, agreement and insurance you should use.",
      },
    ],
    highlightedServices: ["airbnb-co-hosting", "short-term-rental-management", "guest-communication", "property-care"],
    coordinates: { lat: 42.9849, lng: -81.2453 },
    heading: "Airbnb management and co-hosting in London, Ontario",
    seoTitle: "Airbnb Management in London, Ontario",
    seoDescription:
      "Airbnb and vacation rental management in London, Ontario: guests, pricing, cleaning and upkeep by a team that hosts here. We visit and quote in writing.",
  },

  {
    slug: "toronto",
    city: "Toronto",
    province: "ON",
    active: true,
    summary:
      "Condos and houses, in a market shaped by principal-residence rules and building bylaws.",
    intro: [
      "Toronto is a dense, year-round market with steady business travel, a heavy events calendar and one of the most tightly regulated short-term rental regimes in the country. That combination rewards owners who run a genuinely professional operation and punishes those who treat it casually.",
      "The practical constraints here are less about demand and more about permission. Whether a property can be let short-term at all depends on the city's registration regime, the condominium declaration and rules, and in some buildings a blanket prohibition that no amount of listing work can get around.",
      "We do not run a home in Toronto yet; the homes we manage today are in Waterloo, Kitchener and London. For a Toronto owner the work would be the operational side: guest communication that holds up against a demanding guest base, turnovers that fit around tight condo booking windows for elevators and loading bays, and listings that compete on clarity rather than price alone.",
    ],
    areasServed: [
      "Downtown and the Financial District",
      "Harbourfront and CityPlace",
      "King West and Liberty Village",
      "The Annex and Yorkville",
      "Leslieville and Riverside",
      "Midtown and Yonge-Eglinton",
      "North York centre",
      "Etobicoke lakeshore",
    ],
    localNotes: [
      {
        title: "Registration and principal residence",
        body:
          "Toronto operates a short-term rental registration regime, and entire-home rentals are tied to the operator's principal residence with an annual night cap. Registration numbers must appear on listings. Confirm current requirements and your own eligibility directly with the City of Toronto before listing - we will not take on a property that cannot be let lawfully.",
      },
      {
        title: "Condominium rules override everything",
        body:
          "Many downtown buildings restrict or prohibit short-term rentals in their declaration or rules, independently of what the city allows. Check your declaration and any board rules before you spend money on the unit. A building ban is the single most common reason a Toronto short-term rental plan does not proceed.",
      },
      {
        title: "Municipal Accommodation Tax",
        body:
          "Toronto applies a Municipal Accommodation Tax to short-term stays. Where a platform collects and remits it on your behalf, it still needs to be reflected correctly in your pricing and records.",
      },
      {
        title: "Operational realities",
        body:
          "Elevator and loading-dock bookings, concierge access procedures and visitor parking limits all shape how a turnover actually runs in a Toronto tower. Buildings with tight windows need cleaning scheduled days in advance, not the morning of.",
      },
    ],
    highlightedServices: ["airbnb-co-hosting", "listing-optimization", "guest-communication"],
    coordinates: { lat: 43.6532, lng: -79.3832 },
    seoTitle: "Airbnb Management & Co-Hosting in Toronto",
    seoDescription:
      "Short-term rental co-hosting and property management for Toronto owners. Guest communication, turnovers, listing optimization and condo-aware operations.",
  },

  {
    slug: "vancouver",
    city: "Vancouver",
    province: "BC",
    active: true,
    summary:
      "A market where provincial and city rules tightly define what can be let.",
    intro: [
      "Vancouver has consistent visitor demand across the year and a short-term rental framework that is among the strictest in Canada. British Columbia's provincial legislation and the city's own licensing regime both apply, and the two do not always work the same way.",
      "For owners, this means the first question is never how to price the property. It is whether the property qualifies at all, and under which set of rules.",
      "Where a property does qualify, the work is familiar: presenting it properly, holding a high standard of cleanliness in a competitive market, and responding to guests quickly enough that reviews stay strong. We do not run a home in Vancouver yet, so the first conversation is about which rules apply to yours.",
    ],
    areasServed: [
      "Downtown and Coal Harbour",
      "West End",
      "Yaletown",
      "Kitsilano",
      "Mount Pleasant",
      "Commercial Drive",
      "East Vancouver",
      "North Vancouver",
    ],
    localNotes: [
      {
        title: "Principal residence and licensing",
        body:
          "British Columbia's short-term rental legislation restricts short-term rentals to a host's principal residence in most communities, and the City of Vancouver requires a business licence with the licence number displayed on listings. There is also a provincial registry requirement for hosts. Verify your current obligations with both the province and the city before listing.",
      },
      {
        title: "Strata rules",
        body:
          "Strata corporations can restrict or prohibit short-term rentals, and strata bylaws apply regardless of whether you hold a city licence. Check your bylaws before committing to a short-term letting strategy.",
      },
      {
        title: "Seasonality is milder than it looks",
        body:
          "Vancouver's peak runs through the summer, but conferences, cruise season and a mild winter keep shoulder-season demand more usable than in most Canadian markets. Pricing set purely around July and August tends to leave the rest of the year underperforming.",
      },
      {
        title: "Parking is a booking factor",
        body:
          "Many Vancouver units have no parking or a single stall, and guests arriving by car treat that as a deciding detail. Getting it stated clearly and accurately in the listing prevents a predictable category of complaint.",
      },
    ],
    highlightedServices: ["airbnb-co-hosting", "guest-communication", "revenue-management"],
    coordinates: { lat: 49.2827, lng: -123.1207 },
    seoTitle: "Airbnb Management & Co-Hosting in Vancouver",
    seoDescription:
      "Short-term rental co-hosting and management for Vancouver property owners, with licensing-aware operations, guest support and listing optimization.",
  },

  {
    slug: "montreal",
    city: "Montreal",
    province: "QC",
    active: true,
    summary:
      "Provincial registration, and demand that swings hard with the festival calendar.",
    intro: [
      "Montreal is one of Canada's strongest leisure markets, with a summer festival season that concentrates demand into a few months and a guest mix that skews heavily toward short city breaks.",
      "It is also a market with a distinct regulatory structure: Quebec operates a provincial registration regime for tourist accommodation, with registration numbers required on listings, alongside borough-level zoning rules that decide where short-term letting is permitted at all.",
      "We do not run a home in Montreal yet. For a Montreal owner the focus would be operations, guest communication and seasonal pricing, with attention to the bilingual expectations of a significant share of guests.",
    ],
    areasServed: [
      "Le Plateau-Mont-Royal",
      "Ville-Marie and downtown",
      "Mile End",
      "Griffintown",
      "Old Montreal",
      "Rosemont-La Petite-Patrie",
      "Verdun",
    ],
    localNotes: [
      {
        title: "Provincial registration",
        body:
          "Quebec requires tourist accommodation establishments to be registered, with the registration number displayed on listings. Platforms are required to check for it. Confirm the current process and your eligibility with the relevant provincial authority before listing.",
      },
      {
        title: "Borough zoning decides where letting is allowed",
        body:
          "Montreal's boroughs set their own rules about where short-term rental is permitted, and the answer can change from one street to the next. Check the zoning for the specific address rather than assuming a neighbourhood-wide rule.",
      },
      {
        title: "Sharp seasonality",
        body:
          "Summer and the festival calendar carry the year, and winter is materially quieter outside specific events. Flat annual pricing leaves money on the table in July and leaves the calendar empty in February.",
      },
      {
        title: "Bilingual guests",
        body:
          "A meaningful share of guests arrive from within Quebec and expect to be able to deal with the property in French. Listings and guest communication that only work in English put those bookings at a disadvantage.",
      },
    ],
    highlightedServices: ["airbnb-co-hosting", "revenue-management", "guest-communication"],
    coordinates: { lat: 45.5019, lng: -73.5674 },
    seoTitle: "Airbnb Management & Co-Hosting in Montreal",
    seoDescription:
      "Short-term rental co-hosting and management for Montreal owners: registration-aware operations, seasonal pricing and bilingual guest communication.",
  },

  {
    slug: "calgary",
    city: "Calgary",
    province: "AB",
    active: true,
    summary:
      "A licensed market with strong event and corporate demand.",
    intro: [
      "Calgary is a comparatively accessible short-term rental market: licensing is required but the framework is workable, and the city does not impose the principal-residence restrictions found in Toronto or Vancouver.",
      "Demand has two distinct drivers. Corporate and relocation stays run through the year and favour longer bookings, well-equipped kitchens and a proper workspace. Event demand spikes hard around the Stampede and major conferences, and rewards owners who price for it deliberately.",
      "The property types that work here are also broader than in the dense eastern markets - townhouses and whole houses are viable in a way they often are not downtown. We do not run a home in Calgary yet; the homes we manage today are in Waterloo, Kitchener and London, Ontario.",
    ],
    areasServed: [
      "Beltline and downtown",
      "Kensington and Hillhurst",
      "Inglewood and Ramsay",
      "Bridgeland",
      "Mission and Cliff Bungalow",
      "Marda Loop",
      "University district",
    ],
    localNotes: [
      {
        title: "Business licensing",
        body:
          "Calgary requires a short-term rental business licence, with tiering based on the number of rooms or units. Licence numbers are expected on listings. Confirm the current requirements, fees and inspection obligations with the City of Calgary.",
      },
      {
        title: "Event demand is concentrated and predictable",
        body:
          "Stampede week and major conference dates are known well in advance. Properties priced on a flat annual rate consistently underprice these periods; properties priced only for them sit empty the rest of the year.",
      },
      {
        title: "Longer corporate stays",
        body:
          "Relocation and project-based stays of two weeks to two months are a real segment here. Properties set up for them - laundry, workspace, parking, a real kitchen - can build a more stable calendar than pure weekend letting.",
      },
      {
        title: "Winter operations",
        body:
          "Snow clearing on walkways and driveways is an operational obligation, not a nice-to-have, and it is a common source of complaints and safety risk at self-check-in properties.",
      },
    ],
    highlightedServices: ["short-term-rental-management", "revenue-management", "property-care"],
    coordinates: { lat: 51.0447, lng: -114.0719 },
    seoTitle: "Airbnb Management & Co-Hosting in Calgary",
    seoDescription:
      "Short-term rental co-hosting and property management for Calgary owners: licensing-aware operations, event pricing and longer corporate stays.",
  },

  {
    slug: "muskoka",
    city: "Muskoka",
    province: "ON",
    active: true,
    summary:
      "A short season, stretched suppliers and township rules that differ.",
    intro: [
      "Muskoka concentrates most of its revenue into a short summer, with a shoulder season that works for the right property and a winter that does not work for most. That shape changes almost everything about how a property should be priced and run.",
      "It is also a market where operations are genuinely hard. Cleaners and trades are booked out months ahead in July and August, drive times between properties are long, and cottages carry systems - wells, septic, docks, propane, generators - that a city apartment does not have.",
      "We have not run a Muskoka cottage yet. One needs seasonal routines built in from the start: opening and closing, systems checks between bookings, and guest expectations set properly before a family drives two and a half hours to get there.",
    ],
    areasServed: [
      "Township of Muskoka Lakes",
      "Bracebridge",
      "Gravenhurst",
      "Huntsville",
      "Port Carling",
      "Bala",
      "Lake of Bays",
    ],
    localNotes: [
      {
        title: "Township-level licensing",
        body:
          "Short-term rental rules in Muskoka are set township by township, and several townships operate licensing or registration regimes with occupancy limits and inspection requirements. Confirm the rules for the specific township your property sits in - they are not uniform across the region.",
      },
      {
        title: "Supplier capacity is the real constraint",
        body:
          "In peak season, cleaning and maintenance capacity is the limiting factor, not demand. Turnovers need to be locked in early, and a property without a committed cleaner going into June is a problem waiting to happen.",
      },
      {
        title: "Cottage systems need seasonal attention",
        body:
          "Water systems, septic, docks and heating all require opening and closing routines. Most serious mid-season failures at cottage properties trace back to something skipped at opening.",
      },
      {
        title: "Fire bans and weather",
        body:
          "Fire bans are common in dry summers and guests routinely arrive expecting a fire pit. Communicating restrictions in advance, and having a plan for storm-related power cuts and road conditions, avoids a predictable set of complaints.",
      },
    ],
    highlightedServices: ["vacation-rental-management", "property-care", "revenue-management"],
    coordinates: { lat: 45.0333, lng: -79.4167 },
    heading: "Cottage rental management in Muskoka",
    seoTitle: "Muskoka Cottage Rental Management",
    seoDescription:
      "Vacation rental management for Muskoka cottage owners: seasonal opening and closing, turnover coordination, guest support and seasonal pricing.",
  },

  {
    slug: "whistler",
    city: "Whistler",
    province: "BC",
    active: true,
    summary:
      "Zoning-defined, two strong seasons, and guests who expect a lot.",
    intro: [
      "Whistler is one of the few Canadian markets with two genuine peak seasons: winter for the mountain, summer for the bike park and the trail network. That makes the annual calendar more workable than most resort markets, and it makes pricing more complicated.",
      "The defining constraint here is zoning. Whether a property may be let nightly is determined by its zoning and covenants, not by a licence you can apply for after the fact. Owners buying into the market should establish this before purchase, not after.",
      "Guest expectations are also high. Visitors are paying resort rates and comparing against hotels, so presentation, cleanliness and responsiveness carry more weight than in most markets. We do not run a home in Whistler yet, so we would start by confirming your zoning.",
    ],
    areasServed: [
      "Whistler Village and Village North",
      "Upper Village and Blackcomb Benchlands",
      "Creekside",
      "Whistler Cay",
      "Alpine Meadows",
      "Nordic and Bayshores",
    ],
    localNotes: [
      {
        title: "Zoning determines whether nightly rental is permitted",
        body:
          "In Whistler, the right to rent nightly attaches to the property's zoning and covenants rather than to a licence any owner can obtain. Confirm the zoning for the specific property with the Resort Municipality of Whistler, and check any strata bylaws, before planning a short-term rental.",
      },
      {
        title: "Two peaks, two operations",
        body:
          "Winter brings ski gear, drying needs and snow clearing. Summer brings bikes, storage needs and different guest groups. Properties set up for only one season leave the other underperforming.",
      },
      {
        title: "Winter access is an operational risk",
        body:
          "The Sea to Sky Highway closes or slows in bad weather, guests arrive late, and turnover timing slips. Contingency communication matters more here than in city markets.",
      },
      {
        title: "Resort-standard expectations",
        body:
          "At resort nightly rates, guests compare the property against hotels. Small failures in cleanliness or response time cost proportionally more in reviews here than they would in a lower-priced market.",
      },
    ],
    highlightedServices: ["vacation-rental-management", "property-care", "guest-communication"],
    coordinates: { lat: 50.1163, lng: -122.9574 },
    heading: "Vacation rental management in Whistler",
    seoTitle: "Whistler Vacation Rental Management",
    seoDescription:
      "Short-term rental management for Whistler owners: zoning-aware advice, two-season operations, turnover coordination and guest support.",
  },

  {
    slug: "ontario",
    city: "Ontario",
    province: "ON",
    scope: "province",
    active: true,
    propertyQuery: { province: "ON" },
    guides: ["ontario-short-term-rental-rules", "airbnb-taxes-canada", "how-much-does-an-airbnb-co-host-charge-canada"],
    summary:
      "Short-term rental management across Ontario, where every city sets its own rules. We run homes in Waterloo, Kitchener and London.",
    intro: [
      "Ontario has no single short-term rental law. The province leaves licensing to municipalities, so the rules for an Airbnb in Toronto have little in common with those for a townhouse in Kitchener or a cottage in Muskoka. The homes we run today are in Waterloo, Kitchener and London, and we take on owners anywhere in the province.",
      "That makes the address the first thing we ask about. Some cities only allow short-term rentals in the home you live in, some cap the nights, and Kitchener has decided not to license them at all. The city guides below cover the places we know best, and our guide to Ontario short-term rental rules compares eight markets side by side.",
      "Across the province, short-term rental management is the same job: a listing that is accurate, guests who get quick answers, turnovers that hold the standard, and pricing that follows the local calendar rather than a generic one.",
    ],
    areasServed: [
      "Kitchener",
      "Waterloo",
      "Cambridge",
      "London",
      "Toronto",
      "Muskoka",
      "Anywhere else in Ontario, on request",
    ],
    localNotes: [
      {
        title: "Rules are set city by city",
        body:
          "Toronto, Waterloo and London all tie short stays to the home you live in. Toronto caps entire-home rentals at 180 nights a year and Waterloo at 275 days, while Kitchener has no City licence at all. Check the rules for your exact address before you buy or list, and expect them to change.",
      },
      {
        title: "Condo documents can override a licence",
        body:
          "The Condominium Authority of Ontario states that condo corporations can restrict short-term rentals through their governing documents. If your declaration or rules prohibit short stays, a City licence will not help.",
      },
      {
        title: "HST and accommodation tax",
        body:
          "The CRA requires GST/HST registration once accommodation-sharing revenue passes $30,000 over four calendar quarters, and platforms collect it for hosts who are not registered. Many Ontario cities also charge a municipal accommodation tax, at different rates and not always collected by the platform.",
      },
      {
        title: "Non-compliant rentals lose tax deductions",
        body:
          "For tax years after 2023, the CRA denies income-tax deductions for the expenses of a short-term rental that does not meet its municipal or provincial licensing rules, prorated by the days it was non-compliant. Running without a required licence can cost more than the fine.",
      },
    ],
    highlightedServices: ["airbnb-co-hosting", "short-term-rental-management", "vacation-rental-management", "revenue-management"],
    heading: "Short-term rental management in Ontario",
    seoTitle: "Short-Term Rental Management in Ontario",
    seoDescription:
      "Short-term rental management across Ontario, from the team running homes in Waterloo, Kitchener and London. City rules, licences and tax explained.",
  },
];

export function getServiceArea(slug: string): ServiceArea | undefined {
  return serviceAreas.find((area) => area.slug === slug && area.active);
}

/** Active city-level pages, for the lists of places around the site. */
export function activeServiceAreas(): ServiceArea[] {
  return serviceAreas.filter((area) => area.active && area.scope !== "province");
}

/** Active province hub pages (e.g. Ontario). */
export function activeProvinceHubs(): ServiceArea[] {
  return serviceAreas.filter((area) => area.active && area.scope === "province");
}

export function provinceHub(province: ServiceArea["province"]): ServiceArea | undefined {
  return activeProvinceHubs().find((area) => area.province === province);
}

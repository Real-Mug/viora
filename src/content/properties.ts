import { amenities } from "@/lib/data/amenities";
import manifest from "@/lib/data/image-manifest.json";
import type { Property, PropertyImage } from "@/lib/types/property";

/**
 * PROPERTY RECORDS
 * ----------------------------------------------------------------------------
 * This is the only file to edit when adding or updating a property. Nothing
 * here is hardcoded into a component, and the repository in src/lib/data is
 * built to page and filter over hundreds of these records.
 *
 * Every record below is REAL inventory, transcribed from the live Airbnb
 * listings linked in `airbnbUrl`. None carries `isPlaceholder`, so all are
 * published in every content mode.
 *
 * Rules that apply when editing these, or adding a third:
 *
 *   - Copy comes from the host's own listing text. Do not embellish it.
 *   - `pricing` is deliberately ABSENT. Airbnb only quotes a nightly rate once
 *     dates are chosen, so there is no single honest "from $X" to publish. The
 *     UI handles a missing `pricing` by pointing at Airbnb for live rates.
 *     Do not invent a number to fill the gap.
 *   - `houseRules` repeats only what the host states in their own description.
 *     The full rule set lives on Airbnb and is linked from the property page.
 *   - `externalRating` is copied from the public listing page, with the date it
 *     was checked. Re-check it when you touch the record; it will drift.
 *   - Photography is the host's own, taken from the Airbnb listing in the same
 *     order, and converted to WebP with the longest edge at 1600px. Each
 *     photo keeps its own shape; width and height come from the image manifest.
 *
 * To add a property: copy a record, replace every field with verified
 * information, and put photography in /public/images/properties/<slug>/.
 * Guest reviews live in src/content/reviews.ts and must come from a real source.
 */

const IMAGE_SIZES = manifest as Record<string, { width: number; height: number }>;

/** A photo's real pixel size, from the manifest that scripts/generate-image-variants.mjs writes. */
function dimensions(slug: string, file: string) {
  return IMAGE_SIZES[`/images/properties/${slug}/${file}`] ?? { width: 1600, height: 1200 };
}

/** Builds the image set for a property from the files in /public/images/properties/<slug>/. */
function imageSet(slug: string, shots: { file: string; alt: string; caption?: string }[]): PropertyImage[] {
  return shots.map((shot, index) => ({
    src: `/images/properties/${slug}/${shot.file}`,
    alt: shot.alt,
    width: dimensions(slug, shot.file).width,
    height: dimensions(slug, shot.file).height,
    isCover: index === 0,
    caption: shot.caption,
  }));
}

const CREATED = "2026-09-20T00:00:00.000Z";
const UPDATED = "2026-09-20T00:00:00.000Z";

/** The date the Airbnb ratings below were last read off the listing pages. */
const RATINGS_CHECKED = "2026-09-20";

export const propertyRecords: Property[] = [
  /*
   * The spotlight home: shown large on the homepage and first in every list.
   * A new listing with no reviews yet, so `externalRating` is absent. The
   * exterior photo has the house-number plaque blurred so no address is shown.
   */
  {
    id: "prop-waterloo-pool-house",
    slug: "4br-pool-house-waterloo",
    name: "4-Bedroom Pool House with Pergola Bar, Waterloo",
    summary:
      "A four-bedroom house in Waterloo's quiet Clair Hills with a heated seasonal pool, a pergola bar and covered patio, a king suite and 3.5 bathrooms. Sleeps six.",
    description: [
      "A bright, modern four-bedroom house in Clair Hills, a quiet residential neighbourhood on Waterloo's west side. The backyard is the centrepiece: a heated outdoor pool, open seasonally, with a pergola bar, a covered patio, patio furniture and string lights, backing onto open green space.",
      "Inside, the primary suite has a king bed, its own ensuite bathroom, a large walk-in closet and a dedicated workspace. The second bedroom has a queen bed, a desk and a full bathroom next door, and two further bedrooms have single beds. In all there are three full bathrooms and a half bathroom, one of them with a corner jetted tub.",
      "The open-concept living room has comfortable sofas and a TV with Netflix, the kitchen is fully stocked down to the pots, pans and spices, and there is in-home laundry, central air, a fireplace, fast Wi-Fi and free parking. Check-in is self-service with a smart lock.",
      "The Boardwalk's shops, restaurants and gym are 5 to 10 minutes away, as are the University of Waterloo, Wilfrid Laurier, Conestoga College and the expressway.",
      "Please note there are exterior security cameras on the property, and quiet hours start at 10 p.m.",
    ],
    location: {
      city: "Waterloo",
      region: "Waterloo Region",
      province: "ON",
      country: "CA",
      coordinates: { lat: 43.45, lng: -80.58 },
      locationSlug: "waterloo-region",
      neighbourhoodNotes: [
        "In Clair Hills, a quiet residential neighbourhood on Waterloo's west side, backing onto open green space.",
        "The Boardwalk's shops, restaurants and gym are 5 to 10 minutes away.",
        "The University of Waterloo, Wilfrid Laurier University and Conestoga College are a short drive away, as is the expressway.",
      ],
    },
    propertyType: "house",
    bedrooms: 4,
    beds: 5,
    bathrooms: 3.5,
    maxGuests: 6,
    amenities: amenities(
      "wifi", "air-conditioning", "heating", "washer", "dryer", "linens",
      "self-check-in", "bathtub", "fireplace", "long-term-stays", "pets-allowed",
      "full-kitchen", "dishwasher", "dining-area", "refrigerator", "microwave", "oven", "kettle", "toaster",
      "pool", "patio", "bbq", "backyard",
      "free-parking",
      "dedicated-workspace",
      "smoke-alarm", "carbon-monoxide-alarm", "first-aid-kit", "security-camera",
    ),
    images: imageSet("4br-pool-house-waterloo", [
      { file: "01-pool.webp", alt: "Heated outdoor pool in the backyard of the Waterloo pool house, with the pergola and patio behind it" },
      { file: "02-pergola-pool.webp", alt: "Covered pergola with lounge chairs beside the pool, looking out over open green space" },
      { file: "03-living-room.webp", alt: "Open-concept living room with sofas, a large ottoman and a wall-mounted TV" },
      { file: "04-kitchen.webp", alt: "Fully stocked kitchen with wood cabinets, a dishwasher and a breakfast bar" },
      { file: "05-dining.webp", alt: "Dining table for six beside the kitchen, with stainless steel appliances" },
      { file: "06-primary-bedroom.webp", alt: "Primary bedroom with a king bed, ceiling fan and a desk for working" },
      { file: "07-bathroom-jetted-tub.webp", alt: "Bathroom with a long vanity and a corner jetted tub" },
      { file: "08-bedroom-two.webp", alt: "Second bedroom with a queen bed and bedside lamps" },
      { file: "09-bedroom-three.webp", alt: "Bedroom with single beds and a polka-dot feature wall" },
      { file: "10-bedroom-four.webp", alt: "Bedroom with two single beds" },
      { file: "11-bathroom.webp", alt: "Full bathroom with a shower and a single vanity" },
      { file: "12-deck-dining.webp", alt: "Raised deck with an outdoor dining table overlooking the pool" },
      { file: "13-backyard.webp", alt: "Backyard with the pergola, pool, artificial turf and a garden shed" },
      { file: "14-exterior.webp", alt: "Front of the two-storey brick house with a double garage" },
    ]),
    houseRules: [
      "Self check-in with a smart lock and keypad.",
      "Maximum six overnight guests. One pet is allowed.",
      "Quiet hours after 10 p.m.",
      "No smoking (including vaping) and no parties or events.",
      "Exterior security cameras are in use on the property.",
      "The pool is open seasonally. The full, current house rules are on the Airbnb listing.",
    ],
    airbnbUrl: "https://www.airbnb.ca/rooms/1547199306785595304",
    // Hidden 2026-12-09 while a deal is in progress: "draft" keeps it off every page, the
    // sitemap and the chat. vercel.json redirects its old URLs to /properties/ meanwhile.
    // To restore: set "active" again and remove those two redirects.
    status: "draft",
    featured: true,
    spotlight: true,
    highlights: [
      "Heated outdoor pool, open seasonally",
      "Pergola bar and covered patio",
      "King suite with ensuite and walk-in closet",
      "3.5 bathrooms, one with a jetted tub",
      "Dedicated workspace and fast Wi-Fi",
      "Self check-in and free parking",
    ],
    seoTitle: "4-Bedroom Pool House in Waterloo, Ontario",
    seoDescription:
      "Four-bedroom Waterloo house with a heated seasonal pool, pergola bar, king suite and 3.5 baths in quiet Clair Hills. Sleeps six. Managed by Viora Hosting.",
    createdAt: "2026-10-22T00:00:00.000Z",
    updatedAt: "2026-10-22T00:00:00.000Z",
  },

  {
    id: "prop-kitchener-townhome",
    slug: "modern-2br-townhome-kitchener",
    name: "Modern 2-Bedroom Townhome, Kitchener",
    summary:
      "A three-level townhome in a quiet, family-friendly Kitchener neighbourhood, with free parking, a dedicated workspace and self check-in. Sleeps four.",
    description: [
      "A modern three-level townhouse in a quiet, family-friendly neighbourhood in Kitchener. A private ground-floor entrance leads up to a bright open-concept living room, dining area, fully equipped kitchen and a powder room on the second floor. The third floor holds two bedrooms and a full bathroom, which keeps the sleeping space separate from the living space.",
      "Free parking, high-speed Wi-Fi, a dedicated workspace, in-suite laundry and self check-in are all included, so the home works equally well for families, couples, business travellers and extended stays.",
      "It sits minutes from Highway 7/8 and the 401, Fairview Park Mall, Chicopee Ski & Summer Resort, and the Waterloo Region's universities and business centres.",
      "Please note the property is a three-level townhouse with stairs between every floor, so it may not suit guests with limited mobility.",
    ],
    location: {
      city: "Kitchener",
      region: "Waterloo Region",
      province: "ON",
      country: "CA",
      coordinates: { lat: 43.38, lng: -80.48 },
      locationSlug: "waterloo-region",
      neighbourhoodNotes: [
        "Minutes from Highway 7/8 and Highway 401, so the drive to Toronto or Guelph is straightforward.",
        "Fairview Park Mall, shopping and restaurants are a short drive away.",
        "Chicopee Ski & Summer Resort is nearby, as are the University of Waterloo, Wilfrid Laurier and Conestoga College.",
      ],
    },
    propertyType: "townhouse",
    bedrooms: 2,
    beds: 2,
    bathrooms: 2.5,
    maxGuests: 4,
    amenities: amenities(
      "wifi", "air-conditioning", "heating", "washer", "dryer", "linens",
      "self-check-in", "private-entrance", "bathtub", "hair-dryer", "iron", "long-term-stays",
      "full-kitchen", "dishwasher", "dining-area", "refrigerator", "microwave", "oven", "kettle", "toaster",
      "patio",
      "smart-tv",
      "free-parking", "street-parking",
      "dedicated-workspace",
      "smoke-alarm", "carbon-monoxide-alarm",
    ),
    images: imageSet("modern-2br-townhome-kitchener", [
      { file: "01-living-room.webp", alt: "Living room of the Kitchener townhome, with a sofa, a lounge chair, a glass coffee table and a television" },
      { file: "02-bedroom.webp", alt: "Bedroom with a queen bed, a striped duvet and a balcony door" },
      { file: "03-kitchen.webp", alt: "Galley kitchen with white cabinets leading to the balcony" },
      { file: "04-exterior.webp", alt: "Front of the townhome, with balconies and a parking space" },
      { file: "05-living-room.webp", alt: "Living room with a loveseat, a lounge chair and artwork" },
      { file: "06-living-room.webp", alt: "Living room with a television and a glass coffee table" },
      { file: "07-living-room.webp", alt: "Living room with a board game set out for guests" },
      { file: "08-workspace.webp", alt: "Bedroom 1 workspace with a desk and a laptop by the balcony door" },
      { file: "09-bedroom-two.webp", alt: "Bedroom 2 with a queen bed and a large window" },
      { file: "10-balcony.webp", alt: "Balcony with a small table and chairs" },
      { file: "11-stairs.webp", alt: "Stairs between the levels of the townhome" },
      { file: "12-stairs.webp", alt: "Staircase up to the bedrooms" },
      { file: "13-kitchen.webp", alt: "Kitchen with an island and seating, beside the balcony door" },
      { file: "14-laundry.webp", alt: "Stacked washer and dryer" },
      { file: "15-entrance.webp", alt: "Private front entrance with steps" },
      { file: "16-bathroom.webp", alt: "Bathroom 1, the ensuite for bedroom 1, with a shower" },
      { file: "17-balcony-door.webp", alt: "Bedroom 1 desk beside the door to its private balcony" },
      { file: "18-balcony-view.webp", alt: "View from the bedroom 1 balcony" },
      { file: "19-bedroom-two.webp", alt: "Bedroom 2 with a queen bed and a bedside table" },
      { file: "20-bathroom-two.webp", alt: "Bathroom 2, with a bathtub and shower, on the same floor as bedroom 2" },
      { file: "21-kitchen.webp", alt: "Full kitchen with stainless-steel appliances" },
      { file: "22-balcony.webp", alt: "Private balcony off the living area and kitchen" },
      { file: "23-bathroom.webp", alt: "Ensuite vanity and toilet" },
      { file: "24-bathroom.webp", alt: "Bathroom sink with toiletries" },
      { file: "25-powder-room.webp", alt: "Powder room on the living level" },
      { file: "26-powder-room.webp", alt: "Powder room with a toilet" },
      { file: "27-closet.webp", alt: "Closet with an iron and an ironing board" },
      { file: "28-hallway.webp", alt: "Upstairs hallway" },
      { file: "29-bedroom.webp", alt: "Bedroom with a queen bed and a full-length mirror" },
      { file: "30-living-room.webp", alt: "Loveseat by the living room window" },
      { file: "31-kitchen.webp", alt: "Galley kitchen open to the living room" },
      { file: "32-bedroom.webp", alt: "Bedroom with a queen bed and a balcony door" },
      { file: "33-bedroom.webp", alt: "Queen bed with a striped duvet under the window" },
      { file: "34-bedroom-two.webp", alt: "Bedroom 2 with a queen bed by the window" },
      { file: "35-neighbourhood.webp", alt: "Walking path and green space in the neighbourhood" },
      { file: "36-balcony.webp", alt: "Balcony overlooking the townhome community" },
      { file: "37-balcony.webp", alt: "Sunny view from the balcony" },
      { file: "38-exterior.webp", alt: "Townhome exterior with balconies" },
      { file: "39-neighbourhood.webp", alt: "Open green space near the townhome" },
      { file: "40-neighbourhood.webp", alt: "Park and walking path nearby" },
    ]),
    houseRules: [
      "Self check-in, so arrival is easy at any time after the check-in hour.",
      "Quiet hours are observed - the townhouse sits in a family-friendly community and the hosts ask guests to respect the neighbours.",
      "Maximum four guests.",
      "The home has stairs between all three levels and may not suit guests with limited mobility.",
      "The full, current house rules are on the Airbnb listing.",
    ],
    airbnbUrl: "https://www.airbnb.ca/rooms/1526494136675906363",
    externalRating: {
      source: "airbnb",
      ratingValue: 4.83,
      reviewCount: 12,
      url: "https://www.airbnb.ca/rooms/1526494136675906363",
      categories: [
        { label: "Cleanliness", value: 4.5 },
        { label: "Accuracy", value: 4.8 },
        { label: "Check-in", value: 4.9 },
        { label: "Communication", value: 5.0 },
        { label: "Location", value: 4.7 },
        { label: "Value", value: 4.8 },
      ],
      checkedAt: RATINGS_CHECKED,
    },
    status: "active",
    featured: true,
    seoTitle: "2-Bedroom Townhome in Kitchener, Ontario",
    seoDescription:
      "Two-bedroom Kitchener townhome with free parking, a workspace, in-suite laundry and self check-in. Sleeps four. Managed by Viora Hosting.",
    createdAt: CREATED,
    updatedAt: UPDATED,
  },

  {
    id: "prop-waterloo-house",
    slug: "spacious-3br-house-waterloo",
    name: "Spacious 3-Bedroom House, Waterloo",
    summary:
      "A pet-friendly three-bedroom house minutes from the University of Waterloo and WLU, with two living areas, a fenced backyard and driveway parking. Sleeps six.",
    description: [
      "A spacious three-bedroom home in Waterloo, set up for families, visiting parents and students, business travellers and researchers, and long-term stays.",
      "The house has two separate living areas, a fully stocked kitchen with a coffee and tea station, three bedrooms with queen beds and fresh linens, and a dedicated workspace with fast Wi-Fi for anyone working remotely. Outside there is a private, fully fenced backyard and driveway parking for multiple cars.",
      "It sits in a quiet, family-friendly neighbourhood minutes from the University of Waterloo and Wilfrid Laurier, while staying close to Uptown Waterloo's restaurants and attractions. Pets are welcome.",
      "Check-in is self-service via a keypad, with the access code shared a few days before arrival. Please note the property has stairs and an exterior security camera for safety.",
    ],
    location: {
      city: "Waterloo",
      region: "Waterloo Region",
      province: "ON",
      country: "CA",
      coordinates: { lat: 43.49, lng: -80.51 },
      locationSlug: "waterloo-region",
      neighbourhoodNotes: [
        "Minutes from the University of Waterloo and Wilfrid Laurier University.",
        "Uptown Waterloo's restaurants, shops and attractions are a short drive away.",
        "A quiet, residential street with driveway parking for several vehicles.",
      ],
    },
    propertyType: "house",
    bedrooms: 3,
    beds: 3,
    bathrooms: 2.5,
    maxGuests: 6,
    amenities: amenities(
      "wifi", "air-conditioning", "heating", "washer", "dryer", "linens",
      "self-check-in", "private-entrance", "bathtub", "hair-dryer", "iron",
      "long-term-stays", "pets-allowed",
      "full-kitchen", "dishwasher", "coffee-maker", "dining-area", "refrigerator", "microwave", "oven", "kettle",
      "backyard", "bbq",
      "smart-tv",
      "free-parking",
      "dedicated-workspace",
      "smoke-alarm", "carbon-monoxide-alarm", "fire-extinguisher", "first-aid-kit",
      "security-camera", "noise-monitor",
    ),
    images: imageSet("spacious-3br-house-waterloo", [
      { file: "01-living-room.webp", alt: "Main living room of the Waterloo house, with a sectional, a blue sofa and a wall-mounted television" },
      { file: "02-exterior.webp", alt: "Two-storey house with a front garden and a wide driveway" },
      { file: "03-backyard.webp", alt: "Large, fully fenced backyard lawn with mature trees" },
      { file: "04-living-room-sofas.webp", alt: "Living room with a grey sectional, a blue sofa and a coffee table" },
      { file: "05-living-room-tv.webp", alt: "Living room with a television stand, a rug and large windows" },
      { file: "06-bedroom.webp", alt: "Bedroom with a queen bed, a grey bench and wall art" },
      { file: "07-bedroom.webp", alt: "Bedroom with a queen bed and a striped duvet" },
      { file: "08-bedroom.webp", alt: "Bedroom with a queen bed, a table lamp and a patterned rug" },
      { file: "09-living-dining.webp", alt: "Living room open to the dining area" },
      { file: "10-living-room.webp", alt: "Living room looking through to the dining table" },
      { file: "11-living-room.webp", alt: "Living room with a blue sofa, a sectional and floral curtains" },
      { file: "12-kitchen-dining.webp", alt: "Kitchen with wood cabinets and stainless-steel appliances, beside the dining area" },
      { file: "13-dining.webp", alt: "Round dining table with four chairs, next to the kitchen" },
      { file: "14-hallway.webp", alt: "View into the living room from the hallway" },
      { file: "15-backyard.webp", alt: "Backyard lawn beside the house" },
      { file: "16-exterior-winter.webp", alt: "Front of the house in winter, with a cleared driveway" },
      { file: "17-backyard.webp", alt: "Wide view of the fenced backyard" },
      { file: "18-backyard.webp", alt: "Backyard lawn with mature trees" },
      { file: "19-laundry.webp", alt: "Stacked washer and dryer" },
      { file: "20-bathroom.webp", alt: "Bathroom with a long vanity and a glass shower" },
      { file: "21-shower.webp", alt: "Glass-door shower with a built-in shelf" },
      { file: "22-pantry.webp", alt: "Kitchen cupboards stocked with dishes, cookware and pantry basics" },
      { file: "23-workspace.webp", alt: "Dedicated workspace with a desk, a chair and a monitor" },
      { file: "24-powder-room.webp", alt: "Half bathroom with a vanity and toilet" },
      { file: "25-dining-nook.webp", alt: "Round table and chairs near the kitchen" },
      { file: "26-second-living.webp", alt: "Second living area with a sofa, a desk chair and doors to the backyard" },
      { file: "27-bathroom.webp", alt: "Bathroom with a glass shower and a vanity" },
      { file: "28-second-living.webp", alt: "Second living area with a brown sofa and sliding doors to the backyard" },
      { file: "29-patio-door.webp", alt: "Sliding glass doors opening onto the backyard patio" },
      { file: "30-second-living.webp", alt: "Second living area with a sofa, two chairs and a desk" },
      { file: "31-patio.webp", alt: "Backyard patio with a barbecue" },
      { file: "32-backyard.webp", alt: "Backyard seen from the covered patio" },
      { file: "33-backyard.webp", alt: "Fenced backyard with a large shade tree" },
      { file: "34-backyard.webp", alt: "Backyard lawn under a large tree" },
      { file: "35-backyard.webp", alt: "Fenced backyard and lawn" },
      { file: "36-kitchen.webp", alt: "Kitchen with wood cabinets, a stainless-steel fridge and a dishwasher" },
      { file: "37-kitchen.webp", alt: "Kitchen with a stove, a microwave and plenty of counter space" },
      { file: "38-dining.webp", alt: "Round glass dining table with four chairs" },
      { file: "39-bedroom.webp", alt: "Bedroom with a queen bed and a patterned rug" },
      { file: "40-bedroom.webp", alt: "Bedroom with a queen bed, wall art and a window" },
      { file: "41-bedroom.webp", alt: "Bedroom with a queen bed, a closet and a patterned rug" },
      { file: "42-bedroom.webp", alt: "Queen bed beside the window, with a patterned rug" },
      { file: "43-bedroom.webp", alt: "Queen bed with a bedside lamp and a patterned rug" },
      { file: "44-bedroom.webp", alt: "Bedroom with a queen bed, a striped duvet and a closet" },
      { file: "45-bedroom.webp", alt: "Queen bed with a striped duvet and a standing fan" },
      { file: "46-bedroom.webp", alt: "Bedroom with a queen bed and a bedside table" },
      { file: "47-bedroom.webp", alt: "Queen bed with a striped duvet and bedside lamps" },
      { file: "48-bedroom.webp", alt: "Bedroom with a queen bed, a blue bench and a patterned rug" },
      { file: "49-bedroom.webp", alt: "Queen bed with a blue bench and a bedside lamp" },
      { file: "50-bedroom.webp", alt: "Bedroom with a queen bed and a blue bench at the foot" },
      { file: "51-bedroom.webp", alt: "Queen bed with white linens and a blue bench" },
      { file: "52-bedroom.webp", alt: "Queen bed with white linens and a bedside lamp" },
      { file: "53-bedroom.webp", alt: "Bedroom with a queen bed, a blue bench and a patterned rug" },
      { file: "54-bathroom.webp", alt: "Bathroom with a lit vanity mirror and a double sink" },
      { file: "55-bathroom.webp", alt: "Bathroom with a lit mirror, a glass shower and a stacked washer and dryer" },
      { file: "56-bathroom.webp", alt: "Second bathroom with a glass-door shower and a modern vanity" },
      { file: "57-hallway.webp", alt: "Upstairs hallway" },
      { file: "58-linen-closet.webp", alt: "Linen closet stocked with towels and cleaning supplies" },
      { file: "59-hallway.webp", alt: "Upstairs hallway leading to the bedrooms" },
    ]),
    houseRules: [
      "Self check-in by keypad. The access code is shared a few days before arrival.",
      "Pets are welcome.",
      "Maximum six guests.",
      "The property has stairs, and an exterior security camera is in use for safety.",
      "The full, current house rules are on the Airbnb listing.",
    ],
    airbnbUrl: "https://www.airbnb.ca/rooms/1263786824290672744",
    externalRating: {
      source: "airbnb",
      ratingValue: 4.75,
      reviewCount: 16,
      url: "https://www.airbnb.ca/rooms/1263786824290672744",
      categories: [
        { label: "Cleanliness", value: 4.3 },
        { label: "Accuracy", value: 4.8 },
        { label: "Check-in", value: 4.9 },
        { label: "Communication", value: 5.0 },
        { label: "Location", value: 4.9 },
        { label: "Value", value: 4.8 },
      ],
      checkedAt: RATINGS_CHECKED,
    },
    status: "active",
    featured: true,
    seoTitle: "Pet-Friendly 3-Bedroom House in Waterloo",
    seoDescription:
      "Pet-friendly three-bedroom house in Waterloo with two living areas, a fenced backyard, workspace and driveway parking. Sleeps six. Managed by Viora Hosting.",
    createdAt: CREATED,
    updatedAt: UPDATED,
  },

  /*
   * A new listing with no reviews yet, so `externalRating` is absent rather
   * than zero. Add it once Airbnb shows a rating.
   */
  {
    id: "prop-london-townhouse",
    slug: "spacious-3br-townhouse-london",
    name: "Spacious 3-Bedroom Townhouse, London",
    summary:
      "A three-bedroom townhouse in London, Ontario, with two living areas, a gas fireplace, a dedicated workspace and free parking. Sleeps six.",
    description: [
      "A welcoming three-bedroom townhouse in London, Ontario, with room to relax, work and spend time together. It sleeps six across three bedrooms - two with queen beds and one with two single beds - and has two full bathrooms plus a half bathroom.",
      "There are two separate living areas: a ground-floor living room with a gas fireplace, and a basement lounge, so everyone has room to spread out. The fully equipped kitchen has a coffee machine, air fryer, oven, microwave and dishwasher, along with cooking and dining essentials.",
      "A dedicated office space with fast Wi-Fi and an ethernet connection makes it easy to work or study, and the backyard is there for fresh air and a break. In-suite laundry and free parking on the premises are included.",
      "Please note the townhouse has multiple levels connected by stairs, so it may not suit guests with limited mobility.",
    ],
    location: {
      city: "London",
      province: "ON",
      country: "CA",
      coordinates: { lat: 42.99, lng: -81.29 },
      locationSlug: "london-ontario",
    },
    propertyType: "townhouse",
    bedrooms: 3,
    beds: 4,
    bathrooms: 2.5,
    maxGuests: 6,
    amenities: amenities(
      "wifi", "air-conditioning", "heating", "washer", "dryer", "linens",
      "self-check-in", "bathtub", "iron",
      "full-kitchen", "dishwasher", "coffee-maker", "dining-area", "refrigerator", "microwave", "oven", "toaster",
      "backyard",
      "free-parking",
      "dedicated-workspace",
      "smoke-alarm", "carbon-monoxide-alarm", "fire-extinguisher", "first-aid-kit",
    ),
    images: imageSet("spacious-3br-townhouse-london", [
      { file: "01-living-room.webp", alt: "Living room of the London, Ontario townhouse, with two blue sofas, a television and a gas fireplace" },
      { file: "02-living-room.webp", alt: "Living room with blue sofas and a gas fireplace" },
      { file: "03-living-room.webp", alt: "Living room with a television, blue sofas and a coffee table" },
      { file: "04-fireplace.webp", alt: "Gas fireplace and large windows looking onto the backyard" },
      { file: "05-kitchen.webp", alt: "Galley kitchen with white cabinets and full-size appliances" },
      { file: "06-bedroom.webp", alt: "Bedroom with a queen bed and a bedside lamp" },
      { file: "07-bedroom.webp", alt: "Queen bed beside the window" },
      { file: "08-bedroom.webp", alt: "Bedroom with a queen bed and a closet" },
      { file: "09-bedroom.webp", alt: "Queen bed with white linens" },
      { file: "10-bedroom.webp", alt: "Bedroom with a queen bed and a closet door" },
      { file: "11-workspace.webp", alt: "Desk and chair by the window, beside a blue feature wall" },
      { file: "12-bedroom.webp", alt: "Bedroom with a queen bed, a blue feature wall and a desk" },
      { file: "13-bedroom.webp", alt: "Queen bed and desk in front of the blue feature wall" },
      { file: "14-bedroom.webp", alt: "Bedroom with a queen bed, a desk and a floor lamp" },
      { file: "15-bedroom.webp", alt: "Bedroom with a queen bed and a desk with a laptop" },
      { file: "16-twin-room.webp", alt: "Twin-bed room with a skylight" },
      { file: "17-twin-room.webp", alt: "Two single beds with a shared nightstand" },
      { file: "18-twin-room.webp", alt: "Two single beds under a skylight" },
      { file: "19-twin-room.webp", alt: "Twin-bed room with a closet" },
      { file: "20-bathtub.webp", alt: "Bathtub with a shower" },
      { file: "21-dining.webp", alt: "Dining area with a glass table, next to the kitchen" },
      { file: "22-dining.webp", alt: "Dining table near the French doors and the fireplace" },
      { file: "23-dining.webp", alt: "Dining table beside French doors to the backyard" },
      { file: "24-coffee-maker.webp", alt: "Coffee maker on the kitchen counter" },
      { file: "25-kitchen.webp", alt: "Kitchen with a dishwasher and a runner rug" },
      { file: "26-kitchen.webp", alt: "Kitchen with a double sink and white cabinets" },
      { file: "27-kitchen.webp", alt: "Galley kitchen leading to the dining area" },
      { file: "28-kitchen-drawer.webp", alt: "Kitchen drawer with cutlery and coffee pods" },
      { file: "29-cupboard.webp", alt: "Cupboard stocked with dishes and glasses" },
      { file: "30-bedroom.webp", alt: "Bedroom with a queen bed, a green duvet and a desk" },
      { file: "31-bedroom.webp", alt: "Queen bed with a green duvet beside a desk and a floor lamp" },
      { file: "32-bedroom.webp", alt: "Bedroom with a queen bed, a reading lamp and a window" },
      { file: "33-bathroom.webp", alt: "Bathroom with a glass-door tub and a vanity" },
      { file: "34-bathroom.webp", alt: "Bathroom vanity with toiletries" },
      { file: "35-bathroom.webp", alt: "Vanity with a round mirror" },
      { file: "36-bathroom.webp", alt: "Sink and round mirror" },
      { file: "37-bathroom.webp", alt: "Bathroom with a bathtub and shower" },
      { file: "38-powder-room.webp", alt: "Half bathroom with a pedestal sink" },
      { file: "39-exterior.webp", alt: "Brick-fronted townhouse with a garage and front garden" },
      { file: "40-entrance.webp", alt: "Front door" },
      { file: "41-exterior.webp", alt: "Townhouse complex with garages and landscaping" },
      { file: "42-living-room.webp", alt: "Living room with blue sofas and a television" },
      { file: "43-fireplace.webp", alt: "Gas fireplace between two windows" },
      { file: "44-living-room.webp", alt: "Living room with a blue sofa, a wall clock and the fireplace" },
      { file: "45-welcome.webp", alt: "Welcome snacks for guests" },
    ]),
    houseRules: [
      "Check-in after 4:00 p.m. and checkout before 11:00 a.m.",
      "Maximum six guests. No pets.",
      "Quiet hours from 10:00 p.m. to 8:00 a.m.",
      "No parties or events, no smoking, and no commercial photography.",
      "The townhouse has stairs between levels and may not suit guests with limited mobility.",
      "The full, current house rules are on the Airbnb listing.",
    ],
    airbnbUrl: "https://www.airbnb.ca/rooms/1760899695890821722",
    status: "active",
    featured: true,
    seoTitle: "3-Bedroom Townhouse in London, Ontario",
    seoDescription:
      "Three-bedroom townhouse in London, Ontario with two living areas, a gas fireplace, workspace and free parking. Sleeps six. Managed by Viora Hosting.",
    createdAt: "2026-10-12T00:00:00.000Z",
    updatedAt: "2026-10-12T00:00:00.000Z",
  },
];

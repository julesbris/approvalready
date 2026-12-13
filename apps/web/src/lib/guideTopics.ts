/**
 * Topics: the same approval across every state, at `/guides/topics/<slug>`.
 *
 * People search for an approval before they search for their state ("do I need approval for
 * a granny flat"), and rules differ a lot between states. A topic page compares one approval
 * across every state, with a link to each state's full guide, and each guide page links to
 * the same approval in the other states. Both give search engines (and readers) a path
 * between guides that would otherwise only be linked from their own state's hub.
 *
 * Topics list guides by kind; a test fails if a kind no longer exists.
 */
import { PUBLIC_GUIDES, type PublicGuide } from "@/lib/publicGuides";

export interface GuideTopic {
  slug: string;
  /** Short name, for links and headings ("Granny flats"). */
  name: string;
  /** The question people search for, used as the page heading. */
  question: string;
  /** One or two sentences under the heading. */
  intro: string;
  /** Guide kinds, in state order. */
  kinds: string[];
}

export const GUIDE_TOPICS: GuideTopic[] = [
  {
    slug: "granny-flat",
    name: "Granny flats",
    question: "Do you need approval for a granny flat? Rules in every state",
    intro:
      "Size limits, when you need council approval, building approval, contributions and renting it out, state by state.",
    kinds: [
      "QLD_GRANNY_FLAT",
      "NSW_GRANNY_FLAT",
      "VIC_GRANNY_FLAT",
      "WA_GRANNY_FLAT",
      "SA_GRANNY_FLAT",
      "TAS_GRANNY_FLAT",
      "ACT_GRANNY_FLAT",
      "NT_GRANNY_FLAT",
    ],
  },
  {
    slug: "shed-patio-deck-approval",
    name: "Sheds, patios, decks and fences",
    question: "Do you need council approval for a shed, patio, deck or fence?",
    intro:
      "The size and height limits for building without approval, and what to do when you're over them, in every state.",
    kinds: [
      "QLD_SHED_PATIO_DECK",
      "NSW_SHED_PATIO_DECK",
      "VIC_SHED_PATIO_DECK",
      "WA_SHED_PATIO_DECK",
      "SA_SHED_PATIO_DECK",
      "TAS_SHED_PATIO_DECK",
      "ACT_SHED_PATIO_DECK",
      "NT_SHED_PATIO_DECK",
    ],
  },
  {
    slug: "owner-builder",
    name: "Owner builder permits",
    question: "Owner builder permits: thresholds, courses and fees in every state",
    intro:
      "When you need an owner builder permit or licence to build or renovate your own home, what it costs, and what happens when you sell.",
    kinds: [
      "QLD_OWNER_BUILDER",
      "NSW_OWNER_BUILDER",
      "VIC_OWNER_BUILDER",
      "WA_OWNER_BUILDER",
      "SA_OWNER_BUILDER",
      "TAS_OWNER_BUILDER",
      "ACT_OWNER_BUILDER",
      "NT_OWNER_BUILDER",
    ],
  },
  {
    slug: "short-term-rental",
    name: "Airbnb and short-term rentals",
    question: "Airbnb and short-term rental rules: registers, levies and caps by state",
    intro:
      "Registration, night caps, levies, council permits and strata rules for holiday letting in each state.",
    kinds: [
      "QLD_SHORT_TERM_RENTAL",
      "NSW_SHORT_TERM_RENTAL",
      "VIC_SHORT_TERM_RENTAL",
      "WA_SHORT_TERM_RENTAL",
      "TAS_SHORT_TERM_RENTAL",
    ],
  },
  {
    slug: "rental-minimum-standards",
    name: "Rental minimum standards",
    question: "Minimum standards for rental properties in every state",
    intro:
      "What a rental must have before a tenant moves in, the safety checks and the paperwork landlords must give tenants.",
    kinds: [
      "QLD_RENTAL_MINIMUM_STANDARDS",
      "NSW_RENTAL_MINIMUM_STANDARDS",
      "VIC_RENTAL_MINIMUM_STANDARDS",
      "WA_RENTAL_MINIMUM_STANDARDS",
      "SA_RENTAL_MINIMUM_STANDARDS",
      "TAS_RENTAL_MINIMUM_STANDARDS",
      "ACT_RENTAL_MINIMUM_STANDARDS",
    ],
  },
  {
    slug: "rental-bond",
    name: "Rental bonds",
    question: "How to lodge a rental bond in every state",
    intro: "Who holds the bond, the maximum you can ask for, deadlines and forms, state by state.",
    kinds: [
      "QLD_BOND_LODGEMENT",
      "NSW_TENANCY_BOND_LODGEMENT",
      "VIC_RTBA_BOND_LODGEMENT",
      "WA_BOND_LODGEMENT",
      "SA_BOND_LODGEMENT",
      "TAS_BOND_LODGEMENT",
      "ACT_BOND_LODGEMENT",
      "NT_BOND_LODGEMENT",
    ],
  },
  {
    slug: "development-approval",
    name: "Development approval",
    question: "Development applications and planning permits in every state",
    intro: "How to get planning approval from your council or the state, with fees and timeframes.",
    kinds: [
      "QLD_DEVELOPMENT_APPLICATION",
      "NSW_DEVELOPMENT_APPLICATION",
      "VIC_PLANNING_PERMIT",
      "WA_DEVELOPMENT_APPROVAL",
      "SA_PLANNING_CONSENT",
      "TAS_PLANNING_PERMIT",
      "ACT_DEVELOPMENT_APPLICATION",
      "NT_DEVELOPMENT_PERMIT",
    ],
  },
  {
    slug: "building-approval",
    name: "Building approval",
    question: "Building permits and building approval in every state",
    intro: "Who issues building approval, what you need to lodge, and what it costs, state by state.",
    kinds: [
      "QLD_BUILDING_APPROVAL",
      "NSW_CONSTRUCTION_CERTIFICATE",
      "VIC_BUILDING_PERMIT",
      "WA_BUILDING_PERMIT",
      "SA_BUILDING_CONSENT",
      "TAS_BUILDING_PERMIT",
      "ACT_BUILDING_APPROVAL",
      "NT_BUILDING_PERMIT",
    ],
  },
  {
    slug: "occupancy-certificate",
    name: "Occupancy certificates",
    question: "Occupancy permits and certificates before you move in",
    intro: "The final sign-off you need before a new building or extension can be used.",
    kinds: [
      "NSW_OCCUPATION_CERTIFICATE",
      "VIC_OCCUPANCY_PERMIT",
      "WA_OCCUPANCY_PERMIT",
      "SA_CERTIFICATE_OF_OCCUPANCY",
      "TAS_OCCUPANCY_PERMIT",
      "ACT_CERTIFICATE_OF_OCCUPANCY",
      "NT_OCCUPANCY_PERMIT",
    ],
  },
  {
    slug: "subdivision",
    name: "Subdividing land",
    question: "How to subdivide land in every state",
    intro: "The approvals, surveys and plan registration to split a block, state by state.",
    kinds: [
      "PLANNING_RECONFIGURING_A_LOT",
      "NSW_SUBDIVISION_CERTIFICATE",
      "VIC_SUBDIVISION_CERTIFICATION",
      "WA_SUBDIVISION_APPROVAL",
      "SA_LAND_DIVISION",
      "TAS_SUBDIVISION_SEALING",
      "ACT_SUBDIVISION",
      "NT_SUBDIVISION",
    ],
  },
  {
    slug: "pool-safety",
    name: "Pool safety",
    question: "Pool safety certificates and barrier rules when selling or renting",
    intro: "What a pool or spa needs before you sell or lease the home, in each state.",
    kinds: [
      "QLD_POOL_SAFETY_CERTIFICATE",
      "NSW_POOL_COMPLIANCE_CERTIFICATE",
      "VIC_POOL_REGISTRATION",
      "WA_SALE_SAFETY_DEVICES",
      "ACT_POOL_SAFETY",
      "NT_POOL_COMPLIANCE_CERTIFICATE",
    ],
  },
  {
    slug: "selling-disclosure",
    name: "Seller disclosure",
    question: "What a seller must disclose before selling a home, by state",
    intro: "Vendor statements, disclosure statements and the documents buyers must get.",
    kinds: [
      "QLD_SELLER_DISCLOSURE_STATEMENT",
      "VIC_VENDOR_STATEMENT",
      "SA_VENDOR_STATEMENT",
      "TAS_SALE_DISCLOSURE",
      "ACT_SALE_REQUIRED_DOCUMENTS",
    ],
  },
  {
    slug: "builder-licence",
    name: "Builder licences",
    question: "How to get a builder licence in every state",
    intro: "The licence or registration you need to do building work for others, with thresholds and fees.",
    kinds: [
      "QBCC_CONTRACTOR_LICENCE",
      "NSW_CONTRACTOR_LICENCE",
      "VIC_DOMESTIC_BUILDER_REGISTRATION",
      "WA_BUILDING_CONTRACTOR_REGISTRATION",
      "SA_BUILDING_WORK_CONTRACTOR_LICENCE",
      "TAS_BUILDER_LICENCE",
      "ACT_BUILDER_LICENCE",
      "NT_BUILDING_CONTRACTOR_REGISTRATION",
    ],
  },
  {
    slug: "home-warranty-insurance",
    name: "Home warranty insurance",
    question: "Home warranty and building indemnity insurance for builders, by state",
    intro: "When builders must take out home warranty cover and how to get it.",
    kinds: [
      "NSW_HOME_BUILDING_COMPENSATION",
      "VIC_DOMESTIC_BUILDING_INSURANCE",
      "WA_HOME_INDEMNITY_INSURANCE",
      "SA_BUILDING_INDEMNITY_INSURANCE",
    ],
  },
  {
    slug: "electrical-licence",
    name: "Electrical licences",
    question: "Electrical contractor licences in every state",
    intro: "The licences electricians and electrical businesses need, state by state.",
    kinds: [
      "ELECTRICAL_CONTRACTOR_LICENCE",
      "NSW_ELECTRICAL_CONTRACTOR_LICENCE",
      "VIC_ELECTRICAL_LICENCE",
      "WA_ELECTRICAL_CONTRACTOR_LICENCE",
      "SA_PLUMBING_GAS_ELECTRICAL_LICENCE",
      "TAS_ELECTRICAL_LICENCE",
      "ACT_ELECTRICIAN_LICENCE",
      "NT_ELECTRICAL_CONTRACTOR_LICENCE",
    ],
  },
  {
    slug: "plumbing-licence",
    name: "Plumbing licences",
    question: "Plumbing and gasfitting licences in every state",
    intro: "The licences and registrations plumbers, drainers and gasfitters need, state by state.",
    kinds: [
      "QBCC_PLUMBING_LICENCE",
      "NSW_PLUMBING_GASFITTING_LICENCE",
      "VIC_PLUMBING_REGISTRATION",
      "WA_PLUMBING_LICENCE",
      "SA_PLUMBING_GAS_ELECTRICAL_LICENCE",
      "TAS_PLUMBING_LICENCE",
      "ACT_PLUMBER_DRAINER_GASFITTER_LICENCE",
      "NT_PLUMBER_LICENCE",
    ],
  },
  {
    slug: "bushfire-assessment",
    name: "Bushfire assessments",
    question: "Bushfire attack level (BAL) assessments for building",
    intro: "When you need a bushfire assessment for a new home or extension, and who does it.",
    kinds: ["NSW_BUSHFIRE_ASSESSMENT", "VIC_BAL_ASSESSMENT", "WA_BAL_ASSESSMENT"],
  },
  {
    slug: "liquor-licence",
    name: "Liquor licences",
    question: "How to get a liquor licence in every state",
    intro: "Licence types, fees, community consultation and how long it takes, state by state.",
    kinds: [
      "LIQUOR_LICENCE",
      "NSW_LIQUOR_LICENCE",
      "VIC_LIQUOR_LICENCE",
      "WA_LIQUOR_LICENCE",
      "SA_LIQUOR_LICENCE",
      "TAS_LIQUOR_LICENCE",
      "ACT_LIQUOR_LICENCE",
      "NT_LIQUOR_LICENCE",
    ],
  },
  {
    slug: "food-business",
    name: "Food business registration",
    question: "How to register a food business in every state",
    intro: "Council or state registration, inspections and fees before you start selling food.",
    kinds: [
      "FOOD_BUSINESS_LICENCE",
      "NSW_FOOD_BUSINESS_NOTIFICATION",
      "VIC_FOOD_PREMISES_REGISTRATION",
      "WA_FOOD_BUSINESS_REGISTRATION",
      "SA_FOOD_BUSINESS_NOTIFICATION",
      "TAS_FOOD_BUSINESS_REGISTRATION",
      "ACT_FOOD_BUSINESS_REGISTRATION",
      "NT_FOOD_BUSINESS_REGISTRATION",
    ],
  },
  {
    slug: "food-safety-supervisor",
    name: "Food safety supervisors",
    question: "Food safety supervisor rules in every state",
    intro: "Who needs a food safety supervisor, the training and the records to keep.",
    kinds: [
      "FOOD_SAFETY_SUPERVISOR",
      "NSW_FOOD_SAFETY_SUPERVISOR",
      "WA_FOOD_SAFETY_SUPERVISOR",
      "SA_FOOD_SAFETY_SUPERVISOR",
      "TAS_FOOD_SAFETY_SUPERVISOR",
    ],
  },
  {
    slug: "outdoor-dining",
    name: "Outdoor dining permits",
    question: "Footpath and outdoor dining permits by state",
    intro: "How cafes and restaurants get a permit to put tables and chairs on the footpath.",
    kinds: [
      "FOOTPATH_DINING_PERMIT",
      "NSW_FOOTPATH_DINING_APPROVAL",
      "VIC_FOOTPATH_TRADING_PERMIT",
      "WA_ALFRESCO_DINING_PERMIT",
      "SA_OUTDOOR_DINING_PERMIT",
      "TAS_OUTDOOR_DINING_PERMIT",
      "ACT_OUTDOOR_DINING_PERMIT",
      "NT_OUTDOOR_DINING_PERMIT",
    ],
  },
  {
    slug: "workers-compensation",
    name: "Workers compensation",
    question: "Workers compensation insurance for employers in every state",
    intro: "When you must take out workers compensation cover and who to get it from.",
    kinds: [
      "WORKERS_COMPENSATION_POLICY",
      "NSW_WORKERS_COMPENSATION_POLICY",
      "VIC_WORKCOVER_INSURANCE",
      "WA_WORKERS_COMPENSATION_POLICY",
      "SA_WORKERS_COMPENSATION_REGISTRATION",
      "TAS_WORKERS_COMPENSATION_INSURANCE",
      "ACT_WORKERS_COMPENSATION_INSURANCE",
      "NT_WORKERS_COMPENSATION_INSURANCE",
    ],
  },
  {
    slug: "payroll-tax",
    name: "Payroll tax",
    question: "Payroll tax thresholds and registration in every state",
    intro: "When your wages bill means you must register for payroll tax, and how.",
    kinds: [
      "QLD_PAYROLL_TAX_REGISTRATION",
      "NSW_PAYROLL_TAX_REGISTRATION",
      "VIC_PAYROLL_TAX_REGISTRATION",
      "WA_PAYROLL_TAX_REGISTRATION",
      "SA_PAYROLL_TAX_REGISTRATION",
      "TAS_PAYROLL_TAX_REGISTRATION",
      "ACT_PAYROLL_TAX_REGISTRATION",
      "NT_PAYROLL_TAX_REGISTRATION",
    ],
  },
  {
    slug: "childcare-approval",
    name: "Childcare approvals",
    question: "Provider and service approval to open a childcare centre, by state",
    intro: "The two approvals an early childhood education and care service needs, in each state.",
    kinds: [
      "EDUCATION_CARE_SERVICE_APPROVAL",
      "NSW_EDUCATION_CARE_SERVICE_APPROVAL",
      "VIC_EDUCATION_CARE_SERVICE_APPROVAL",
      "WA_EDUCATION_CARE_SERVICE_APPROVAL",
      "SA_EDUCATION_CARE_SERVICE_APPROVAL",
      "TAS_EDUCATION_CARE_SERVICE_APPROVAL",
      "ACT_EDUCATION_CARE_SERVICE_APPROVAL",
      "NT_EDUCATION_CARE_SERVICE_APPROVAL",
    ],
  },
  {
    slug: "tattoo-beauty",
    name: "Tattoo, beauty and skin penetration",
    question: "Licences for tattoo, piercing and beauty businesses by state",
    intro: "Premises registration and operator licences for skin penetration and personal services.",
    kinds: [
      "HIGHER_RISK_PAS_LICENCE",
      "NSW_SKIN_PENETRATION_NOTIFICATION",
      "NSW_TATTOO_LICENCE",
      "VIC_PERSONAL_SERVICES_REGISTRATION",
      "WA_SKIN_PENETRATION_REGISTRATION",
      "SA_TATTOO_BUSINESS_NOTIFICATION",
      "TAS_PUBLIC_HEALTH_RISK_ACTIVITY_LICENCE",
      "ACT_INFECTION_CONTROL_LICENCE",
      "NT_PERSONAL_SERVICES_REGISTRATION",
    ],
  },
  {
    slug: "imported-car-registration",
    name: "Registering an imported car",
    question: "Registering an imported car in every state",
    intro: "Inspections, compliance and rego for a vehicle you've imported, state by state.",
    kinds: [
      "QLD_VEHICLE_REGISTRATION",
      "NSW_VEHICLE_REGISTRATION",
      "VIC_VEHICLE_REGISTRATION",
      "WA_VEHICLE_REGISTRATION",
      "SA_VEHICLE_REGISTRATION",
      "TAS_VEHICLE_REGISTRATION",
      "ACT_VEHICLE_REGISTRATION",
      "NT_VEHICLE_REGISTRATION",
    ],
  },
  {
    slug: "motor-dealer-licence",
    name: "Motor dealer licences",
    question: "Motor dealer licences if you sell cars, by state",
    intro: "When selling cars makes you a dealer, and how to get licensed in each state.",
    kinds: [
      "QLD_MOTOR_DEALER_LICENCE",
      "NSW_MOTOR_DEALER_LICENCE",
      "VIC_MOTOR_CAR_TRADER_LICENCE",
      "WA_MOTOR_VEHICLE_DEALER_LICENCE",
      "SA_VEHICLE_DEALER_LICENCE",
      "TAS_MOTOR_VEHICLE_TRADER_LICENCE",
      "ACT_MOTOR_VEHICLE_DEALER_LICENCE",
      "NT_MOTOR_VEHICLE_DEALER_LICENCE",
    ],
  },
  {
    slug: "boat-registration",
    name: "Boat registration",
    question: "Registering a boat or jet ski in every state",
    intro: "Which boats need registering, the fees and how to do it, state by state.",
    kinds: [
      "QLD_BOAT_REGISTRATION",
      "NSW_VESSEL_REGISTRATION",
      "VIC_VESSEL_REGISTRATION",
      "WA_VESSEL_REGISTRATION",
      "SA_VESSEL_REGISTRATION",
      "TAS_VESSEL_REGISTRATION",
      "ACT_BOATING_RULES",
      "NT_BOATING_RULES",
    ],
  },
  {
    slug: "boat-licence",
    name: "Boat licences",
    question: "How to get a boat licence in every state",
    intro: "When you need a licence to drive a boat, the test and the fees, state by state.",
    kinds: [
      "QLD_MARINE_LICENCE",
      "NSW_BOAT_LICENCE",
      "VIC_MARINE_LICENCE",
      "WA_SKIPPERS_TICKET",
      "SA_BOAT_OPERATOR_LICENCE",
      "TAS_MOTOR_BOAT_LICENCE",
      "ACT_BOATING_RULES",
      "NT_BOATING_RULES",
    ],
  },
  {
    slug: "jet-ski-licence",
    name: "Jet ski licences",
    question: "Jet ski (PWC) licences by state",
    intro: "The extra licence or endorsement you need to ride a personal watercraft.",
    kinds: ["QLD_PWC_LICENCE", "NSW_PWC_LICENCE", "VIC_MARINE_LICENCE", "TAS_MOTOR_BOAT_LICENCE"],
  },
];

const BY_KIND = new Map(PUBLIC_GUIDES.map((g) => [g.kind, g]));

export function guideTopic(slug: string): GuideTopic | undefined {
  return GUIDE_TOPICS.find((t) => t.slug === slug);
}

/** A topic's guides, in the order it lists them (kinds without a guide are skipped). */
export function topicGuides(topic: GuideTopic): PublicGuide[] {
  return topic.kinds.flatMap((k) => BY_KIND.get(k) ?? []);
}

/** How many states and territories a topic covers. */
export function topicStateCount(topic: GuideTopic): number {
  return new Set(topicGuides(topic).map((g) => g.state.code)).size;
}

/** The topics a guide belongs to. */
export function topicsOf(guide: { kind: string }): GuideTopic[] {
  return GUIDE_TOPICS.filter((t) => t.kinds.includes(guide.kind));
}

/** The same approval in other states: every other guide in this guide's topics. */
export function otherStates(guide: PublicGuide): PublicGuide[] {
  const seen = new Set([guide.kind]);
  const out: PublicGuide[] = [];
  for (const topic of topicsOf(guide)) {
    for (const g of topicGuides(topic)) {
      if (seen.has(g.kind) || g.state.segment === guide.state.segment) continue;
      seen.add(g.kind);
      out.push(g);
    }
  }
  return out;
}

export function topicPath(topic: GuideTopic): string {
  return `/guides/topics/${topic.slug}`;
}

/** The search result snippet for a topic page. */
export function topicDescription(topic: GuideTopic): string {
  return `${topic.intro} Compare ${topicStateCount(topic)} states and territories, with official forms, fees and contacts.`;
}

/** Structured data for a topic page: the guides it compares and where it sits. */
export function topicJsonLd(topic: GuideTopic, site: string): Record<string, unknown> {
  const url = `${site}${topicPath(topic)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url,
        name: topic.question,
        description: topic.intro,
        inLanguage: "en-AU",
        publisher: { "@id": `${site}/#organization` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: topicGuides(topic).map((g, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: g.title,
            url: `${site}${g.path}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Guides", item: `${site}/guides` },
          { "@type": "ListItem", position: 2, name: "Topics", item: `${site}/guides/topics` },
          { "@type": "ListItem", position: 3, name: topic.name, item: url },
        ],
      },
      {
        "@type": "Organization",
        "@id": `${site}/#organization`,
        name: "ApprovalReady",
        url: site,
        logo: `${site}/brand/approvalready-lockup.svg`,
      },
    ],
  };
}

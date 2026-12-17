import { HOME_CONTENT } from './home-content.js';
// The five homes. Source of truth for every home card, home page and the
// Ofsted page.
//
// Sources: the data room Regulatory Status workbook (Oct 2026) and Ofsted
// reports; Alex's commissioner pages for Oak House and Cherry Blossom House
// (Dec 2026, as edited with Sam); the old site's home descriptions; Viewber
// photos, floor plans and 360 tours (Harmony Properties folders).
//
// Sam's calls (4 to 5 Dec 2026):
// - Fronts of houses and 360 tours are shown, as on the commissioner pages.
//   Town only in the copy: no street names or postcodes (check:data enforces).
// - No specific staffing details and no named partners.
// - Solo and DoL wording on the public site, as on the commissioner pages.
// - Cherry Blossom uses the commissioner-page photos, including AI-dressed
//   rooms, with a note saying some rooms are shown furnished to illustrate.
//
// Safeguarding (Claude, 5 Dec 2026): photos of children's occupied bedrooms
// with personal belongings, offices with noticeboards and the Willows hallway
// photo wall are deliberately left out of the galleries.
//
// Ofsted: each home shows its own current position (no site-wide badge).
// AGES: children's homes 6 to 17, supported accommodation 16 to 17 (team version, Dec 2026). Must match each Statement of Purpose.

const OFSTED_PROVIDER = (urn) => `https://reports.ofsted.gov.uk/provider/2/${urn}`;

// 16+ supported accommodation is registered with Ofsted as one service
// (Harmony 16+ Supported Accommodation, URN 2763061), not home by home, and is
// inspected as a service. Sam (5 Dec 2026): say that, and no more detail on
// the first inspection. No grade is claimed because none has been given yet.
const SUPPORTED_OFSTED = {
  urn: '2763061',
  grade: 'Registered with Ofsted',
  tone: 'pending',
  date: null,
  url: OFSTED_PROVIDER('2763061'),
  note: 'Our 16+ supported accommodation is registered and inspected by Ofsted as one service, Harmony 16+ Supported Accommodation, covering each of our supported homes.',
  // The URN page is the service's, not one home's (audit, 5 Dec 2026).
  linkLabel: 'See Harmony 16+ Supported Accommodation on the Ofsted website',
};

export const HOMES = [
  {
    slug: 'the-hollies',
    name: 'The Hollies',
    town: 'Rugeley',
    county: 'Staffordshire',
    service: 'childrens-home',
    serviceLabel: 'Children’s home',
    ages: '6 to 17',
    places: 3,
    placesLabel: 'Up to 3 children',
    manager: { name: 'Lyndsey Page', role: 'Registered Manager' },
    // Sam (5 Dec 2026): the garden view leads, on the card and the home page.
    hero: { src: '/images/homes/the-hollies/photo-blurred-8569.webp', alt: 'The Hollies seen from its large back garden' },
    summary:
      'A large detached family house with a big garden, for up to three children aged 6 to 17 who need a settled, medium to long-term home.',
    glance: [
      { big: '3', label: 'children, each with their own bedroom' },
      { big: '6 to 17', label: 'age range' },
      { big: 'EBD', label: 'emotional and behavioural needs' },
      { big: '2', label: 'lounges plus a games room' },
      { big: '24/7', label: 'staff team' },
      { big: 'Large', label: 'private lawned garden' },
    ],
    aboutTitle: 'Space to settle',
    about: [
      'The Hollies is a large detached house in a residential part of Rugeley, with a big lawned garden that the children use for football and time outdoors. It is registered for up to three children, so every child has their own bedroom and plenty of room.',
      'Downstairs there are two comfortable lounges, a games room with a pool table and table football, and a large kitchen and dining room where meals are shared. Upstairs, the bedrooms are spacious and children are encouraged to make them their own.',
    ],
    features: [
      'Each child has their own bedroom',
      'Two lounges and a games room',
      'Large kitchen and dining room, plus a second kitchen and laundry',
      'Bathroom and separate shower room',
      'Large private lawned garden',
      'Off-road parking for visiting professionals',
    ],
    whoFor: ['Children aged 6 to 17', 'Emotional and behavioural difficulties (EBD)', 'Medium to long-term placements', 'Children who benefit from a small group living environment'],
    area: {
      title: 'Settled in Rugeley',
      text: 'The Hollies is in an established residential area of Rugeley, with schools, clubs and activities within easy reach and Cannock Chase close by for time outdoors.',
      points: ['Good bus links into and around Staffordshire', 'Schools, clubs and leisure facilities nearby', 'Cannock Chase close by for walks and outdoor activities'],
    },
    // 17 Dec 2026: tour link hidden. Immoviewer shows the street name (and
    // for most, the postcode or full address) as the tour's title. Restore
    // once Immoviewer has retitled it and the tour has been checked:
    // https://app.immoviewer.com/portal/tour/3167843?accessKey=6afc
    tour: null,
    ofsted: {
      urn: '2495967',
      grade: 'Requires improvement to be good',
      tone: 'ri',
      date: 'December 2025',
      url: OFSTED_PROVIDER('2495967'),
      note: 'Ofsted returned in March 2026 for an assurance inspection and found no serious or widespread concerns. Inspectors said the children were very settled and making good progress.',
    },
    photos: [
      {
        "id": "8534",
        "src": "/images/homes/the-hollies/photo-blurred-8534.webp",
        "cap": "Front of The Hollies",
        "cat": "Outside"
      },
      {
        "id": "8569",
        "src": "/images/homes/the-hollies/photo-blurred-8569.webp",
        "cap": "The house from the back garden",
        "cat": "Outside"
      },
      {
        "id": "8412",
        "src": "/images/homes/the-hollies/photo-8412.webp",
        "cap": "Large lawned garden",
        "cat": "Outside"
      },
      {
        "id": "8459",
        "src": "/images/homes/the-hollies/photo-8459.webp",
        "cap": "Main lounge",
        "cat": "Living spaces"
      },
      {
        "id": "8466",
        "src": "/images/homes/the-hollies/photo-8466.webp",
        "cap": "Main lounge",
        "cat": "Living spaces"
      },
      {
        "id": "8473",
        "src": "/images/homes/the-hollies/photo-8473.webp",
        "cap": "Games room with pool and table football",
        "cat": "Living spaces"
      },
      {
        "id": "8552",
        "src": "/images/homes/the-hollies/photo-8552.webp",
        "cap": "Kitchen and dining room",
        "cat": "Living spaces"
      },
      {
        "id": "8565",
        "src": "/images/homes/the-hollies/photo-8565.webp",
        "cap": "Kitchen and dining room",
        "cat": "Living spaces"
      },
      {
        "id": "8546",
        "src": "/images/homes/the-hollies/photo-8546.webp",
        "cap": "Second kitchen and laundry",
        "cat": "Living spaces"
      },
      {
        "id": "8474",
        "src": "/images/homes/the-hollies/photo-8474.webp",
        "cap": "Bedroom",
        "cat": "Bedrooms"
      },
      {
        "id": "8448",
        "src": "/images/homes/the-hollies/photo-8448.webp",
        "cap": "Shower room",
        "cat": "Bathrooms"
      },
      {
        "id": "8475",
        "src": "/images/homes/the-hollies/photo-8475.webp",
        "cap": "Bathroom",
        "cat": "Bathrooms"
      }
    ],
    floors: [
      {
        "name": "Ground floor",
        "img": {
          "src": "/images/plans/the-hollies-ground-floor.webp"
        }
      },
      {
        "name": "First floor",
        "img": {
          "src": "/images/plans/the-hollies-1st-floor.webp"
        }
      },
      {
        "name": "Basement",
        "img": {
          "src": "/images/plans/the-hollies-b1.webp"
        }
      }
    ],
    floorsNote: 'Floor plans are for illustration only and not to scale. Room names come from the survey; some rooms are used as offices or staff rooms.',
  },
  {
    slug: 'the-willows',
    name: 'The Willows',
    town: 'Stafford',
    county: 'Staffordshire',
    service: 'childrens-home',
    serviceLabel: 'Children’s home',
    ages: '6 to 17',
    places: 3,
    placesLabel: 'Up to 3 children',
    manager: { name: 'Steph Page', role: 'Registered Manager' },
    // Sam (5 Dec 2026): the garden view leads, on the card and the home page.
    hero: { src: '/images/homes/the-willows/photo-8795.webp', alt: 'The back of The Willows and its lawned garden' },
    summary:
      'A homely house in Stafford with a bright kitchen and dining area and a lawned garden, for up to three children aged 6 to 17.',
    glance: [
      { big: '3', label: 'children, each with their own bedroom' },
      { big: '6 to 17', label: 'age range' },
      { big: 'EBD', label: 'emotional and behavioural needs' },
      { big: 'Good', label: 'Ofsted, July 2026' },
      { big: '24/7', label: 'staff team' },
      { big: 'Garden', label: 'lawned back garden' },
    ],
    aboutTitle: 'A real home in Stafford',
    about: [
      'The Willows is a family house in Stafford, registered for up to three children. It has a comfortable lounge with doors out to the garden, a bright dining area under a skylight, and a kitchen where children can learn to cook alongside staff.',
      'Children are encouraged to make their bedrooms their own, and the house is close to bus routes, schools, clubs and activities.',
    ],
    features: [
      'Each child has their own bedroom',
      'Lounge with doors to the garden',
      'Bright dining area with a skylight',
      'Kitchen plus a second kitchen',
      'Shower room and separate WCs',
      'Lawned back garden',
    ],
    whoFor: ['Children aged 6 to 17', 'Emotional and behavioural difficulties (EBD)', 'Medium to long-term placements', 'Children who benefit from a small group living environment'],
    area: {
      title: 'Close to everything in Stafford',
      text: 'The Willows is in a residential area of Stafford, with the town centre, schools and community activities within easy reach.',
      points: ['Good bus routes into and around Stafford', 'Schools, colleges and leisure facilities nearby', 'Easy access to the M6 for family time and visiting professionals'],
    },
    // 17 Dec 2026: tour link hidden. Immoviewer shows the street name (and
    // for most, the postcode or full address) as the tour's title. Restore
    // once Immoviewer has retitled it and the tour has been checked:
    // https://app.immoviewer.com/portal/tour/3168107?accessKey=6bf1
    tour: null,
    ofsted: { urn: '2799023', grade: 'Good', tone: 'good', date: 'July 2026', url: OFSTED_PROVIDER('2799023'), note: 'Inspectors found that children speak positively about living in the home and about their relationships with staff.' },
    photos: [
      {
        "id": "8795",
        "src": "/images/homes/the-willows/photo-8795.webp",
        "cap": "The back of the house and garden",
        "cat": "Outside"
      },
      {
        "id": "8912",
        "src": "/images/homes/the-willows/photo-8912.webp",
        "cap": "Lawned back garden",
        "cat": "Outside"
      },
      {
        "id": "8730",
        "src": "/images/homes/the-willows/photo-8730.webp",
        "cap": "Lounge",
        "cat": "Living spaces"
      },
      {
        "id": "8848",
        "src": "/images/homes/the-willows/photo-8848.webp",
        "cap": "Lounge with doors to the garden",
        "cat": "Living spaces"
      },
      {
        "id": "8802",
        "src": "/images/homes/the-willows/photo-8802.webp",
        "cap": "Dining area with doors to the garden",
        "cat": "Living spaces"
      },
      {
        "id": "8853",
        "src": "/images/homes/the-willows/photo-8853.webp",
        "cap": "Kitchen and dining area",
        "cat": "Living spaces"
      },
      {
        "id": "8830",
        "src": "/images/homes/the-willows/photo-8830.webp",
        "cap": "Kitchen",
        "cat": "Living spaces"
      },
      {
        "id": "8902",
        "src": "/images/homes/the-willows/photo-8902.webp",
        "cap": "Second kitchen",
        "cat": "Living spaces"
      },
      {
        "id": "8618",
        "src": "/images/homes/the-willows/photo-8618.webp",
        "cap": "Bedroom",
        "cat": "Bedrooms"
      },
      {
        "id": "8804",
        "src": "/images/homes/the-willows/photo-8804.webp",
        "cap": "Bedroom",
        "cat": "Bedrooms"
      },
      {
        "id": "8809",
        "src": "/images/homes/the-willows/photo-8809.webp",
        "cap": "Shower room",
        "cat": "Bathrooms"
      },
      {
        "id": "8697",
        "src": "/images/homes/the-willows/photo-8697.webp",
        "cap": "Cloakroom",
        "cat": "Bathrooms"
      },
      {
        "id": "8863",
        "src": "/images/homes/the-willows/photo-8863.webp",
        "cap": "Ground-floor WC",
        "cat": "Bathrooms"
      }
    ],
    floors: [
      {
        "name": "Ground floor",
        "img": {
          "src": "/images/plans/the-willows-ground-floor.webp"
        }
      },
      {
        "name": "First floor",
        "img": {
          "src": "/images/plans/the-willows-1st-floor.webp"
        }
      },
      {
        "name": "Basement",
        "img": {
          "src": "/images/plans/the-willows-b1.webp"
        }
      }
    ],
    floorsNote: 'Floor plans are for illustration only and not to scale. Room names come from the survey; some rooms shown as bedrooms are used as staff rooms.',
  },
  {
    slug: 'oak-house',
    name: 'Oak House',
    town: 'Stafford',
    county: 'Staffordshire',
    service: 'childrens-home',
    serviceLabel: 'Children’s home',
    ages: '6 to 17',
    places: 3,
    placesLabel: 'Up to 3 children',
    manager: { name: 'Melissa Moore', role: 'Registered Manager' },
    // Registration in progress. Update `ofsted` and remove `opening` the day it lands.
    opening: true,
    solo: true,
    // Sam (5 Dec 2026): the garden view leads, on the card and the home page.
    hero: { src: '/images/homes/oak-house/photo-8741.webp', alt: 'The back of Oak House and its large private garden' },
    summary:
      'A spacious, newly refurbished detached home for up to three young people aged 6 to 17, or one young person with complex needs as a solo home.',
    glance: [
      { big: '3', label: 'en-suite bedrooms for young people' },
      { big: '6 to 17', label: 'age range' },
      { big: 'EBD', label: 'emotional and behavioural needs' },
      { big: '2', label: 'lounges plus a dining room' },
      { big: '24/7', label: 'staff team with office and sleep-in rooms' },
      { big: 'Large', label: 'private, enclosed rear garden' },
    ],
    aboutTitle: 'A real home, with room to breathe',
    about: [
      'Oak House is a substantial detached family home in a residential part of Stafford. It has been fully refurbished, with light wood-effect floors, soft neutral décor and calming green accents throughout, so that it feels like a home rather than a service.',
      'Downstairs, young people have a choice of spaces: a bright main lounge, a smaller quiet lounge for one-to-one time, a dining room that opens on to the garden, and a modern fitted kitchen where they can learn to cook alongside staff. The staff office has its own lobby entrance, keeping professional visits separate from everyday family life.',
      'Upstairs, every young person’s bedroom has its own en-suite shower room, giving each young person privacy and dignity.',
    ],
    features: [
      'Three young people’s bedrooms, each with a private en-suite',
      'Main lounge plus a separate quiet lounge',
      'Dining room with French doors to the garden',
      'Modern fitted kitchen and separate utility room',
      'Staff office with its own entrance',
      'Ground-floor and first-floor staff sleep-in rooms',
      'Large, enclosed lawned garden with patio seating',
      'Off-road parking for staff and visiting professionals',
    ],
    whoFor: [
      'Young people aged 6 to 17',
      'Emotional and behavioural difficulties (EBD)',
      'Medium to long-term placements',
      'Young people who benefit from a small group living environment',
      'One child or young person with complex needs, as a solo placement, where there is local need',
    ],
    soloText:
      'To help meet local demand, Oak House can also be offered as a solo home for one child or young person with complex support needs, including those leaving a secure children’s home or a long stay in hospital, or subject to a Deprivation of Liberty order.',
    area: {
      title: 'Well connected in Stafford',
      text: 'Oak House sits in an established residential area of Stafford, with the town centre, schools and community activities within easy reach by bus or a short drive.',
      points: ['Good bus routes into and around Stafford', 'Schools, colleges and leisure facilities nearby', 'Clubs and activities that promote positive social inclusion', 'Easy access to the M6 for family time and visiting professionals'],
    },
    // 17 Dec 2026: tour link hidden. Immoviewer shows the street name (and
    // for most, the postcode or full address) as the tour's title. Restore
    // once Immoviewer has retitled it and the tour has been checked:
    // https://app.immoviewer.com/portal/tour/3168096?accessKey=6b49
    tour: null,
    ofsted: { urn: null, grade: 'Registration in progress', tone: 'pending', date: null, url: null, note: 'Oak House is going through registration with Ofsted. We will add its inspection reports here once it is registered.' },
    photos: [
      {
        "id": "8627",
        "src": "/images/homes/oak-house/photo-blurred-8627.webp",
        "cap": "Front of Oak House",
        "cat": "Outside"
      },
      {
        "id": "8719",
        "src": "/images/homes/oak-house/photo-blurred-8719.webp",
        "cap": "Detached home with off-road parking",
        "cat": "Outside"
      },
      {
        "id": "8741",
        "src": "/images/homes/oak-house/photo-8741.webp",
        "cap": "Large private rear garden",
        "cat": "Outside"
      },
      {
        "id": "8785",
        "src": "/images/homes/oak-house/photo-8785.webp",
        "cap": "Garden with patio seating",
        "cat": "Outside"
      },
      {
        "id": "8782",
        "src": "/images/homes/oak-house/photo-8782.webp",
        "cap": "Main lounge",
        "cat": "Living spaces"
      },
      {
        "id": "8856",
        "src": "/images/homes/oak-house/photo-8856.webp",
        "cap": "Main lounge",
        "cat": "Living spaces"
      },
      {
        "id": "8721",
        "src": "/images/homes/oak-house/photo-8721.webp",
        "cap": "Dining room opening to the garden",
        "cat": "Living spaces"
      },
      {
        "id": "8796",
        "src": "/images/homes/oak-house/photo-8796.webp",
        "cap": "Modern fitted kitchen",
        "cat": "Living spaces"
      },
      {
        "id": "8905",
        "src": "/images/homes/oak-house/photo-8905.webp",
        "cap": "Quiet second lounge",
        "cat": "Living spaces"
      },
      {
        "id": "8643",
        "src": "/images/homes/oak-house/photo-8643.webp",
        "cap": "Bedroom with en-suite",
        "cat": "Bedrooms"
      },
      {
        "id": "8666",
        "src": "/images/homes/oak-house/photo-8666.webp",
        "cap": "Bright dual-aspect bedroom",
        "cat": "Bedrooms"
      },
      {
        "id": "8648",
        "src": "/images/homes/oak-house/photo-8648.webp",
        "cap": "Bedroom with wardrobe",
        "cat": "Bedrooms"
      },
      {
        "id": "8663",
        "src": "/images/homes/oak-house/photo-8663.webp",
        "cap": "Bedroom with TV and storage",
        "cat": "Bedrooms"
      },
      {
        "id": "8888",
        "src": "/images/homes/oak-house/photo-8888.webp",
        "cap": "Bedroom",
        "cat": "Bedrooms"
      },
      {
        "id": "8898",
        "src": "/images/homes/oak-house/photo-8898.webp",
        "cap": "Bedroom",
        "cat": "Bedrooms"
      },
      {
        "id": "8906",
        "src": "/images/homes/oak-house/photo-8906.webp",
        "cap": "First-floor staff room",
        "cat": "Staff rooms"
      },
      {
        "id": "8871",
        "src": "/images/homes/oak-house/photo-8871.webp",
        "cap": "Bedroom",
        "cat": "Bedrooms"
      },
      {
        "id": "8653",
        "src": "/images/homes/oak-house/photo-8653.webp",
        "cap": "En-suite shower room",
        "cat": "En-suites"
      },
      {
        "id": "8758",
        "src": "/images/homes/oak-house/photo-8758.webp",
        "cap": "En-suite shower room",
        "cat": "En-suites"
      },
      {
        "id": "8761",
        "src": "/images/homes/oak-house/photo-8761.webp",
        "cap": "En-suite shower room",
        "cat": "En-suites"
      }
    ],
    floors: [
      {
        "name": "Ground floor",
        "img": {
          "src": "/images/plans/oak-house-floor0.webp"
        },
        "rooms": [
          {
            "name": "Living room",
            "box": [
              70.16,
              27.81,
              23.39,
              45.62
            ],
            "text": "The main lounge: a light, dual-aspect family room with comfortable recliner sofas, TV and space to relax together.",
            "photos": [
              "8782",
              "8856"
            ]
          },
          {
            "name": "Second lounge",
            "box": [
              70.16,
              8.12,
              12.64,
              19.22
            ],
            "text": "A smaller, quieter lounge off the main living room, ideal for homework, one-to-one time or calming down.",
            "photos": [
              "8905"
            ]
          },
          {
            "name": "Dining room",
            "box": [
              48.29,
              8.12,
              21.49,
              45.78
            ],
            "text": "A generous dining room for shared meals, with French doors straight out to the garden.",
            "photos": [
              "8721"
            ]
          },
          {
            "name": "Kitchen",
            "box": [
              29.08,
              28.12,
              18.71,
              25.78
            ],
            "text": "A modern fitted kitchen with integrated oven, where young people can build cooking and independence skills alongside staff.",
            "photos": [
              "8796"
            ]
          },
          {
            "name": "Utility room",
            "box": [
              17.32,
              28.12,
              11.5,
              25.78
            ],
            "text": "Separate utility room for laundry, keeping the kitchen calm and uncluttered.",
            "photos": []
          },
          {
            "name": "Hall",
            "box": [
              42.98,
              54.37,
              26.8,
              19.06
            ],
            "text": "Welcoming entrance hall with a protected staircase to the first floor.",
            "photos": []
          },
          {
            "name": "Office",
            "box": [
              6.57,
              54.37,
              23.77,
              18.75
            ],
            "text": "Staff office with its own lobby entrance, so professional visits and paperwork stay separate from family life.",
            "photos": []
          },
          {
            "name": "Lobby",
            "box": [
              6.95,
              40.31,
              10.11,
              13.59
            ],
            "text": "Side lobby giving staff and visitors a discreet second entrance.",
            "photos": []
          },
          {
            "name": "Cloakroom",
            "box": [
              30.59,
              54.69,
              11.38,
              18.44
            ],
            "text": "Ground-floor WC.",
            "photos": []
          },
          {
            "name": "Staff bedroom",
            "box": [
              16.06,
              73.44,
              20.61,
              18.75
            ],
            "text": "Ground-floor staff sleep-in room, providing overnight cover close to the office.",
            "photos": []
          }
        ]
      },
      {
        "name": "First floor",
        "img": {
          "src": "/images/plans/oak-house-floor1.webp"
        },
        "rooms": [
          {
            "name": "Bedroom 2",
            "box": [
              69.79,
              40.6,
              23.77,
              45.86
            ],
            "text": "Large en-suite bedroom with dressing area. Every bedroom is personalised by the young person who lives there.",
            "photos": [
              "8643",
              "8666"
            ]
          },
          {
            "name": "Bedroom 3",
            "box": [
              48.29,
              13.03,
              21.24,
              40.85
            ],
            "text": "Spacious en-suite bedroom with good storage.",
            "photos": [
              "8648",
              "8663"
            ]
          },
          {
            "name": "Staff room",
            "box": [
              17.95,
              34.34,
              29.84,
              19.55
            ],
            "text": "First-floor staff sleep-in room, so the team is close by through the night.",
            "photos": [
              "8906"
            ]
          },
          {
            "name": "Bedroom 5",
            "box": [
              6.57,
              60.15,
              27.56,
              26.32
            ],
            "text": "En-suite bedroom on the first floor.",
            "photos": [
              "8888",
              "8898"
            ]
          },
          {
            "name": "En-suites",
            "box": [
              17.95,
              13.03,
              30.09,
              20.8
            ],
            "text": "Each first-floor bedroom has its own modern shower room.",
            "photos": [
              "8653",
              "8758",
              "8761"
            ]
          },
          {
            "name": "En-suite",
            "box": [
              82.43,
              13.03,
              11.13,
              27.07
            ],
            "text": "Private shower room.",
            "photos": [
              "8653"
            ]
          },
          {
            "name": "Landing",
            "box": [
              34.39,
              54.64,
              35.15,
              31.83
            ],
            "text": "Wide landing off the protected staircase.",
            "photos": []
          }
        ]
      }
    ],
    floorsNote: 'Floor plans are for illustration only and not to scale. Tap a room to see its photos.',
  },
  {
    slug: 'cherry-blossom-house',
    name: 'Cherry Blossom House',
    town: 'Cannock',
    county: 'Staffordshire',
    service: 'childrens-home',
    serviceLabel: 'Solo children’s home',
    ages: '6 to 17',
    places: 1,
    placesLabel: '1 young person',
    // Manager not named until confirmed (Alex's draft linked it to The Willows; removed with the staffing detail).
    manager: null,
    opening: true,
    solo: true,
    hero: { src: '/images/homes/cherry-blossom-house/front.webp', alt: 'The front of Cherry Blossom House, a detached brick home beside mature trees' },
    summary:
      'Harmony’s first solo home: a detached house beside woodland where one young person aged 6 to 17 with high and complex needs can live safely, with a dedicated team around them.',
    glance: [
      { big: '1', label: 'young person: a true solo home' },
      { big: '6 to 17', label: 'age range' },
      { big: '24/7', label: 'dedicated team, set around the young person’s needs' },
      { big: 'Clinical', label: 'input from a qualified clinical psychologist' },
    ],
    aboutTitle: 'Calm, quiet and made for one',
    about: [
      'Cherry Blossom House is Harmony’s fourth children’s home and its first solo home. It is a modern detached house in a quiet residential cul-de-sac in Cannock, with woodland and a nature reserve alongside. It has a Lawful Development Certificate for use as a children’s home, has been renovated and furnished to registration standard, and is ready to open while our Ofsted registration is completed.',
      'It is designed for one young person whose needs mean they cannot safely live with other children, including those stepping down from secure care or living under a Deprivation of Liberty order. On the ground floor, a large open-plan living and dining room opens on to the garden, and the former garage has been converted into a dedicated sensory room: a calm space for regulation, play and structured activities.',
      'Upstairs, the young person has the largest bedroom, with two staff rooms and two bathrooms. A small, stable core team works around the young person, with staffing set by their assessed needs and risks.',
    ],
    features: [
      'Solo home: one young person only',
      'Renovated and furnished to registration standard',
      'Dedicated sensory room',
      'Open-plan living and dining room',
      'Refitted kitchen',
      'Young person’s bedroom plus two staff rooms',
      'Two first-floor bathrooms',
      'Private enclosed garden backing on to woodland',
    ],
    whoFor: [
      'One child or young person aged 6 to 17 at a time',
      'High and complex needs',
      'Young people leaving secure care, with a planned, gradual step-down',
      'Young people subject to a Deprivation of Liberty order',
      'Young people who are unable to live with other children',
    ],
    safeguards: [
      { title: 'Least restrictive care', text: 'Where a Deprivation of Liberty order applies, restrictions are used only as the court order sets out, and are reviewed and reduced as soon as it is safe to do so.' },
      { title: 'Secure step-down', text: 'Moves from secure homes are planned and gradual, with careful handovers so the young person meets the team and the house before they arrive.' },
      { title: 'Independent scrutiny', text: 'Independent Regulation 44 visits every month, reporting on the quality of care.' },
      { title: 'Clinical support', text: 'Regular input from a qualified clinical psychologist, and close working with local child and adolescent mental health services.' },
    ],
    area: {
      title: 'Peaceful, but close to everything',
      text: 'The home sits on the edge of Cannock in a quiet, established neighbourhood, with woodland on the doorstep and local amenities close by. For Staffordshire children, a placement here keeps them close to family, school and local support.',
      points: ['Woodland and a nature reserve beside the house', 'Local shops, schools, GP and dentist nearby', 'Cannock town centre a short drive away', 'Quick links to the M6, M6 Toll and A5'],
    },
    tour: null,
    ofsted: { urn: null, grade: 'Awaiting registration', tone: 'pending', date: null, url: null, note: 'Cherry Blossom House is awaiting registration with Ofsted. We will add its inspection reports here once it is registered.' },
    photos: [
      {
        "id": "1dd64f",
        "src": "/images/homes/cherry-blossom-house/photo-1dd64f.webp",
        "cap": "Rear of the house from the garden",
        "cat": "Outside"
      },
      {
        "id": "517162",
        "src": "/images/homes/cherry-blossom-house/photo-517162.webp",
        "cap": "Detached home with off-road parking",
        "cat": "Outside"
      },
      {
        "id": "1b6c5e",
        "src": "/images/homes/cherry-blossom-house/photo-1b6c5e.webp",
        "cap": "Private garden bordered by woodland",
        "cat": "Outside"
      },
      {
        "id": "902426",
        "src": "/images/homes/cherry-blossom-house/photo-902426.webp",
        "cap": "Patio seating outside the living room",
        "cat": "Outside"
      },
      {
        "id": "04429b",
        "src": "/images/homes/cherry-blossom-house/photo-04429b.webp",
        "cap": "Garden with patio and lawn",
        "cat": "Outside"
      },
      {
        "id": "a56c73",
        "src": "/images/homes/cherry-blossom-house/photo-a56c73.webp",
        "cap": "Open-plan living and dining room",
        "cat": "Living spaces"
      },
      {
        "id": "fac852",
        "src": "/images/homes/cherry-blossom-house/photo-fac852.webp",
        "cap": "Kitchen",
        "cat": "Living spaces"
      },
      {
        "id": "1a38cb",
        "src": "/images/homes/cherry-blossom-house/photo-1a38cb.webp",
        "cap": "Kitchen",
        "cat": "Living spaces"
      },
      {
        "id": "3690c1",
        "src": "/images/homes/cherry-blossom-house/photo-3690c1.webp",
        "cap": "Entrance hall and stairs",
        "cat": "Living spaces"
      },
      {
        "id": "land",
        "src": "/images/homes/cherry-blossom-house/photo-land.webp",
        "cap": "Landing",
        "cat": "Living spaces"
      },
      {
        "id": "d0c9ae",
        "src": "/images/homes/cherry-blossom-house/photo-d0c9ae.webp",
        "cap": "The young person’s bedroom",
        "cat": "Bedrooms"
      },
      {
        "id": "812742",
        "src": "/images/homes/cherry-blossom-house/photo-812742.webp",
        "cap": "Staff sleep-in room",
        "cat": "Staff rooms"
      },
      {
        "id": "61bfd8",
        "src": "/images/homes/cherry-blossom-house/photo-61bfd8.webp",
        "cap": "Staff room",
        "cat": "Staff rooms"
      },
      {
        "id": "dc14c2",
        "src": "/images/homes/cherry-blossom-house/photo-dc14c2.webp",
        "cap": "Bathroom",
        "cat": "Bathrooms"
      },
      {
        "id": "406d1d",
        "src": "/images/homes/cherry-blossom-house/photo-406d1d.webp",
        "cap": "Shower room",
        "cat": "Bathrooms"
      }
    ],
    photosNote: 'Photographs were taken before the home was adapted. Some rooms are shown furnished to illustrate how they will look. The garage has since been converted into the sensory room, and furnishings will differ.',
    floors: [
      {
        "name": "Ground floor",
        "img": {
          "src": "/images/plans/cherry-blossom-house-floor0.svg",
          "w": 500,
          "h": 420
        },
        "rooms": [
          {
            "name": "Living & dining",
            "box": [
              4.0,
              4.76,
              92.0,
              43.43
            ],
            "text": "A spacious open-plan living and dining room across the back of the house, with a bay window and doors out to the private garden.",
            "photos": [
              "a56c73"
            ]
          },
          {
            "name": "Sensory room",
            "box": [
              4.0,
              48.19,
              29.44,
              47.05
            ],
            "text": "The former garage has been converted into a dedicated sensory room: a calm, low-stimulus space for regulation, play and learning activities.",
            "photos": []
          },
          {
            "name": "Hall",
            "box": [
              33.44,
              48.19,
              18.4,
              47.05
            ],
            "text": "Entrance hall with stairs to the first floor.",
            "photos": [
              "3690c1"
            ]
          },
          {
            "name": "Kitchen",
            "box": [
              51.84,
              48.19,
              44.16,
              47.05
            ],
            "text": "Refitted kitchen to the front of the house, where staff and young person can cook and eat together.",
            "photos": [
              "fac852",
              "1a38cb"
            ]
          }
        ]
      },
      {
        "name": "First floor",
        "img": {
          "src": "/images/plans/cherry-blossom-house-floor1.svg",
          "w": 500,
          "h": 420
        },
        "rooms": [
          {
            "name": "Bedroom",
            "box": [
              29.76,
              4.76,
              66.24,
              34.38
            ],
            "text": "The young person’s bedroom: the largest room in the house, with space to make it their own.",
            "photos": [
              "d0c9ae"
            ]
          },
          {
            "name": "Bathroom",
            "box": [
              4.0,
              4.76,
              25.76,
              27.14
            ],
            "text": "Bathroom on the first floor.",
            "photos": [
              "dc14c2"
            ]
          },
          {
            "name": "Landing",
            "box": [
              4.0,
              31.9,
              25.76,
              21.71
            ],
            "text": "Landing and stairs.",
            "photos": [
              "land"
            ]
          },
          {
            "name": "Shower room",
            "box": [
              51.84,
              39.14,
              44.16,
              14.48
            ],
            "text": "Second bathroom on the first floor.",
            "photos": [
              "406d1d"
            ]
          },
          {
            "name": "Staff room 1",
            "box": [
              4.0,
              53.62,
              36.8,
              41.62
            ],
            "text": "Staff sleep-in room, so the team is close by through the night.",
            "photos": [
              "812742"
            ]
          },
          {
            "name": "Staff room 2",
            "box": [
              40.8,
              53.62,
              55.2,
              41.62
            ],
            "text": "Second staff room, supporting a consistent shift pattern.",
            "photos": [
              "61bfd8"
            ]
          }
        ]
      }
    ],
    floorsNote: 'Indicative layout based on the architect’s proposed plans. Not to scale.',
  },
  {
    slug: 'brook-house',
    name: 'Brook House',
    town: 'Stafford',
    county: 'Staffordshire',
    service: 'supported-accommodation',
    serviceLabel: '16+ supported accommodation',
    ages: '16 to 17',
    places: 6,
    placesLabel: 'Up to 6 young people',
    manager: { name: 'Aleisha Bentley and Dave Sherran', role: 'Supported Living Service Managers' },
    hero: { src: '/images/homes/brook-house/photo-8242.webp', alt: 'The front of Brook House, a bay-fronted red-brick house' },
    summary:
      'Supported accommodation for young people aged 16 to 17 who are looked after or leaving care, helping them build the skills for independent life.',
    glance: [
      { big: '6', label: 'young people, each with their own room' },
      { big: '16 to 17', label: 'looked after and care leavers' },
      { big: '24/7', label: 'staff on site' },
      { big: '3', label: 'floors, with shared lounges and kitchen' },
      { big: 'Large', label: 'rear garden' },
    ],
    aboutTitle: 'A step towards independence',
    about: [
      'Brook House is a large bay-fronted house over three floors in Stafford. Each young person has their own room, with shared lounges, a dining room and a kitchen where they learn to cook, budget and look after a home.',
      'We support young people aged 16 to 17 who are looked after or leaving care. Support is built around each young person’s pathway plan, from a few hours a week up to support around the clock, with staff on site.',
    ],
    features: [
      'Room for up to six young people',
      'Two lounges and a dining room',
      'Shared kitchen for building cooking skills',
      'Laundry for young people to use',
      'A key worker for every young person',
      'Large rear garden',
    ],
    whoFor: ['Young people aged 16 to 17', 'Looked after children and care leavers', 'Short, medium and long-term placements', 'Young people getting ready to live independently'],
    area: {
      title: 'Well placed in Stafford',
      text: 'Brook House is in a residential area of Stafford with good bus routes, so young people can get to college, work and activities on their own.',
      points: ['Good bus routes into and around Stafford', 'Colleges, training and leisure facilities nearby', 'Clubs and activities within walking distance or a short bus ride'],
    },
    // 17 Dec 2026: tour link hidden. Immoviewer shows the street name (and
    // for most, the postcode or full address) as the tour's title. Restore
    // once Immoviewer has retitled it and the tour has been checked:
    // https://app.immoviewer.com/portal/tour/3167845?accessKey=6a88
    tour: null,
    ofsted: SUPPORTED_OFSTED,
    photos: [
      {
        "id": "8242",
        "src": "/images/homes/brook-house/photo-8242.webp",
        "cap": "Front of Brook House",
        "cat": "Outside"
      },
      {
        "id": "8261",
        "src": "/images/homes/brook-house/photo-blurred-8261.webp",
        "cap": "Front and off-road parking",
        "cat": "Outside"
      },
      {
        "id": "8230",
        "src": "/images/homes/brook-house/photo-8230.webp",
        "cap": "Large rear garden",
        "cat": "Outside"
      },
      {
        "id": "8233",
        "src": "/images/homes/brook-house/photo-8233.webp",
        "cap": "Rear garden",
        "cat": "Outside"
      },
      {
        "id": "8237",
        "src": "/images/homes/brook-house/photo-8237.webp",
        "cap": "Entrance hall",
        "cat": "Living spaces"
      },
      {
        "id": "8288",
        "src": "/images/homes/brook-house/photo-8288.webp",
        "cap": "Lounge",
        "cat": "Living spaces"
      },
      {
        "id": "8306",
        "src": "/images/homes/brook-house/photo-8306.webp",
        "cap": "Lounge",
        "cat": "Living spaces"
      },
      {
        "id": "8272",
        "src": "/images/homes/brook-house/photo-8272.webp",
        "cap": "Dining room",
        "cat": "Living spaces"
      },
      {
        "id": "8345",
        "src": "/images/homes/brook-house/photo-8345.webp",
        "cap": "Dining room and laundry",
        "cat": "Living spaces"
      },
      {
        "id": "8308",
        "src": "/images/homes/brook-house/photo-8308.webp",
        "cap": "Kitchen",
        "cat": "Living spaces"
      },
      {
        "id": "8354",
        "src": "/images/homes/brook-house/photo-8354.webp",
        "cap": "Kitchen",
        "cat": "Living spaces"
      },
      {
        "id": "8302",
        "src": "/images/homes/brook-house/photo-8302.webp",
        "cap": "Bedroom",
        "cat": "Bedrooms"
      },
      {
        "id": "8366",
        "src": "/images/homes/brook-house/photo-8366.webp",
        "cap": "Bedroom",
        "cat": "Bedrooms"
      },
      {
        "id": "8303",
        "src": "/images/homes/brook-house/photo-8303.webp",
        "cap": "Shower room",
        "cat": "Bathrooms"
      },
      {
        "id": "8321",
        "src": "/images/homes/brook-house/photo-8321.webp",
        "cap": "WC",
        "cat": "Bathrooms"
      }
    ],
    floors: [
      {
        "name": "Ground floor",
        "img": {
          "src": "/images/plans/brook-house-ground-floor-2026-12.webp"
        }
      },
      {
        "name": "First floor",
        "img": {
          "src": "/images/plans/brook-house-1st-floor-2026-12.webp"
        }
      },
      {
        "name": "Second floor",
        "img": {
          "src": "/images/plans/brook-house-2nd-floor-2026-12.webp"
        }
      }
    ],
    floorsNote: 'Floor plans are for illustration only and not to scale. Room names come from the survey; some rooms are used as offices or bedrooms.',
  },
  {
    // Poppy House (39 Rising Brook): Sam, 5 Dec 2026. Six-bed 16+ home after
    // works; photos are the Rightmove sale listing (agent logo cropped off),
    // taken before our works, and say so, plus Sam's dressed images. Floor
    // plans are the proposed layout. No tour until the works are done.
    // Opening date TBC.
    slug: 'poppy-house',
    name: 'Poppy House',
    town: 'Stafford',
    county: 'Staffordshire',
    service: 'supported-accommodation',
    serviceLabel: '16+ supported accommodation',
    ages: '16 to 17',
    places: 6,
    placesLabel: 'Up to 6 young people',
    manager: null,
    opening: true,
    openingNote: 'Opening soon',
    // Sam (5 Dec 2026): lead with the dressed kitchen and family room, on the card too.
    hero: { src: '/images/homes/poppy-house/dressed-family-room.webp', alt: 'The open-plan kitchen and family room at Poppy House, shown furnished' },
    summary:
      'A newly renovated house in Stafford, being set up as our second 16+ supported home, a few doors from Brook House.',
    glance: [
      { big: '6', label: 'young people, each with their own room' },
      { big: '16 to 17', label: 'looked after and care leavers' },
      { big: '4', label: 'bedrooms with en-suite shower rooms' },
      { big: 'Long', label: 'rear garden with decking' },
    ],
    aboutTitle: 'Our second 16+ home in Stafford',
    about: [
      'Poppy House is a large, newly renovated semi-detached house in Stafford, a few doors from Brook House. We are adapting it into a home for up to six young people, each with their own room, with shared living space and a modern kitchen where they can learn to cook and run a home.',
      'Like Brook House, it will support young people aged 16 to 17 who are looked after or leaving care, with support built around each young person’s pathway plan. Being so close to Brook House means young people and staff can share activities, and moving between the two can be easy when that is right for a young person.',
    ],
    features: [
      'Room for up to six young people',
      'Open-plan kitchen and family room with doors to the garden',
      'Four en-suite bedrooms, plus a shared bathroom',
      'Ground-floor bedroom in a new extension',
      'Newly fitted kitchen',
      'A key worker for every young person',
      'Long private rear garden with decking',
      'Off-road parking',
    ],
    whoFor: ['Young people aged 16 to 17', 'Looked after children and care leavers', 'Young people getting ready to live independently', 'Young people moving on from one of our children’s homes'],
    area: {
      title: 'Well placed in Stafford',
      text: 'Poppy House is in a residential area of Stafford with good bus routes, so young people can get to college, work and activities on their own.',
      points: ['Good bus routes into and around Stafford', 'Colleges, training and leisure facilities nearby', 'A few doors from Brook House'],
    },
    tour: null,
    ofsted: SUPPORTED_OFSTED,
    photos: [
      { id: 'front', src: '/images/homes/poppy-house/front-blurred.webp', cap: 'Front of Poppy House', cat: 'Outside' },
      { id: 'ddeck', src: '/images/homes/poppy-house/dressed-decking.webp', cap: 'Decking and patio off the kitchen, shown furnished', cat: 'Outside' },
      { id: '21', src: '/images/homes/poppy-house/photo-21.webp', cap: 'Long rear garden', cat: 'Outside' },
      { id: '03', src: '/images/homes/poppy-house/photo-03.webp', cap: 'Rear garden', cat: 'Outside' },
      { id: 'dfam', src: '/images/homes/poppy-house/dressed-family-room.webp', cap: 'Open-plan kitchen and family room, shown furnished', cat: 'Living spaces' },
      { id: '05', src: '/images/homes/poppy-house/photo-05.webp', cap: 'Hallway', cat: 'Living spaces' },
      { id: 'dbed1', src: '/images/homes/poppy-house/dressed-bedroom-1.webp', cap: 'Bedroom, shown furnished', cat: 'Bedrooms' },
      { id: 'dbed2', src: '/images/homes/poppy-house/dressed-bedroom-2.webp', cap: 'Bay-fronted bedroom, shown furnished', cat: 'Bedrooms' },
      { id: '18', src: '/images/homes/poppy-house/photo-18.webp', cap: 'Bathroom', cat: 'Bathrooms' },
    ],
    // Sam, 5 Dec 2026: his dressed images replace the empty family room and two
    // bedrooms; undressed bedrooms, kitchen, utility and reception photos removed.
    photosNote: 'Some rooms are shown furnished to illustrate how they will look. Photos were taken before our works, and some rooms are being reconfigured to make six bedrooms, so the layout will change.',
    // Proposed layout (Carbonwise tender docs, 19 Nov 2026), cropped to the two
    // floors: the drawing's title block (street address, file path) is left off.
    floors: [
      { name: 'Ground floor', img: { src: '/images/plans/poppy-house-ground-floor.webp' } },
      { name: 'First floor', img: { src: '/images/plans/poppy-house-1st-floor.webp' } },
    ],
    floorsNote: 'Proposed layout after our works, including the new extension. Approximate, for illustration only and not to scale; the finished layout may change.',
  },
];

// Each gallery opens with the same photo as the home's hero and card (Sam,
// 5 Dec 2026), so the order stays in step if a hero is changed.
// Short card lines for the homepage, from Nusrat and Lyndsay's version (Sam,
// 16 Dec 2026: their shorter tiles are better). Oak House's line avoids the
// team's "each with an en-suite" until that is confirmed.
// Front of The Willows removed from its photos (Sam, 16 Dec 2026).
// 17 Dec 2026 (Sam): number plates blurred on every photo that showed one
// (The Hollies front and garden, Oak House front and parking, Brook House
// parking, Poppy House front), and the house numbers on Brook House and
// Poppy House. New file names include "blurred" so no cache serves the originals.
// Brook House plans (Sam, 17 Dec 2026): the old plans were wrong. New ground
// and second floor plans from Sam; the original first floor plan was right
// and is kept (renamed so the deploy's clean-up doesn't remove it).

const CARD_LINES = {
  'the-hollies': 'Up to 3 children and young people, with a big garden.',
  'the-willows': 'Up to 3 children and young people, with en-suite bedrooms.',
  'oak-house': 'Up to 3 children and young people, in a spacious detached home.',
  'cherry-blossom-house': 'One child or young person with high and complex needs.',
  'brook-house': 'Up to 6 young people, with 24/7 team support at the home.',
  'poppy-house': 'Our second supported home, with en-suite bedrooms.',
};

for (const h of HOMES) {
  h.cardLine = CARD_LINES[h.slug];
  const i = h.photos.findIndex((p) => p.src === h.hero.src);
  if (i > 0) h.photos.unshift(...h.photos.splice(i, 1));
}

// Team content (Nusrat and Lyndsay, Dec 2026) over the base records, and the
// corrected age ranges: children's homes 6 to 17, supported accommodation 16
// to 17 (supported accommodation is for 16 and 17 year olds).
for (const h of HOMES) {
  const c = HOME_CONTENT[h.slug];
  if (c) Object.assign(h, c);
  h.ages = h.service === 'supported-accommodation' ? '16 to 17' : '6 to 17';
  if (h.service !== 'supported-accommodation' && h.places > 1) h.placesLabel = 'Up to 3 children and young people';
}

export const getHome = (slug) => {
  const home = HOMES.find((h) => h.slug === slug);
  if (!home) throw new Error(`Unknown home slug: ${slug}`);
  return home;
};

// Planned homes: shown as a card only, with no home page, until a property is
// secured (Sam, 5 Dec 2026). Burton: commissioners asked for a 16+ home there;
// no property is under offer yet, so it says "planned", not "opening".
export const PLANNED = [
  {
    key: 'burton',
    name: 'Burton upon Trent',
    serviceLabel: '16+ supported accommodation',
    ages: '16 to 17',
    placesLabel: 'Up to 6 young people',
    summary: 'We are planning a third 16+ supported home, in Burton upon Trent, to extend our service across Staffordshire.',
    cardLine: 'Our third supported home, being planned now.',
  },
];

export const CHILDRENS_HOMES = HOMES.filter((h) => h.service === 'childrens-home');
export const SUPPORTED = HOMES.filter((h) => h.service === 'supported-accommodation');

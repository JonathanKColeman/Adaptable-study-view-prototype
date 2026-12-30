// Adaptable Study View: passages and page furniture (materials version 1.1, 24 October 2026).
// GENERATED FILE. Do not edit by hand. The single source is materials.py, which also produces the
// participant documents, the Forms set-up sheets, the answer key and the item map, so the wording
// shown in the prototype cannot drift from the other materials. Text between *asterisks* is set in
// italics (reference titles).

interface SectionSpec {
  heading: string;
  paragraphs: string[];
  // index of the paragraph after which the figure is placed (0-based), or -1
  figureAfter: number;
}

interface PassageSpec {
  key: string;        // 'PR', 'P1', 'P2', 'P3': the passage IDs used in the forms, keys and exports
  topic: string;      // 'LIB', 'BEES', 'TIME', 'HEAT': selects the figure drawing
  code: string;       // label used on the start screen and in frame names
  title: string;
  category: string;   // site category shown in the location path and the site menu
  shortTitle: string; // used in the location path and the site menu
  sections: SectionSpec[]; // exactly four
  figureCaption: string;
  references: string[];    // exactly three, with *italic* markers
}

const MATERIALS_VERSION = "1.1";
const SITE_NAME = "Topic Guides";
const SITE_CATEGORIES: string[] = ["Cities and environment", "History and technology", "Libraries and information", "Nature and wildlife", "Science and space"];

const PASSAGES: PassageSpec[] = [
  {
    key: "PR",
    topic: "LIB",
    code: "Practice",
    title: "How libraries arrange their books",
    category: "Libraries and information",
    shortTitle: "How libraries arrange their books",
    sections: [
      {
        heading: "Books in order",
        paragraphs: [
          "Many libraries give each book a class number, which stands for the main subject of the book. The number is recorded in the library catalogue, and books are arranged on the shelves in the order of their class numbers. Books on the same subject are therefore usually kept together, and a reader who finds one useful book can often find others simply by looking along the shelves nearby.",
        ],
        figureAfter: -1,
      },
      {
        heading: "The Dewey Decimal Classification",
        paragraphs: [
          "One of the most widely used systems was first published by Melvil Dewey in 1876. It divides knowledge into ten main classes, numbered from 000 to 900 (Figure 1). Each class is divided into ten divisions, and each division into ten sections, so a number becomes more specific as more digits are added.",
        ],
        figureAfter: 0,
      },
      {
        heading: "Another system",
        paragraphs: [
          "The Library of Congress in the United States developed a different system for its own collections in the late nineteenth and early twentieth centuries. In that system, the main classes are identified by letters rather than by numbers. It has twenty-one main classes, each with its own letter.",
        ],
        figureAfter: -1,
      },
      {
        heading: "Browsing the shelves",
        paragraphs: [
          "A catalogue search shows a book’s class number, which tells you where to find it on the shelves. Browsing nearby is a quick way to discover related books. However, books on one topic can be placed in several different classes, depending on the approach they take, so it can help to look in more than one place.",
        ],
        figureAfter: -1,
      },
    ],
    figureCaption: "Figure 1. The ten main classes of the Dewey Decimal Classification.",
    references: [
      "Library of Congress, n.d.a. *Library of Congress classification* [Online]. Washington, DC: Library of Congress.",
      "Library of Congress, n.d.b. *Library of Congress classification outline* [Online]. Washington, DC: Library of Congress.",
      "OCLC, 2026. *Introduction to the Dewey Decimal Classification* [Online]. Dublin, OH: OCLC.",
    ],
  },
  {
    key: "P1",
    topic: "BEES",
    code: "Passage 1",
    title: "How honeybees share the location of food",
    category: "Nature and wildlife",
    shortTitle: "How honeybees share the location of food",
    sections: [
      {
        heading: "Finding food as a team",
        paragraphs: [
          "A honeybee colony depends on food gathered by some of its workers, known as foragers. The flowers that supply nectar and pollen may be several kilometres from the hive, and some patches of flowers are far richer than others. A colony therefore gains a great deal if a forager that finds a rich patch can direct others to it, rather than leaving every forager to search alone.",
          "The Austrian-born biologist Karl von Frisch spent many years studying how bees do this. He trained bees to feed from glass dishes of sugar syrup, marked individual bees with coloured dots and watched them in hives with glass windows. He concluded that bees pass on the position of food through a pattern of movements. In 1973 he shared the Nobel Prize in Physiology or Medicine with two other scientists who studied animal behaviour.",
        ],
        figureAfter: -1,
      },
      {
        heading: "The waggle dance",
        paragraphs: [
          "A forager returning from a rich patch may perform a waggle dance on the vertical surface of the honeycomb, in the darkness of the hive. In each circuit, the bee runs forward in a straight line while shaking its body from side to side and making a buzzing sound. It then loops back to where the run began, alternately to the left and to the right, so that its path traces a figure of eight.",
          "Other bees crowd closely behind the dancer. Because the hive is dark, they follow the dance by keeping in close contact with the dancer, especially during the straight runs. The dancer also carries the scent of the flowers it has visited, and the bees it recruits use this scent to find the same kind of flowers. Bees returning from sweeter food dance more vigorously and repeat more circuits. As the food becomes less sweet, the dancing slows and finally stops.",
        ],
        figureAfter: -1,
      },
      {
        heading: "Direction and distance",
        paragraphs: [
          "The dance gives both the direction and the distance of the food. Direction is shown by the angle of the straight run on the comb. Straight up stands for the direction of the sun, and the angle between the run and straight up matches the angle between the sun and the food, as seen from the hive (Figure 1). If the food lies 60 degrees to the right of the sun, for example, the run points 60 degrees to the right of straight up.",
          "Distance is shown by how long each straight run lasts: the longer the run, the further away the food. In von Frisch’s measurements, a run of about half a second indicated food around 200 metres away, while a run of about four seconds indicated food some four and a half kilometres away. Because the sun moves across the sky during the day, the angle that bees use for the same patch of flowers gradually shifts, by the same amount as the sun has moved.",
        ],
        figureAfter: 0,
      },
      {
        heading: "Testing the dance",
        paragraphs: [
          "Not every scientist accepted von Frisch’s conclusion. Some argued that recruits found food mainly by smell, using the scent they had picked up from the dancer, rather than by using the information in the dance.",
          "In a study published in 2005, researchers tested this by fitting recruited bees with tiny radar transponders and tracking their flights. Most recruits flew straight towards the place indicated by the dance, correcting for wind that pushed them off course. Near the end of the flight, however, they usually spent several minutes searching for the exact spot. This search could explain why recruits took longer to arrive than a direct flight would need, a delay that had led some scientists to doubt the dance.",
          "The same kind of dance is used when a colony moves to a new home. Scout bees that have found possible nest sites dance to report them, and the swarm eventually settles on the best site.",
        ],
        figureAfter: -1,
      },
    ],
    figureCaption: "Figure 1. The angle of the straight run, measured from straight up on the comb, matches the angle between the sun and the food, seen from the hive. In this example, both angles are 60 degrees.",
    references: [
      "Nobel Prize Outreach, n.d. *The Nobel Prize in Physiology or Medicine 1973* [Online]. Stockholm: Nobel Prize Outreach.",
      "Riley, J.R., Greggers, U., Smith, A.D., Reynolds, D.R. and Menzel, R., 2005. The flight paths of honeybees recruited by the waggle dance. *Nature*, 435(7039), pp.205–207.",
      "von Frisch, K., 1973. *Decoding the language of the bee* [Online]. Nobel lecture, 12 December 1973. Stockholm: Nobel Prize Outreach.",
    ],
  },
  {
    key: "P2",
    topic: "TIME",
    code: "Passage 2",
    title: "How railways changed the way Britain kept time",
    category: "History and technology",
    shortTitle: "How railways changed the way Britain kept time",
    sections: [
      {
        heading: "Time from the sun",
        paragraphs: [
          "Until the middle of the nineteenth century, almost every town in Britain kept its own local time. Clocks were set by the sun, so that noon fell roughly when the sun was highest in the sky. Because the Earth turns from west to east, the sun reaches its highest point earlier in places further east, so local time differed slightly from one town to the next.",
          "The size of the difference depends on longitude, a measure in degrees of how far a place lies east or west. The Earth turns through 360 degrees in 24 hours, which is 15 degrees an hour, so local time changes by four minutes for every degree of longitude (Figure 1). Bristol lies about two and a half degrees west of London, so its clocks ran about ten minutes behind London’s. When people travelled on foot or by coach, such small differences mattered little.",
        ],
        figureAfter: 1,
      },
      {
        heading: "The railway problem",
        paragraphs: [
          "Railways changed this, because timetables had to state when each train would leave and arrive at every station. If every station kept its own local time, a timetable printed in one town could be wrong in the next, and passengers whose watches showed a different time could miss their trains. At first, different railway lines also used different times, which made travel more confusing still.",
          "By 1841, the Great Western Railway, whose line ran west from London to Bristol, was keeping London time at all its stations. Its timetable for that year also showed how far local time in each town differed from London time. In 1847, the Railway Clearing House, which shared out income between the railway companies and developed common standards, recommended Greenwich time for every railway. Greenwich time, the time kept at the Royal Observatory in Greenwich, was often called London time. By the mid-1850s, almost all public clocks in Britain showed it.",
        ],
        figureAfter: -1,
      },
      {
        heading: "Spreading the correct time",
        paragraphs: [
          "A single standard was useful only if clocks everywhere showed it accurately. In 1852, a master clock was installed at the Royal Observatory, and its time was sent along telegraph wires to London and to cities such as Edinburgh, Glasgow, Dublin and Belfast. Station staff could then check their clocks against signals from Greenwich. At the Observatory gate, a public clock controlled by the master clock showed the same time to passers-by. By 1866, its signals were also crossing the Atlantic through a new undersea cable.",
          "The time itself came from the sky. Greenwich Mean Time is based on the moment each day when the sun crosses the meridian, an imaginary line running from north to south through the Observatory. Because that moment shifts a little through the year, clocks follow its yearly average, or mean.",
          "In 1880, Greenwich Mean Time became the legal standard time throughout Britain.",
        ],
        figureAfter: -1,
      },
      {
        heading: "Towards a worldwide system",
        paragraphs: [
          "Railways caused the same difficulty in other countries. In North America, where railways stretched across a whole continent, keeping to timetables on journeys between east and west had been especially difficult. In November 1883, the railways there changed to a new system of four standard time zones, each one hour wide.",
          "The following year, an international conference in Washington, D.C., recommended the meridian through Greenwich as the starting point for measuring longitude around the world. Greenwich was a practical choice, because the United States had already based its own time zones on it and most of the world’s trade relied on sea charts that used it. That meridian became the basis of the system of time zones that is still used today.",
          "Standard time did not change the sun, however. Within any one time zone, the sun still reaches its highest point earlier in the east of the zone than in the west, just as it did when every town kept its own time.",
        ],
        figureAfter: -1,
      },
    ],
    figureCaption: "Figure 1. Local time at places west of London when it is noon in London.",
    references: [
      "Bollen, J., 2020. *180 years of railway time* [Online]. London: Network Rail.",
      "Library of Congress, n.d. *Today in history: November 18* [Online]. Washington, DC: Library of Congress.",
      "Royal Museums Greenwich, n.d. *What is Greenwich Mean Time (GMT) – and why does it matter?* [Online]. London: Royal Museums Greenwich.",
    ],
  },
  {
    key: "P3",
    topic: "HEAT",
    code: "Passage 3",
    title: "Why cities can be warmer than the countryside",
    category: "Cities and environment",
    shortTitle: "Why cities can be warmer than the countryside",
    sections: [
      {
        heading: "A warmer island in a cooler landscape",
        paragraphs: [
          "On a calm, clear evening, the centre of a large city is often noticeably warmer than the farmland around it. Scientists call this pattern an urban heat island, because a map of air temperature shows the built-up area standing out like an island in a cooler sea.",
          "The pattern was described two centuries ago. In the early nineteenth century, Luke Howard, who kept careful weather records outside London, compared his readings with those taken in the centre of the city. He found that the city was warmer overall, that its extra warmth arose mainly at night, and that the difference was greatest in winter.",
          "The night-time pattern has a simple explanation. During the day, the sun warms both town and country. After sunset, open fields lose heat quickly to a clear sky, while streets and buildings go on releasing heat that they absorbed earlier. Wind and cloud weaken the pattern, so it is usually strongest in calm, clear weather.",
        ],
        figureAfter: -1,
      },
      {
        heading: "Where the extra heat comes from",
        paragraphs: [
          "Several features of a city add to the effect. Brick, concrete and asphalt absorb much of the sunlight that reaches them, store the energy and release it slowly. Where tall buildings line narrow streets, much of the heat given off by walls and roads is absorbed by other walls instead of escaping to the open sky.",
          "A city also has fewer plants and less bare soil than the countryside. In fields and woods, part of the sun’s energy is used to evaporate water from leaves and soil, and this evaporation cools the surface. Most paved surfaces are dry, so more of the same energy goes into warming the ground and the air above it.",
          "People also add heat directly. Vehicles, factories and the heating and cooling of buildings all give off waste heat. This extra heat makes a noticeable difference in winter, and in the densest districts at any time of year.",
        ],
        figureAfter: -1,
      },
      {
        heading: "Measuring the difference",
        paragraphs: [
          "Researchers study urban heat islands by measuring two different things: the temperature of the air and the temperature of surfaces. Air temperature can be recorded at fixed weather stations, which show how conditions at one place change over time. It can also be recorded by sensors carried along a route by car, which show how temperature changes from one district to the next.",
          "Sensors on satellites and aircraft, by contrast, measure the temperature of surfaces such as roofs, roads and parks. On a hot, sunny day, dry roofs and pavements can be between about 27 and 50 degrees Celsius hotter than the air above them, so the two kinds of measurement describe related but different things.",
          "When air temperature is recorded along a line from the countryside to the centre on a calm, clear evening, a typical pattern appears, as Figure 1 shows. Temperature is lowest in the surrounding countryside, rises across the suburbs, dips over large parks and reaches a peak in the densest part of the centre.",
        ],
        figureAfter: 2,
      },
      {
        heading: "Cooling a city",
        paragraphs: [
          "Because the causes are understood, several remedies are possible. Roofs and pavements can be made from lighter, more reflective materials, so that less sunlight is absorbed in the first place. Trees shade streets and buildings, and they also cool the air as water evaporates from their leaves. Roofs covered with plants, known as green roofs, combine shade with the same evaporative cooling.",
          "These effects can be substantial. Studies have recorded peak air temperatures in groves of trees about 5 degrees Celsius lower than over nearby open ground.",
          "Each remedy has limits. Reflective materials help most in hot, sunny weather. Trees need space, water and regular care, especially when young, and they take years to grow large enough to give much shade. Narrow streets may have no room for them at all. For these reasons, it often makes sense to combine several measures rather than rely on one.",
        ],
        figureAfter: -1,
      },
    ],
    figureCaption: "Figure 1. Air temperature along a line from the countryside through a city. The shape is typical, and the values are not to scale.",
    references: [
      "Mills, G., 2009. Luke Howard, Tim Oke and the study of urban climates. *Eighth Symposium on the Urban Environment*, 12 January 2009, Phoenix, AZ. Boston, MA: American Meteorological Society.",
      "US Environmental Protection Agency, 2008. *Reducing urban heat islands: compendium of strategies* [Online]. Washington, DC: US Environmental Protection Agency.",
      "US Environmental Protection Agency, 2026. *Measuring heat islands* [Online]. Washington, DC: US Environmental Protection Agency.",
    ],
  },
];

// Static page furniture, identical across passages and conditions. It describes an ordinary
// general-interest information site, with no course, student or study wording.
const INFO_PANEL = {"title": "Related information", "groups": [{"heading": "Notices", "items": ["Some pages may be unavailable on Sunday morning for maintenance", "New guides are added each month"]}, {"heading": "In this section", "items": ["Overview of this topic", "Further reading", "Glossary of terms"]}, {"heading": "Help", "items": ["How to use this site", "Accessibility", "Contact us"]}]};
const FOOTER_LINKS = ["Help and support", "Accessibility statement", "Privacy notice", "Contact us"];
const FOOTER_NOTE = SITE_NAME + ' · Research prototype';

"use strict";
// Adaptable Study View: passages and page furniture (materials version 1.1, 24 October 2026).
// GENERATED FILE. Do not edit by hand. The single source is materials.py, which also produces the
// participant documents, the Forms set-up sheets, the answer key and the item map, so the wording
// shown in the prototype cannot drift from the other materials. Text between *asterisks* is set in
// italics (reference titles).
const MATERIALS_VERSION = "1.1";
const SITE_NAME = "Topic Guides";
const SITE_CATEGORIES = ["Cities and environment", "History and technology", "Libraries and information", "Nature and wildlife", "Science and space"];
const PASSAGES = [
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
const INFO_PANEL = { "title": "Related information", "groups": [{ "heading": "Notices", "items": ["Some pages may be unavailable on Sunday morning for maintenance", "New guides are added each month"] }, { "heading": "In this section", "items": ["Overview of this topic", "Further reading", "Glossary of terms"] }, { "heading": "Help", "items": ["How to use this site", "Accessibility", "Contact us"] }] };
const FOOTER_LINKS = ["Help and support", "Accessibility statement", "Privacy notice", "Contact us"];
const FOOTER_NOTE = SITE_NAME + ' · Research prototype';
// Adaptable Study View: Figma prototype generator (development plugin).
// Builds the research prototype described in the dissertation from one
// configuration: variables, components, condition frames, prototype
// interactions and a build report with automatic checks.
// Content comes from content.ts, which is generated from materials.py
// (passages for materials version 1.0).
// ---------------------------------------------------------------- settings --
const BUILD_VERSION = '1.0.5';
// Participant screens carry no build, version or condition information. The build and the
// ethics notice appear on the Read me page only.
const FRAME_W = 1440; // design viewport width (provisional)
const FRAME_H = 720; // design viewport height (provisional)
const GRID_X = 1640; // canvas spacing between frames
const GRID_Y = 960;
const RAIL_X = 32, RAIL_W = 240; // left rail for restored elements (C)
const PANEL_X = 1152, PANEL_Y = 72, PANEL_W = 256; // control panel (C), fixed
const HEADER_H = 56; // F and C header height
const BODY_TOP = 48; // space above the reading column (F and C)
const RAIL_MARGIN = 48; // space kept between the left rail and the footer (C)
// Provisional control values. Defaults are marked.
const TS = [16, 18, 20, 22, 24];
const TS_DEFAULT = 18;
// Values that follow the body text size. h1 = title, h2 = section headings, sm = captions and references,
// pg = gap between paragraphs, sp = space above each section.
const DERIVED = {
    16: { h1: 26, lh1: 33, h2: 20, lh2: 26, sm: 14, pg: 12, sp: 32 },
    18: { h1: 29, lh1: 36, h2: 22, lh2: 29, sm: 15, pg: 14, sp: 36 },
    20: { h1: 32, lh1: 40, h2: 25, lh2: 33, sm: 17, pg: 15, sp: 40 },
    22: { h1: 35, lh1: 44, h2: 27, lh2: 35, sm: 19, pg: 17, sp: 44 },
    24: { h1: 38, lh1: 48, h2: 30, lh2: 39, sm: 20, pg: 18, sp: 48 },
};
const LS = [1.4, 1.6, 1.8, 2.0];
const LS_DEFAULT = 1.6;
const WIDTHS = [
    { key: 'N', label: 'Narrow', w: 560 },
    { key: 'M', label: 'Medium', w: 680 },
    { key: 'W', label: 'Wide', w: 800 },
];
const W_DEFAULT = 'M';
const ELEMENTS = [
    { key: 'path', label: 'Location path', def: true },
    { key: 'menu', label: 'Site menu', def: false },
    { key: 'info', label: 'Related information', def: false },
    { key: 'footer', label: 'Page footer', def: false },
];
// Original condition: ordinary information-website values (not chosen to be poor).
const O_STYLE = { body: 16, lh: 24, h1: 28, lh1: 36, h2: 20, lh2: 28, sm: 14, lhsm: 21, pg: 12, sp: 28, col: 760 };
function round2(x) { return Math.round(x * 100) / 100; }
function fStyle() {
    const d = DERIVED[TS_DEFAULT];
    return {
        body: TS_DEFAULT, lh: round2(TS_DEFAULT * LS_DEFAULT), h1: d.h1, lh1: d.lh1, h2: d.h2, lh2: d.lh2,
        sm: d.sm, lhsm: round2(d.sm * LS_DEFAULT), pg: d.pg, sp: d.sp, col: WIDTHS.filter(w => w.key === W_DEFAULT)[0].w,
    };
}
const F_STYLE = fStyle();
// ------------------------------------------------------------------ colours --
const COL = {
    text: '#1B1F24', muted: '#4B5563', subtle: '#5F6B7A', border: '#C9D1DB', borderLight: '#E3E7EC', control: '#7A8697',
    navy: '#1F3A5F', page: '#FFFFFF', panelBg: '#F5F7FA', focusBg: '#EEF2F7', oBg: '#F4F5F7',
    oMenuBg: '#F7F8FA', oFooterBg: '#EEF0F3', white: '#FFFFFF', studyBg: '#F3F4F6', current: '#E6ECF5',
    figLine: '#1F3A5F', figGrid: '#C9D1DB', amber: '#FBF3DE', green: '#EAF4E7', sun: '#C2410C', selBg: '#DCE6F3',
};
function rgb(h) {
    const n = parseInt(h.slice(1), 16);
    return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 };
}
function solid(h, opacity = 1) { return { type: 'SOLID', color: rgb(h), opacity }; }
// ------------------------------------------------------------------- state --
const FONT = 'Inter';
let ITALIC_OK = false;
const WARN = [];
// Warnings grouped by the error message, so that one repeated problem appears once with a count.
function warnGroups() {
    const groups = {};
    for (const w of WARN) {
        const i = w.indexOf(' :: ');
        const msg = i >= 0 ? w.slice(i + 4) : w;
        const where = i >= 0 ? w.slice(0, i) : '';
        if (!groups[msg])
            groups[msg] = { msg, count: 0, example: where };
        groups[msg].count++;
    }
    return Object.keys(groups).map(k => groups[k]);
}
const V = {}; // variables by key
let MODE_ID = '';
let LAUNCHER = null;
// --------------------------------------------------------- variable helpers --
function lit(type, value) { return { type, resolvedType: type, value }; }
function num(x) { return lit('FLOAT', x); }
function bool(b) { return lit('BOOLEAN', b); }
function str(s) { return lit('STRING', s); }
function alias(v) { return { type: 'VARIABLE_ALIAS', resolvedType: v.resolvedType, value: { type: 'VARIABLE_ALIAS', id: v.id } }; }
function expr(fn, args, resolvedType) {
    return { type: 'EXPRESSION', resolvedType, value: { expressionFunction: fn, expressionArguments: args } };
}
function mul(a, b) { return expr('MULTIPLICATION', [a, b], 'FLOAT'); }
function eq(a, b) { return expr('EQUALS', [a, b], 'BOOLEAN'); }
function gt(a, b) { return expr('GREATER_THAN', [a, b], 'BOOLEAN'); }
function lt(a, b) { return expr('LESS_THAN', [a, b], 'BOOLEAN'); }
function plus(a, b) { return expr('ADDITION', [a, b], 'FLOAT'); }
function minus(a, b) { return expr('SUBTRACTION', [a, b], 'FLOAT'); }
function setv(v, data) { return { type: 'SET_VARIABLE', variableId: v.id, variableValue: data }; }
// Figma's conditional actions are if/else only, with at most two blocks, and the Plugin API refuses
// a conditional nested inside another. Testing build 1.0.0 in the prototype viewer showed that a
// conditional with more than two blocks runs its second block as "else" whatever its condition, so
// "Next section" from section 4 went to section 3. Section Focus therefore works out the section to
// show with expressions instead of conditionals (see aStep).
function cond(blocks) { return { type: 'CONDITIONAL', conditionalBlocks: blocks }; }
function scrollTo(node) { return { type: 'NODE', destinationId: node.id, navigation: 'SCROLL_TO', transition: null }; }
function navigateTo(frame) {
    return { type: 'NODE', destinationId: frame.id, navigation: 'NAVIGATE', transition: null, resetScrollPosition: true };
}
function back() { return { type: 'BACK' }; }
// Interactions are collected first and applied after every frame exists, so that
// actions can refer to layers built later (for example the sections of a passage).
const PENDING_REACTIONS = [];
function onClick(node, actions) { PENDING_REACTIONS.push({ node, actions }); }
// Variable definitions: key, display name, type, default value.
const VAR_DEFS = [];
function defineVariables() {
    const d = DERIVED[TS_DEFAULT];
    VAR_DEFS.push(['fsBody', 'Text/Body size', 'FLOAT', TS_DEFAULT], ['fsH1', 'Text/Title size', 'FLOAT', d.h1], ['fsH2', 'Text/Heading size', 'FLOAT', d.h2], ['fsSmall', 'Text/Small text size', 'FLOAT', d.sm], ['lhBody', 'Text/Body line height', 'FLOAT', F_STYLE.lh], ['lhH1', 'Text/Title line height', 'FLOAT', d.lh1], ['lhH2', 'Text/Heading line height', 'FLOAT', d.lh2], ['lhSmall', 'Text/Small text line height', 'FLOAT', F_STYLE.lhsm], ['paraGap', 'Text/Paragraph gap', 'FLOAT', d.pg], ['secGap', 'Text/Section gap', 'FLOAT', d.sp], ['ratio', 'Line spacing/Ratio', 'FLOAT', LS_DEFAULT], ['width', 'Width/Reading width', 'FLOAT', F_STYLE.col]);
    for (const e of ELEMENTS)
        VAR_DEFS.push(['el_' + e.key, 'Elements/' + e.label, 'BOOLEAN', e.def]);
    VAR_DEFS.push(['focusOn', 'Section Focus/On', 'BOOLEAN', false], ['focusOff', 'Section Focus/Off', 'BOOLEAN', true], ['focusIndex', 'Section Focus/Current section', 'FLOAT', 1]);
    for (let i = 1; i <= 5; i++)
        VAR_DEFS.push(['show' + i, 'Section Focus/Show section ' + i, 'BOOLEAN', true]);
    VAR_DEFS.push(['hasPrev', 'Section Focus/Has previous', 'BOOLEAN', false], ['hasNext', 'Section Focus/Has next', 'BOOLEAN', true]);
    for (const s of TS)
        VAR_DEFS.push(['selTS' + s, 'Selected/Text size ' + s, 'BOOLEAN', s === TS_DEFAULT]);
    // Figma variable names cannot contain full stops, so 1.4 is written as 140 (per cent).
    for (const r of LS)
        VAR_DEFS.push(['selLS' + r.toFixed(1), 'Selected/Line spacing ' + Math.round(r * 100), 'BOOLEAN', r === LS_DEFAULT]);
    for (const w of WIDTHS)
        VAR_DEFS.push(['selW' + w.key, 'Selected/Reading width ' + w.label, 'BOOLEAN', w.key === W_DEFAULT]);
    VAR_DEFS.push(['lblTS', 'Labels/Text size', 'STRING', TS_DEFAULT + ' px'], ['lblLS', 'Labels/Line spacing', 'STRING', LS_DEFAULT.toFixed(1)], ['lblW', 'Labels/Reading width', 'STRING', WIDTHS.filter(w => w.key === W_DEFAULT)[0].label], ['lblFocus', 'Labels/Section Focus', 'STRING', 'Off'], ['panelOpen', 'Panel/Open', 'BOOLEAN', true], ['panelClosed', 'Panel/Closed', 'BOOLEAN', false], ['confirmReset', 'Panel/Confirm reset', 'BOOLEAN', false], ['resetIdle', 'Panel/Reset idle', 'BOOLEAN', true]);
}
// ----------------------------------------------------------------- actions --
function aTextSize(size) {
    const d = DERIVED[size];
    const acts = [
        setv(V.fsBody, num(size)), setv(V.fsH1, num(d.h1)), setv(V.fsH2, num(d.h2)), setv(V.fsSmall, num(d.sm)),
        setv(V.lhH1, num(d.lh1)), setv(V.lhH2, num(d.lh2)), setv(V.paraGap, num(d.pg)), setv(V.secGap, num(d.sp)),
        setv(V.lhBody, mul(num(size), alias(V.ratio))),
        setv(V.lhSmall, mul(num(d.sm), alias(V.ratio))),
    ];
    for (const s of TS)
        acts.push(setv(V['selTS' + s], bool(s === size)));
    acts.push(setv(V.lblTS, str(size + ' px')));
    return acts;
}
function aLineSpacing(r) {
    const acts = [
        setv(V.ratio, num(r)),
        setv(V.lhBody, mul(alias(V.fsBody), num(r))),
        setv(V.lhSmall, mul(alias(V.fsSmall), num(r))),
    ];
    for (const x of LS)
        acts.push(setv(V['selLS' + x.toFixed(1)], bool(x === r)));
    acts.push(setv(V.lblLS, str(r.toFixed(1))));
    return acts;
}
function aWidth(key) {
    const w = WIDTHS.filter(x => x.key === key)[0];
    const acts = [setv(V.width, num(w.w))];
    for (const x of WIDTHS)
        acts.push(setv(V['selW' + x.key], bool(x.key === key)));
    acts.push(setv(V.lblW, str(w.label)));
    return acts;
}
function aToggle(key) {
    const v = V['el_' + key];
    return [cond([{ condition: alias(v), actions: [setv(v, bool(false))] }, { actions: [setv(v, bool(true))] }])];
}
function aShowSection(i) {
    const acts = [setv(V.focusIndex, num(i))];
    for (let j = 1; j <= 5; j++)
        acts.push(setv(V['show' + j], bool(j === i)));
    acts.push(setv(V.hasPrev, bool(i > 1)), setv(V.hasNext, bool(i < 5)));
    return acts;
}
// Figma rejects a Scroll to destination that is hidden when the interaction is created,
// so moving between sections scrolls to the passage title, which is always visible and
// sits directly above the Section Focus location bar.
// Shows the section numbered (current index + offset). Every expression reads the index before it
// changes, and the index itself is written last, so the result is the same whether Figma evaluates
// the actions one after another or all at once.
function aStep(offset, refs) {
    const acts = [];
    for (let j = 1; j <= 5; j++)
        acts.push(setv(V['show' + j], eq(alias(V.focusIndex), num(j - offset))));
    acts.push(setv(V.hasPrev, gt(alias(V.focusIndex), num(1 - offset))));
    acts.push(setv(V.hasNext, lt(alias(V.focusIndex), num(5 - offset))));
    if (offset > 0)
        acts.push(setv(V.focusIndex, plus(alias(V.focusIndex), num(offset))));
    if (offset < 0)
        acts.push(setv(V.focusIndex, minus(alias(V.focusIndex), num(-offset))));
    acts.push(scrollTo(refs.title));
    return acts;
}
// Section Focus on: show the section stored in the index (section 1 at the start, otherwise the
// section that was being read when Section Focus was last switched off).
function aFocusOn(refs) {
    return [setv(V.focusOn, bool(true)), setv(V.focusOff, bool(false)), setv(V.lblFocus, str('On'))].concat(aStep(0, refs));
}
// Leaving Section Focus shows every section again and returns to the top of the page, the
// view every condition starts with. Testing in Figma showed that a Scroll to action in the
// same click uses the layout from before the hidden sections reappear, so scrolling straight
// to the section that was being read lands in the wrong place. The page header never moves,
// so it is a reliable target. The guard stops "Off" from moving the page when Section Focus
// is already off.
function aFocusOff(refs) {
    const acts = [setv(V.focusOn, bool(false)), setv(V.focusOff, bool(true)), setv(V.lblFocus, str('Off'))];
    for (let j = 1; j <= 5; j++)
        acts.push(setv(V['show' + j], bool(true)));
    acts.push(scrollTo(refs.top || refs.title));
    return [cond([{ condition: alias(V.focusOn), actions: acts }])];
}
function aGoSection(i, refs) { return aShowSection(i).concat([scrollTo(refs.title)]); }
function aPrev(refs) { return aStep(-1, refs); }
function aNext(refs) { return aStep(1, refs); }
// Every variable back to its default. Panel visibility is included only when a
// condition starts from the start screen.
function aDefaults(includePanel) {
    const acts = [];
    for (const [key, , , def] of VAR_DEFS) {
        if (!includePanel && (key === 'panelOpen' || key === 'panelClosed'))
            continue;
        const v = V[key];
        const data = v.resolvedType === 'FLOAT' ? num(def) : v.resolvedType === 'BOOLEAN' ? bool(def) : str(def);
        acts.push(setv(v, data));
    }
    return acts;
}
// Reset restores every starting value and returns to the top of the page, so the view is the
// one the condition started with. The page header is above all settings-dependent content,
// so the scroll target is correct whatever the settings were.
function aResetConfirmed(refs) { return aDefaults(false).concat([scrollTo(refs.top || refs.title)]); }
function parseItalics(s) {
    const ranges = [];
    let out = '';
    const parts = s.split('*');
    for (let i = 0; i < parts.length; i++) {
        if (i % 2 === 1)
            ranges.push([out.length, out.length + parts[i].length]);
        out += parts[i];
    }
    return { text: out, ranges };
}
function T(chars, st) {
    const t = figma.createText();
    t.fontName = { family: FONT, style: st.weight || 'Regular' };
    const p = parseItalics(chars);
    t.characters = p.text;
    t.fontSize = st.size;
    if (st.lh)
        t.lineHeight = { unit: 'PIXELS', value: st.lh };
    t.fills = [solid(st.color || COL.text)];
    if (st.align)
        t.textAlignHorizontal = st.align;
    if (st.underline)
        t.textDecoration = 'UNDERLINE';
    t.textAutoResize = 'WIDTH_AND_HEIGHT';
    if (p.ranges.length) {
        for (const [a, b] of p.ranges) {
            if (ITALIC_OK)
                t.setRangeFontName(a, b, { family: FONT, style: 'Italic' });
        }
    }
    t.name = p.text.length > 40 ? p.text.slice(0, 40) + '…' : p.text;
    return t;
}
function Fr(name, o = {}) {
    const f = figma.createFrame();
    f.name = name;
    f.fills = o.fill ? [solid(o.fill)] : [];
    f.clipsContent = !!o.clip;
    if (o.stroke) {
        f.strokes = [solid(o.stroke)];
        f.strokeAlign = 'INSIDE';
        if (o.sides) {
            f.strokeTopWeight = o.sides[0];
            f.strokeRightWeight = o.sides[1];
            f.strokeBottomWeight = o.sides[2];
            f.strokeLeftWeight = o.sides[3];
        }
        else {
            f.strokeWeight = o.strokeW || 1;
        }
    }
    if (o.radius)
        f.cornerRadius = o.radius;
    if (o.dir) {
        f.layoutMode = o.dir;
        f.itemSpacing = o.gap || 0;
        const p = typeof o.pad === 'number' ? [o.pad, o.pad, o.pad, o.pad] : (o.pad || [0, 0, 0, 0]);
        f.paddingTop = p[0];
        f.paddingRight = p[1];
        f.paddingBottom = p[2];
        f.paddingLeft = p[3];
        f.primaryAxisAlignItems = o.main || 'MIN';
        f.counterAxisAlignItems = o.cross || 'MIN';
        f.layoutSizingHorizontal = 'HUG';
        f.layoutSizingVertical = 'HUG';
    }
    if (o.w !== undefined || o.h !== undefined) {
        f.resize(o.w !== undefined ? o.w : Math.max(1, f.width), o.h !== undefined ? o.h : Math.max(1, f.height));
        if (o.dir) {
            if (o.w !== undefined)
                f.layoutSizingHorizontal = 'FIXED';
            if (o.h !== undefined)
                f.layoutSizingVertical = 'FIXED';
        }
    }
    return f;
}
function add(parent, child, o = {}) {
    parent.appendChild(child);
    if (o.abs) {
        child.layoutPositioning = 'ABSOLUTE';
        child.x = o.abs.x;
        child.y = o.abs.y;
    }
    if (o.fillW) {
        if (child.type === 'TEXT')
            child.textAutoResize = 'HEIGHT';
        child.layoutSizingHorizontal = 'FILL';
    }
    if (o.fillH)
        child.layoutSizingVertical = 'FILL';
    if (o.grow)
        child.layoutGrow = 1;
    return child;
}
function bindv(node, field, v) {
    try {
        node.setBoundVariable(field, v);
    }
    catch (e) {
        WARN.push('binding ' + field + ' on ' + node.name + ' :: ' + String(e));
    }
}
function tag(node, role, extra = {}) {
    node.setPluginData('asv', JSON.stringify(Object.assign({ role }, extra)));
}
function getTag(node) {
    try {
        const s = node.getPluginData('asv');
        return s ? JSON.parse(s) : null;
    }
    catch (e) {
        return null;
    }
}
function vec(name, data, stroke, weight, fill = null) {
    const v = figma.createVector();
    v.name = name;
    v.vectorPaths = [{ windingRule: fill ? 'NONZERO' : 'NONE', data }];
    v.strokes = stroke ? [solid(stroke)] : [];
    v.strokeWeight = weight;
    v.strokeCap = 'ROUND';
    v.strokeJoin = 'ROUND';
    v.fills = fill ? [solid(fill)] : [];
    return v;
}
function place(parent, node, x, y) { parent.appendChild(node); node.x = x; node.y = y; return node; }
function rect(w, h, fill, stroke, radius = 0) {
    const r = figma.createRectangle();
    r.resize(w, h);
    r.fills = fill ? [solid(fill)] : [];
    if (stroke) {
        r.strokes = [solid(stroke)];
        r.strokeWeight = 1;
        r.strokeAlign = 'INSIDE';
    }
    r.cornerRadius = radius;
    return r;
}
// ------------------------------------------------------------------ figures --
// Each figure is a component so that O, F and C show the identical drawing.
function arrowHead(x, y, angleDeg, size, color) {
    // triangle pointing in direction angleDeg (0 = right, 90 = down)
    const a = angleDeg * Math.PI / 180;
    const p1 = [x, y];
    const p2 = [x - size * Math.cos(a) + size * 0.5 * Math.sin(a), y - size * Math.sin(a) - size * 0.5 * Math.cos(a)];
    const p3 = [x - size * Math.cos(a) - size * 0.5 * Math.sin(a), y - size * Math.sin(a) + size * 0.5 * Math.cos(a)];
    const d = 'M ' + p1.map(round2).join(' ') + ' L ' + p2.map(round2).join(' ') + ' L ' + p3.map(round2).join(' ') + ' Z';
    return vec('Arrow head', d, null, 0, color);
}
function arcPath(cx, cy, r, a0, a1) {
    // approximate circular arc with line segments (angles in degrees, 0 = up, clockwise positive)
    const pts = [];
    const n = 12;
    for (let k = 0; k <= n; k++) {
        const a = (a0 + (a1 - a0) * k / n) * Math.PI / 180;
        const x = cx + r * Math.sin(a), y = cy - r * Math.cos(a);
        pts.push((k === 0 ? 'M ' : 'L ') + round2(x) + ' ' + round2(y));
    }
    return pts.join(' ');
}
function figureFrame(name, h) {
    const c = figma.createComponent();
    c.name = name;
    c.resize(560, h);
    c.fills = [solid(COL.white)];
    c.strokes = [solid(COL.borderLight)];
    c.strokeWeight = 1;
    c.strokeAlign = 'INSIDE';
    c.cornerRadius = 6;
    c.clipsContent = true;
    return c;
}
function figLabel(parent, s, x, y, o = {}) {
    const t = T(s, { size: o.size || 13, lh: Math.round((o.size || 13) * 1.35), weight: o.weight || 'Regular', color: o.color || COL.text, align: o.align });
    if (o.w) {
        t.textAutoResize = 'HEIGHT';
        t.resize(o.w, t.height);
    }
    place(parent, t, x, y);
    return t;
}
function buildFigureLib() {
    const c = figureFrame('Figure / Practice / Dewey main classes', 236);
    const classes = [
        ['000', 'Computer science, information and general works'], ['100', 'Philosophy and psychology'],
        ['200', 'Religion'], ['300', 'Social sciences'], ['400', 'Language'], ['500', 'Science'],
        ['600', 'Technology'], ['700', 'Arts and recreation'], ['800', 'Literature'], ['900', 'History and geography'],
    ];
    for (let i = 0; i < 10; i++) {
        const col = i < 5 ? 0 : 1, row = i % 5;
        const x = 20 + col * 270, y = 18 + row * 42;
        place(c, rect(250, 34, COL.focusBg, undefined, 4), x, y);
        figLabel(c, classes[i][0], x + 10, y + 8, { size: 14, weight: 'Semi Bold', color: COL.navy });
        const lab = figLabel(c, classes[i][1], x + 52, y + 0, { size: 12, w: 190 });
        lab.y = y + (34 - lab.height) / 2;
    }
    return c;
}
// Passage 1. The angle of the straight run on the comb (left) matches the angle between the sun and
// the food seen from the hive (right). The example angle is the passage's own (60 degrees). No scored
// question needs the figure: the application item asks about food opposite the sun, which it does not show.
function buildFigureBees() {
    const c = figureFrame('Figure / Passage 1 / Angle of the straight run', 268);
    const A = 60, a = A * Math.PI / 180, head = A - 90; // arrow direction in screen degrees (0 = right)
    // left panel: the comb
    place(c, rect(244, 200, COL.amber, COL.borderLight, 6), 16, 44);
    figLabel(c, 'On the comb, inside the hive', 16, 14, { size: 13, weight: 'Semi Bold' });
    const cx = 70, cy = 220, len = 130;
    c.appendChild(vec('Straight up', 'M ' + cx + ' ' + cy + ' L ' + cx + ' 76', COL.muted, 1.5));
    figLabel(c, 'Straight up', cx - 30, 56, { size: 12, color: COL.muted });
    const ex = cx + len * Math.sin(a), ey = cy - len * Math.cos(a);
    c.appendChild(vec('Straight run', 'M ' + cx + ' ' + cy + ' L ' + round2(ex) + ' ' + round2(ey), COL.figLine, 3));
    c.appendChild(arrowHead(round2(ex + 4 * Math.sin(a)), round2(ey - 4 * Math.cos(a)), head, 12, COL.figLine));
    c.appendChild(vec('Angle', arcPath(cx, cy, 40, 0, A), COL.sun, 2));
    figLabel(c, A + '\u00b0', cx + 18, cy - 68, { size: 13, weight: 'Semi Bold', color: COL.sun });
    figLabel(c, 'Straight run', 150, 188, { size: 12, color: COL.navy, weight: 'Medium' });
    // right panel: the field seen from above
    place(c, rect(268, 200, COL.green, COL.borderLight, 6), 276, 44);
    figLabel(c, 'In the field, seen from above', 276, 14, { size: 13, weight: 'Semi Bold' });
    const hx = 330, hy = 222, flen = 130;
    c.appendChild(vec('Sun direction', 'M ' + hx + ' ' + hy + ' L ' + hx + ' 92', COL.muted, 1.5));
    const sun = figma.createEllipse();
    sun.resize(22, 22);
    sun.fills = [solid(COL.sun)];
    sun.name = 'Sun';
    place(c, sun, hx - 11, 62);
    figLabel(c, 'Sun', hx + 16, 64, { size: 12, color: COL.sun, weight: 'Medium' });
    const fx = hx + flen * Math.sin(a), fy = hy - flen * Math.cos(a);
    c.appendChild(vec('Flight to food', 'M ' + hx + ' ' + hy + ' L ' + round2(fx) + ' ' + round2(fy), COL.figLine, 3));
    c.appendChild(arrowHead(round2(fx + 4 * Math.sin(a)), round2(fy - 4 * Math.cos(a)), head, 12, COL.figLine));
    const food = figma.createEllipse();
    food.resize(14, 14);
    food.fills = [solid('#7C3AED')];
    food.name = 'Food';
    place(c, food, round2(fx) + 8, round2(fy) - 18);
    figLabel(c, 'Food', round2(fx) + 26, round2(fy) - 20, { size: 12, color: COL.text, weight: 'Medium' });
    c.appendChild(vec('Angle', arcPath(hx, hy, 40, 0, A), COL.sun, 2));
    figLabel(c, A + '\u00b0', hx + 18, hy - 68, { size: 13, weight: 'Semi Bold', color: COL.sun });
    place(c, rect(16, 16, COL.navy, undefined, 3), hx - 8, hy - 2);
    figLabel(c, 'Hive', hx - 46, hy - 4, { size: 12, color: COL.text, weight: 'Medium' });
    return c;
}
// Passage 2. Local time at places west of London when it is noon in London. The figure shows only
// places to the west, so it does not answer the application item, which concerns a place to the east.
function buildFigureTime() {
    const c = figureFrame('Figure / Passage 2 / Longitude and local time', 236);
    figLabel(c, 'Local time when it is 12:00 in London', 20, 14, { size: 13, weight: 'Semi Bold' });
    const x0 = 500, step = 140, y = 118; // x0 = 0 degrees (London), step px per degree west
    c.appendChild(vec('Longitude line', 'M 56 ' + y + ' L 528 ' + y, COL.figGrid, 2));
    const times = ['12:00', '11:56', '11:52', '11:48'];
    for (let k = 0; k <= 3; k++) {
        const x = x0 - k * step;
        c.appendChild(vec('Tick ' + k, 'M ' + x + ' ' + (y - 7) + ' L ' + x + ' ' + (y + 7), COL.muted, 1.5));
        const l1 = figLabel(c, k === 0 ? '0\u00b0' : k + '\u00b0 W', x, y + 14, { size: 12, color: COL.muted });
        l1.x = x - l1.width / 2;
        const l2 = figLabel(c, times[k], x, y + 32, { size: 13, weight: 'Semi Bold', color: COL.navy });
        l2.x = x - l2.width / 2;
    }
    const lon = figma.createEllipse();
    lon.resize(14, 14);
    lon.fills = [solid(COL.sun)];
    lon.name = 'London';
    place(c, lon, x0 - 7, y - 7);
    const lt = figLabel(c, 'London', x0, y - 34, { size: 12, weight: 'Medium' });
    lt.x = x0 - lt.width / 2;
    const wl = figLabel(c, '\u2190 Further west', 56, y - 34, { size: 12, color: COL.muted });
    wl.name = 'Direction label';
    // bracket for one degree
    c.appendChild(vec('One degree', 'M ' + (x0 - step) + ' 186 L ' + (x0 - step) + ' 194 L ' + x0 + ' 194 L ' + x0 + ' 186', COL.muted, 1.5));
    const nt = figLabel(c, '1 degree of longitude = 4 minutes of local time', x0 - step / 2, 200, { size: 12, color: COL.muted });
    nt.x = round2(Math.min(x0 - step / 2 - nt.width / 2, 560 - 14 - nt.width)); // keep the note inside the figure
    return c;
}
// Passage 3. Air temperature along a line from the countryside through a city, following the text:
// lowest in the countryside, rising across the suburbs, dipping over a large park and peaking in the
// densest part of the centre. No scored question needs the figure.
function buildFigureHeat() {
    const c = figureFrame('Figure / Passage 3 / Temperature across a city', 262);
    c.appendChild(vec('Temperature axis', 'M 48 36 L 48 196', COL.figGrid, 1.5));
    c.appendChild(vec('Distance axis', 'M 48 196 L 540 196', COL.figGrid, 1.5));
    figLabel(c, 'Air temperature', 20, 12, { size: 12, weight: 'Medium', color: COL.muted });
    figLabel(c, 'Warmer', 6, 36, { size: 11, color: COL.muted });
    figLabel(c, 'Cooler', 8, 178, { size: 11, color: COL.muted });
    const d = 'M 60 176 L 100 175 L 130 162 L 160 149 L 190 137 L 214 128 L 232 125 L 246 142 L 266 144 L 280 127 L 300 112 L 324 92 L 344 72 L 360 62 L 376 72 L 396 92 L 420 112 L 444 128 L 468 145 L 492 163 L 512 175 L 536 176';
    c.appendChild(vec('Temperature profile', d, COL.figLine, 3));
    // Zone labels are centred under their part of the profile. Build 1.0.2 let the last two labels
    // touch ("SuburbsCountryside" in the viewer), so each label is now kept inside the drawing and at
    // least 12 units from the label to its right.
    const zones = [['Countryside', 84], ['Suburbs', 178], ['Park', 256], ['Centre', 360], ['Suburbs', 440], ['Countryside', 516]];
    const zl = zones.map(([s, x]) => { const t = figLabel(c, s, x, 204, { size: 12, color: COL.text }); t.x = round2(x - t.width / 2); return t; });
    for (let k = zl.length - 1; k >= 0; k--) {
        const limit = k === zl.length - 1 ? 548 : zl[k + 1].x - 12;
        if (zl[k].x + zl[k].width > limit)
            zl[k].x = round2(limit - zl[k].width);
    }
    figLabel(c, 'Lowest in the countryside', 62, 104, { size: 12, color: COL.muted, w: 92 });
    figLabel(c, 'Dip over a large park', 206, 156, { size: 12, color: COL.muted, w: 104 });
    figLabel(c, 'Peak in the densest part of the centre', 396, 30, { size: 12, color: COL.muted, w: 136 });
    c.appendChild(vec('Leader', 'M 394 44 L 370 60', COL.muted, 1));
    figLabel(c, 'Distance across the city', 236, 230, { size: 12, weight: 'Medium', color: COL.muted });
    return c;
}
// --------------------------------------------------------- page furniture --
function buildOHeader() {
    const c = figma.createComponent();
    c.name = 'Original / Site header';
    c.layoutMode = 'HORIZONTAL';
    c.counterAxisAlignItems = 'CENTER';
    c.paddingLeft = 32;
    c.paddingRight = 32;
    c.itemSpacing = 32;
    c.resize(FRAME_W, 64);
    c.layoutSizingHorizontal = 'FIXED';
    c.layoutSizingVertical = 'FIXED';
    c.fills = [solid(COL.white)];
    c.strokes = [solid(COL.borderLight)];
    c.strokeAlign = 'INSIDE';
    c.strokeTopWeight = 0;
    c.strokeRightWeight = 0;
    c.strokeBottomWeight = 1;
    c.strokeLeftWeight = 0;
    add(c, T(SITE_NAME, { size: 18, weight: 'Bold', color: COL.navy }));
    const nav = Fr('Navigation', { dir: 'HORIZONTAL', gap: 24, cross: 'CENTER' });
    for (const s of ['Home', 'Topics', 'Collections', 'About'])
        add(nav, T(s, { size: 14, weight: 'Medium', color: COL.text }));
    add(c, nav);
    const spacer = Fr('Spacer', { dir: 'HORIZONTAL' });
    add(c, spacer, { grow: true });
    const search = Fr('Search box', { dir: 'HORIZONTAL', pad: [0, 12, 0, 12], cross: 'CENTER', stroke: COL.border, radius: 6, w: 220, h: 36 });
    add(search, T('Search', { size: 14, color: COL.subtle }));
    add(c, search);
    add(c, T('Help', { size: 14, weight: 'Medium', color: COL.navy }));
    return c;
}
function buildSiteMenu(p) {
    const c = figma.createComponent();
    c.name = 'Site menu / ' + p.code;
    c.layoutMode = 'VERTICAL';
    c.itemSpacing = 4;
    c.paddingTop = 16;
    c.paddingBottom = 16;
    c.paddingLeft = 14;
    c.paddingRight = 14;
    c.resize(RAIL_W, 100);
    c.layoutSizingHorizontal = 'FIXED';
    c.layoutSizingVertical = 'HUG';
    c.fills = [solid(COL.white)];
    c.strokes = [solid(COL.borderLight)];
    c.strokeWeight = 1;
    c.strokeAlign = 'INSIDE';
    c.cornerRadius = 8;
    add(c, T('Site menu', { size: 12, weight: 'Semi Bold', color: COL.subtle }), { fillW: true });
    add(c, T('Topics', { size: 15, lh: 21, weight: 'Semi Bold', color: COL.text }), { fillW: true });
    const gap = Fr('Gap', { w: 10, h: 6 });
    add(c, gap);
    add(c, T('All topics', { size: 14, lh: 20, color: COL.text }), { fillW: true });
    SITE_CATEGORIES.forEach((topic) => {
        const isCurrent = topic === p.category;
        add(c, T(topic, { size: 14, lh: 20, weight: isCurrent ? 'Semi Bold' : 'Regular', color: COL.text }), { fillW: true });
        if (isCurrent) {
            const items = ['Overview', p.shortTitle, 'Further reading', 'Glossary'];
            items.forEach((it, k) => {
                const row = add(c, Fr('Item', { dir: 'HORIZONTAL', pad: [4, 8, 4, 12], fill: k === 1 ? COL.current : null, radius: 4 }), { fillW: true });
                add(row, T(it, { size: 13, lh: 18, weight: k === 1 ? 'Semi Bold' : 'Regular', color: k === 1 ? COL.navy : COL.muted }), { fillW: true });
            });
        }
    });
    return c;
}
function buildInfoPanel() {
    const c = figma.createComponent();
    c.name = 'Related information panel';
    c.layoutMode = 'VERTICAL';
    c.itemSpacing = 12;
    c.resize(RAIL_W, 100);
    c.layoutSizingHorizontal = 'FIXED';
    c.layoutSizingVertical = 'HUG';
    c.fills = [];
    add(c, T(INFO_PANEL.title, { size: 12, weight: 'Semi Bold', color: COL.subtle }), { fillW: true });
    for (const g of INFO_PANEL.groups) {
        const card = add(c, Fr(g.heading, { dir: 'VERTICAL', gap: 6, pad: 14, fill: COL.white, stroke: COL.borderLight, radius: 8 }), { fillW: true });
        add(card, T(g.heading, { size: 14, weight: 'Semi Bold', color: COL.text }), { fillW: true });
        for (const it of g.items)
            add(card, T(it, { size: 13, lh: 18, color: COL.navy }), { fillW: true });
    }
    return c;
}
function buildFooter() {
    const c = figma.createComponent();
    c.name = 'Page footer';
    c.layoutMode = 'VERTICAL';
    c.itemSpacing = 10;
    c.paddingTop = 28;
    c.paddingBottom = 28;
    c.paddingLeft = 48;
    c.paddingRight = 48;
    c.resize(FRAME_W, 100);
    c.layoutSizingHorizontal = 'FIXED';
    c.layoutSizingVertical = 'HUG';
    c.fills = [solid(COL.oFooterBg)];
    const links = Fr('Links', { dir: 'HORIZONTAL', gap: 28 });
    for (const s of FOOTER_LINKS)
        add(links, T(s, { size: 13, color: COL.navy }));
    add(c, links);
    add(c, T(FOOTER_NOTE, { size: 12, color: COL.subtle }));
    return c;
}
function bodyText(s, st, mode, kind) {
    const map = {
        title: { size: st.h1, lh: st.lh1, weight: 'Semi Bold', vs: 'fsH1', vl: 'lhH1' },
        heading: { size: st.h2, lh: st.lh2, weight: 'Semi Bold', vs: 'fsH2', vl: 'lhH2' },
        para: { size: st.body, lh: st.lh, weight: 'Regular', vs: 'fsBody', vl: 'lhBody' },
        caption: { size: st.sm, lh: st.lhsm, weight: 'Regular', vs: 'fsSmall', vl: 'lhSmall', color: COL.muted },
        ref: { size: st.sm, lh: st.lhsm, weight: 'Regular', vs: 'fsSmall', vl: 'lhSmall' },
    };
    const m = map[kind];
    const t = T(s, { size: m.size, lh: m.lh, weight: m.weight, color: m.color || COL.text });
    if (mode === 'C') {
        bindv(t, 'fontSize', V[m.vs]);
        bindv(t, 'lineHeight', V[m.vl]);
    }
    return t;
}
function buildColumn(p, mode, figComp, refsOut) {
    const st = mode === 'O' ? O_STYLE : F_STYLE;
    const col = Fr('Reading column', { dir: 'VERTICAL', gap: 0, w: st.col });
    col.layoutSizingVertical = 'HUG';
    if (mode === 'C')
        bindv(col, 'width', V.width);
    refsOut.column = col;
    let seq = 0;
    const title = bodyText(p.title, st, mode, 'title');
    add(col, title, { fillW: true });
    tag(title, 'content', { kind: 'title', seq: seq++ });
    refsOut.title = title;
    refsOut.contentTexts.push(title);
    if (mode === 'C')
        refsOut.focusTop = buildFocusTop(refsOut, col);
    const sectionFrames = [];
    p.sections.forEach((s, i) => {
        const sec = add(col, Fr('Section ' + (i + 1), { dir: 'VERTICAL', gap: st.pg, pad: [st.sp, 0, 0, 0] }), { fillW: true });
        if (mode === 'C') {
            bindv(sec, 'itemSpacing', V.paraGap);
            bindv(sec, 'paddingTop', V.secGap);
            bindv(sec, 'visible', V['show' + (i + 1)]);
        }
        const h = bodyText(s.heading, st, mode, 'heading');
        add(sec, h, { fillW: true });
        tag(h, 'content', { kind: 'heading', seq: seq++ });
        refsOut.contentTexts.push(h);
        s.paragraphs.forEach((para, k) => {
            const t = bodyText(para, st, mode, 'para');
            add(sec, t, { fillW: true });
            tag(t, 'content', { kind: 'para', seq: seq++ });
            refsOut.contentTexts.push(t);
            if (s.figureAfter === k) {
                const fb = add(sec, Fr('Figure block', { dir: 'VERTICAL', gap: 10 }), { fillW: true });
                const inst = figComp.createInstance();
                add(fb, inst);
                tag(inst, 'figure', { seq: seq++, component: figComp.name });
                const cap = bodyText(p.figureCaption, st, mode, 'caption');
                add(fb, cap, { fillW: true });
                tag(cap, 'content', { kind: 'caption', seq: seq++ });
                refsOut.contentTexts.push(cap);
            }
        });
        sectionFrames.push(sec);
    });
    const refs = add(col, Fr('References', { dir: 'VERTICAL', gap: st.pg, pad: [st.sp, 0, 0, 0] }), { fillW: true });
    if (mode === 'C') {
        bindv(refs, 'itemSpacing', V.paraGap);
        bindv(refs, 'paddingTop', V.secGap);
        bindv(refs, 'visible', V.show5);
    }
    const rh = bodyText('References', st, mode, 'heading');
    add(refs, rh, { fillW: true });
    tag(rh, 'content', { kind: 'heading', seq: seq++ });
    refsOut.contentTexts.push(rh);
    for (const r of p.references) {
        const t = bodyText(r, st, mode, 'ref');
        add(refs, t, { fillW: true });
        tag(t, 'content', { kind: 'ref', seq: seq++ });
        refsOut.contentTexts.push(t);
    }
    sectionFrames.push(refs);
    refsOut.sections = sectionFrames;
    if (mode === 'C')
        refsOut.focusBottom = buildFocusBottom(refsOut, col);
    return col;
}
// ------------------------------------------------------------ C components --
function smallButton(label, o = {}) {
    const b = Fr('Button: ' + label, {
        dir: 'HORIZONTAL', main: 'CENTER', cross: 'CENTER', pad: [0, 12, 0, 12], h: o.h || 32,
        fill: o.primary ? COL.navy : COL.white, stroke: o.primary ? COL.navy : COL.control, radius: 6,
    });
    if (o.w) {
        b.resize(o.w, o.h || 32);
        b.layoutSizingHorizontal = 'FIXED';
    }
    add(b, T(label, { size: o.size || 13, weight: 'Medium', color: o.primary ? COL.white : COL.navy }));
    // Without a set width, the button hugs its label. Setting this explicitly after the label is added
    // keeps the width correct whether or not the earlier resize switched the frame to a fixed width.
    if (!o.w)
        b.layoutSizingHorizontal = 'HUG';
    return b;
}
// One option button. The selected state is a tinted rectangle with a stronger border,
// placed behind the single label, so that screen readers hear each label once.
function chip(label, selVar, h = 32) {
    const c = Fr('Option: ' + label, { dir: 'HORIZONTAL', main: 'CENTER', cross: 'CENTER', h, fill: COL.white, stroke: COL.control, radius: 6 });
    add(c, T(label, { size: 13, weight: 'Medium', color: COL.navy }));
    const sel = figma.createRectangle();
    sel.name = 'Selected';
    sel.resize(Math.max(1, c.width), h);
    sel.fills = [solid(COL.selBg)];
    sel.strokes = [solid(COL.navy)];
    sel.strokeWeight = 2;
    sel.strokeAlign = 'INSIDE';
    sel.cornerRadius = 6;
    c.insertChild(0, sel);
    sel.layoutPositioning = 'ABSOLUTE';
    sel.x = 0;
    sel.y = 0;
    sel.constraints = { horizontal: 'STRETCH', vertical: 'STRETCH' };
    bindv(sel, 'visible', selVar);
    return { chip: c, sel };
}
function chipRow(parent, labels, vars, actions, gap = 4) {
    const row = add(parent, Fr('Options', { dir: 'HORIZONTAL', gap }), { fillW: true });
    const chips = [];
    labels.forEach((l, i) => {
        const { chip: c, sel } = chip(l, vars[i]);
        add(row, c, { fillW: true });
        chips.push({ c, sel });
        onClick(c, actions[i]);
    });
    return { row, chips };
}
function groupHeader(label, valueVar, defaultValue) {
    const r = Fr('Label row', { dir: 'HORIZONTAL', main: 'SPACE_BETWEEN', cross: 'CENTER' });
    add(r, T(label, { size: 13, weight: 'Semi Bold', color: COL.text }));
    if (valueVar) {
        const v = T(defaultValue, { size: 13, weight: 'Regular', color: COL.muted });
        bindv(v, 'characters', valueVar);
        v.name = 'Current value';
        add(r, v);
    }
    return r;
}
function tickBox(v) {
    const box = Fr('Checkbox', { w: 18, h: 18, fill: COL.white, stroke: COL.navy, strokeW: 1.5, radius: 4 });
    const on = Fr('Ticked', { w: 18, h: 18, fill: COL.navy, radius: 4 });
    on.appendChild(vec('Tick', 'M 4.5 9.2 L 7.6 12.3 L 13.6 5.8', COL.white, 2));
    box.appendChild(on);
    on.x = 0;
    on.y = 0;
    bindv(on, 'visible', v);
    return box;
}
function buildPanel(refs) {
    const panel = Fr('Presentation settings panel', { dir: 'VERTICAL', gap: 16, pad: 16, fill: COL.panelBg, stroke: COL.border, radius: 10, w: PANEL_W });
    panel.layoutSizingVertical = 'HUG';
    panel.effects = [{ type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a: 0.06 }, offset: { x: 0, y: 2 }, radius: 8, spread: 0, visible: true, blendMode: 'NORMAL' }];
    bindv(panel, 'visible', V.panelOpen);
    // header
    const head = add(panel, Fr('Panel header', { dir: 'HORIZONTAL', main: 'SPACE_BETWEEN', cross: 'CENTER' }), { fillW: true });
    add(head, T('Presentation settings', { size: 15, weight: 'Semi Bold', color: COL.text }));
    const hide = add(head, smallButton('Hide', { h: 28 }));
    onClick(hide, [setv(V.panelOpen, bool(false)), setv(V.panelClosed, bool(true))]);
    // text size
    const g1 = add(panel, Fr('Text size', { dir: 'VERTICAL', gap: 8 }), { fillW: true });
    add(g1, groupHeader('Text size', V.lblTS, TS_DEFAULT + ' px'), { fillW: true });
    chipRow(g1, TS.map(String), TS.map(s => V['selTS' + s]), TS.map(s => aTextSize(s)));
    // line spacing
    const g2 = add(panel, Fr('Line spacing', { dir: 'VERTICAL', gap: 8 }), { fillW: true });
    add(g2, groupHeader('Line spacing', V.lblLS, LS_DEFAULT.toFixed(1)), { fillW: true });
    chipRow(g2, LS.map(r => r.toFixed(1)), LS.map(r => V['selLS' + r.toFixed(1)]), LS.map(r => aLineSpacing(r)));
    // width
    const g3 = add(panel, Fr('Reading width', { dir: 'VERTICAL', gap: 8 }), { fillW: true });
    add(g3, groupHeader('Reading width', V.lblW, WIDTHS.filter(w => w.key === W_DEFAULT)[0].label), { fillW: true });
    chipRow(g3, WIDTHS.map(w => w.label), WIDTHS.map(w => V['selW' + w.key]), WIDTHS.map(w => aWidth(w.key)));
    // elements
    const g4 = add(panel, Fr('Page elements', { dir: 'VERTICAL', gap: 4 }), { fillW: true });
    add(g4, groupHeader('Page elements', null, ''), { fillW: true });
    for (const e of ELEMENTS) {
        const row = add(g4, Fr('Toggle: ' + e.label, { dir: 'HORIZONTAL', gap: 10, cross: 'CENTER', pad: [4, 0, 4, 0] }), { fillW: true });
        add(row, tickBox(V['el_' + e.key]));
        add(row, T(e.label, { size: 14, color: COL.text }));
        onClick(row, aToggle(e.key));
    }
    // section focus
    const g5 = add(panel, Fr('Section Focus', { dir: 'VERTICAL', gap: 8 }), { fillW: true });
    add(g5, groupHeader('Section Focus', V.lblFocus, 'Off'), { fillW: true });
    chipRow(g5, ['Off', 'On'], [V.focusOff, V.focusOn], [() => aFocusOff(refs), () => aFocusOn(refs)]);
    // divider and reset
    add(panel, Fr('Divider', { h: 1, fill: COL.border }), { fillW: true });
    const resetBtn = add(panel, smallButton('Reset to starting layout', { h: 36 }), { fillW: true });
    bindv(resetBtn, 'visible', V.resetIdle);
    onClick(resetBtn, [setv(V.confirmReset, bool(true)), setv(V.resetIdle, bool(false))]);
    const confirm = add(panel, Fr('Reset confirmation', { dir: 'VERTICAL', gap: 8 }), { fillW: true });
    add(confirm, T('Reset all settings and return to the top of the page?', { size: 13, lh: 18, weight: 'Medium', color: COL.text }), { fillW: true });
    const crow = add(confirm, Fr('Buttons', { dir: 'HORIZONTAL', gap: 8 }), { fillW: true });
    const cancel = add(crow, smallButton('Cancel', { h: 32 }), { fillW: true });
    onClick(cancel, [setv(V.confirmReset, bool(false)), setv(V.resetIdle, bool(true))]);
    const doReset = add(crow, smallButton('Reset', { h: 32, primary: true }), { fillW: true });
    onClick(doReset, () => aResetConfirmed(refs));
    bindv(confirm, 'visible', V.confirmReset);
    return panel;
}
function buildPanelOpener() {
    const b = Fr('Show presentation settings', { dir: 'HORIZONTAL', main: 'CENTER', cross: 'CENTER', w: PANEL_W, h: 40, fill: COL.white, stroke: COL.control, radius: 10 });
    add(b, T('Show presentation settings', { size: 14, weight: 'Medium', color: COL.navy }));
    bindv(b, 'visible', V.panelClosed);
    onClick(b, [setv(V.panelOpen, bool(true)), setv(V.panelClosed, bool(false))]);
    return b;
}
// The position label is five fixed texts, one per section, each shown only with its section, so
// no text has to be computed while the prototype runs.
function posLabelText(size = 14) {
    const f = Fr('Position in passage', { dir: 'HORIZONTAL' });
    for (let j = 1; j <= 5; j++) {
        const t = T('Section ' + j + ' of 5', { size, weight: 'Medium', color: COL.text });
        t.name = 'Position label ' + j;
        bindv(t, 'visible', V['show' + j]);
        add(f, t);
    }
    return f;
}
function buildFocusTop(refs, parent) {
    const wrap = add(parent, Fr('Section Focus bar (top)', { dir: 'VERTICAL', pad: [24, 0, 0, 0] }), { fillW: true });
    bindv(wrap, 'visible', V.focusOn);
    const bar = add(wrap, Fr('Bar', { dir: 'VERTICAL', gap: 10, pad: [12, 16, 12, 16], fill: COL.focusBg, radius: 8 }), { fillW: true });
    const r1 = add(bar, Fr('Row', { dir: 'HORIZONTAL', main: 'SPACE_BETWEEN', cross: 'CENTER' }), { fillW: true });
    const left = add(r1, Fr('Status', { dir: 'HORIZONTAL', gap: 8, cross: 'CENTER' }));
    add(left, T('Section Focus', { size: 14, weight: 'Semi Bold', color: COL.navy }));
    add(left, T('\u00b7', { size: 14, color: COL.muted }));
    add(left, posLabelText());
    const full = add(r1, smallButton('Show complete passage', { h: 30 }));
    onClick(full, () => aFocusOff(refs));
    const r2 = add(bar, Fr('Sections', { dir: 'HORIZONTAL', gap: 6, cross: 'CENTER' }));
    add(r2, T('Go to section', { size: 13, color: COL.muted }));
    for (let i = 1; i <= 5; i++) {
        const { chip: c } = chip(String(i), V['show' + i], 28);
        c.resize(32, 28);
        c.layoutSizingHorizontal = 'FIXED';
        onClick(c, () => aGoSection(i, refs));
        add(r2, c);
    }
    return wrap;
}
function buildFocusBottom(refs, parent) {
    const wrap = add(parent, Fr('Section Focus bar (bottom)', { dir: 'VERTICAL', pad: [32, 0, 0, 0] }), { fillW: true });
    bindv(wrap, 'visible', V.focusOn);
    const bar = add(wrap, Fr('Bar', { dir: 'HORIZONTAL', main: 'SPACE_BETWEEN', cross: 'CENTER', pad: [12, 16, 12, 16], fill: COL.focusBg, radius: 8 }), { fillW: true });
    const slotL = add(bar, Fr('Previous slot', { dir: 'HORIZONTAL', w: 170, h: 32 }));
    const prev = add(slotL, smallButton('\u2190 Previous section', { h: 32 }));
    bindv(prev, 'visible', V.hasPrev);
    onClick(prev, () => aPrev(refs));
    const mid = add(bar, Fr('Middle', { dir: 'VERTICAL', gap: 4, cross: 'CENTER' }));
    add(mid, posLabelText(13));
    const full = add(mid, Fr('Show complete passage link', { dir: 'HORIZONTAL', pad: [2, 4, 2, 4] }));
    add(full, T('Show complete passage', { size: 13, weight: 'Medium', color: COL.navy, underline: true }));
    onClick(full, () => aFocusOff(refs));
    const slotR = add(bar, Fr('Next slot', { dir: 'HORIZONTAL', main: 'MAX', w: 170, h: 32 }));
    const next = add(slotR, smallButton('Next section \u2192', { h: 32 }));
    bindv(next, 'visible', V.hasNext);
    onClick(next, () => aNext(refs));
    return wrap;
}
// ------------------------------------------------------------------ frames --
function topFrame(name, x, y, fill = COL.page) {
    const f = figma.createFrame();
    f.name = name;
    f.resize(FRAME_W, FRAME_H);
    f.x = x;
    f.y = y;
    f.fills = [solid(fill)];
    f.clipsContent = true;
    return f;
}
function studyBar() {
    const bar = Fr('Study navigation', { dir: 'HORIZONTAL', main: 'SPACE_BETWEEN', cross: 'CENTER', pad: [14, 32, 14, 32], fill: COL.studyBg, stroke: COL.borderLight, sides: [1, 0, 0, 0] });
    const spacer = T(' ', { size: 12, color: COL.subtle });
    spacer.name = 'Spacer';
    add(bar, spacer);
    const btn = smallButton('Return to the start screen', { h: 32 });
    onClick(btn, [navigateTo(LAUNCHER)]);
    add(bar, btn);
    tag(bar, 'studybar');
    return bar;
}
function simplifiedHeader(p, mode) {
    const h = Fr('Header', { dir: 'HORIZONTAL', gap: 24, cross: 'CENTER', pad: [0, 32, 0, 32], h: HEADER_H, fill: COL.white, stroke: COL.borderLight, sides: [0, 0, 1, 0] });
    add(h, T(SITE_NAME, { size: 16, weight: 'Semi Bold', color: COL.navy }));
    const path = T('Home  ›  Topics  ›  ' + p.category + '  ›  ' + p.shortTitle, { size: 14, color: COL.muted });
    path.name = 'Location path';
    if (mode === 'C')
        bindv(path, 'visible', V.el_path);
    add(h, path);
    tag(path, 'locationPath');
    return h;
}
function buildSimplified(p, mode, x, y, comps) {
    const f = topFrame(p.code + ' · ' + mode, x, y);
    f.overflowDirection = 'VERTICAL';
    const refs = { column: null, title: null, focusTop: null, focusBottom: null, sections: [], contentTexts: [] };
    const page = Fr('Page', { dir: 'VERTICAL', w: FRAME_W });
    page.layoutSizingVertical = 'HUG';
    page.fills = [];
    place(f, page, 0, 0);
    refs.top = add(page, simplifiedHeader(p, mode), { fillW: true }); // top of the page, never hidden
    const body = Fr('Body', { dir: 'HORIZONTAL', main: 'CENTER', pad: [BODY_TOP, 0, 96, 0] });
    add(page, body, { fillW: true });
    add(body, buildColumn(p, mode, comps.figure, refs));
    if (mode === 'C') {
        const footer = comps.footer.createInstance();
        add(page, footer, { fillW: true });
        bindv(footer, 'visible', V.el_footer);
        tag(footer, 'optional', { el: 'footer' });
        const rail = Fr('Left rail', { dir: 'VERTICAL', gap: 16, w: RAIL_W });
        rail.layoutSizingVertical = 'HUG';
        const menu = comps.menu.createInstance();
        add(rail, menu);
        bindv(menu, 'visible', V.el_menu);
        tag(menu, 'optional', { el: 'menu' });
        const info = comps.info.createInstance();
        add(rail, info);
        bindv(info, 'visible', V.el_info);
        tag(info, 'optional', { el: 'info' });
        add(page, rail, { abs: { x: RAIL_X, y: HEADER_H + BODY_TOP } });
        refs.rail = rail;
        refs.footer = footer;
        // The rail is positioned absolutely, so it does not lengthen the page by itself. Without a minimum
        // height, a short section in Section Focus let the footer run over the rail (seen in the viewer,
        // build 1.0.3). The minimum is the rail's height with both elements shown plus a margin. It is
        // shorter than every complete passage at every setting, so it only affects Section Focus.
        const railFull = comps.menu.height + 16 + comps.info.height;
        body.minHeight = BODY_TOP + railFull + RAIL_MARGIN;
    }
    add(page, studyBar(), { fillW: true });
    if (mode === 'C') {
        const panel = buildPanel(refs);
        const opener = buildPanelOpener();
        place(f, opener, PANEL_X, PANEL_Y);
        place(f, panel, PANEL_X, PANEL_Y);
        f.numberOfFixedChildren = 2;
        refs.panel = panel;
        refs.opener = opener;
    }
    tag(f, 'condition', { passage: p.key, mode });
    return { frame: f, refs };
}
function buildOriginal(p, x, y, comps) {
    const f = topFrame(p.code + ' · O', x, y, COL.white);
    f.overflowDirection = 'VERTICAL';
    const refs = { column: null, title: null, focusTop: null, focusBottom: null, sections: [], contentTexts: [] };
    const page = Fr('Page', { dir: 'VERTICAL', w: FRAME_W });
    page.layoutSizingVertical = 'HUG';
    place(f, page, 0, 0);
    add(page, comps.oHeader.createInstance());
    const row = Fr('Main', { dir: 'HORIZONTAL' });
    add(page, row, { fillW: true });
    const left = Fr('Site menu column', { dir: 'VERTICAL', pad: [24, 20, 24, 20], w: 280, fill: COL.oMenuBg, stroke: COL.borderLight, sides: [0, 1, 0, 0] });
    add(left, comps.menu.createInstance());
    add(row, left, { fillH: true });
    const content = Fr('Content', { dir: 'VERTICAL', gap: 14, pad: [28, 50, 72, 50], fill: COL.white });
    add(row, content, { grow: true });
    content.layoutSizingHorizontal = 'FILL';
    const crumb = T('Home  ›  Topics  ›  ' + p.category + '  ›  ' + p.shortTitle, { size: 13, color: COL.muted });
    crumb.name = 'Breadcrumb';
    add(content, crumb);
    // The column's section padding provides the space below the title.
    const col = buildColumn(p, 'O', comps.figure, refs);
    add(content, col);
    const right = Fr('Related information column', { dir: 'VERTICAL', pad: [24, 30, 24, 30], w: 300, fill: COL.oBg, stroke: COL.borderLight, sides: [0, 0, 0, 1] });
    add(right, comps.info.createInstance());
    add(row, right, { fillH: true });
    add(page, comps.footer.createInstance());
    add(page, studyBar(), { fillW: true });
    tag(f, 'condition', { passage: p.key, mode: 'O' });
    return { frame: f, refs };
}
function buildLauncher(x, y) {
    const f = topFrame('Start screen', x, y, COL.white);
    const wrap = Fr('Launcher', { dir: 'VERTICAL', gap: 28, pad: [56, 80, 40, 80], w: FRAME_W });
    place(f, wrap, 0, 0);
    const head = Fr('Heading', { dir: 'VERTICAL', gap: 8 });
    add(head, T('Session start screen', { size: 28, weight: 'Semi Bold', color: COL.text }));
    add(head, T('Select the item that the researcher names.', { size: 16, color: COL.muted }));
    add(wrap, head);
    const body = Fr('Columns', { dir: 'HORIZONTAL', gap: 64 });
    add(wrap, body);
    const grid = Fr('Grid', { dir: 'VERTICAL', gap: 14 });
    add(body, grid);
    const hdr = Fr('Column headings', { dir: 'HORIZONTAL', gap: 16, cross: 'CENTER' });
    add(hdr, Fr('Spacer', { w: 140, h: 20 }));
    for (const m of ['O', 'F', 'C']) {
        const cell = Fr(m, { dir: 'HORIZONTAL', main: 'CENTER', w: 200, h: 20 });
        add(cell, T(m, { size: 14, weight: 'Semi Bold', color: COL.muted }));
        add(hdr, cell);
    }
    add(grid, hdr);
    const tiles = {};
    for (const p of PASSAGES) {
        const r = Fr(p.code, { dir: 'HORIZONTAL', gap: 16, cross: 'CENTER' });
        const lab = Fr('Row label', { dir: 'HORIZONTAL', cross: 'CENTER', w: 140, h: 64 });
        add(lab, T(p.code, { size: 16, weight: 'Semi Bold', color: COL.text }));
        add(r, lab);
        for (const m of ['O', 'F', 'C']) {
            const t = Fr('Open ' + p.code + ' ' + m, { dir: 'VERTICAL', gap: 2, main: 'CENTER', pad: [0, 16, 0, 16], w: 200, h: 64, fill: COL.panelBg, stroke: COL.control, radius: 8 });
            add(t, T(p.code + ' · ' + m, { size: 16, weight: 'Semi Bold', color: COL.navy }));
            add(t, T('Start', { size: 12, color: COL.subtle }));
            add(r, t);
            tiles[p.key + m] = t;
        }
        add(grid, r);
    }
    const side = Fr('Utilities', { dir: 'VERTICAL', gap: 14, w: 320 });
    add(body, side);
    add(side, T('Other screens', { size: 14, weight: 'Semi Bold', color: COL.muted }));
    const util = {};
    for (const [k, label, note] of [
        ['display', 'Display check', 'Check that the whole screen is visible'],
        ['pause', 'Pause screen', 'Hide the reading material between tasks'],
        ['back', 'Go back to the previous page', 'Returns to the last page with its settings kept'],
    ]) {
        const t = Fr(label, { dir: 'VERTICAL', gap: 2, main: 'CENTER', pad: [0, 16, 0, 16], w: 320, h: 64, fill: COL.white, stroke: COL.control, radius: 8 });
        add(t, T(label, { size: 15, weight: 'Semi Bold', color: COL.navy }));
        add(t, T(note, { size: 12, color: COL.subtle }));
        add(side, t, { fillW: true });
        util[k] = t;
    }
    return { frame: f, tiles, util };
}
function buildDisplayCheck(x, y) {
    const f = topFrame('Display check', x, y, COL.white);
    const border = rect(FRAME_W, FRAME_H, null);
    border.strokes = [solid(COL.navy)];
    border.strokeWeight = 6;
    border.strokeAlign = 'INSIDE';
    border.name = 'Edge';
    place(f, border, 0, 0);
    const L = 56;
    const corners = [
        [16, 16, 'M 0 ' + L + ' L 0 0 L ' + L + ' 0'],
        [FRAME_W - 16 - L, 16, 'M 0 0 L ' + L + ' 0 L ' + L + ' ' + L],
        [16, FRAME_H - 16 - L, 'M 0 0 L 0 ' + L + ' L ' + L + ' ' + L],
        [FRAME_W - 16 - L, FRAME_H - 16 - L, 'M ' + L + ' 0 L ' + L + ' ' + L + ' L 0 ' + L],
    ];
    corners.forEach((cn, i) => { const v = vec('Corner ' + (i + 1), cn[2], COL.sun, 6); place(f, v, cn[0], cn[1]); });
    const mid = Fr('Message', { dir: 'VERTICAL', gap: 14, cross: 'CENTER', w: 760 });
    add(mid, T('Display check', { size: 28, weight: 'Semi Bold', color: COL.text }));
    add(mid, T('All four orange corner marks and the blue border should be visible.', { size: 18, lh: 28, color: COL.text, align: 'CENTER' }), { fillW: true });
    add(mid, T('Please tell the researcher whether you can read this sentence comfortably.', { size: TS_DEFAULT, lh: round2(TS_DEFAULT * LS_DEFAULT), color: COL.muted, align: 'CENTER' }), { fillW: true });
    const btn = smallButton('Return to the start screen', { h: 36 });
    onClick(btn, [navigateTo(LAUNCHER)]);
    add(mid, btn);
    place(f, mid, (FRAME_W - 760) / 2, 200);
    return f;
}
function buildPause(x, y) {
    const f = topFrame('Pause screen', x, y, COL.white);
    const mid = Fr('Message', { dir: 'VERTICAL', gap: 20, cross: 'CENTER', w: 760 });
    add(mid, T('Please wait for the researcher’s instructions.', { size: 22, lh: 32, weight: 'Medium', color: COL.text, align: 'CENTER' }), { fillW: true });
    const btn = smallButton('Return to the start screen', { h: 36 });
    onClick(btn, [navigateTo(LAUNCHER)]);
    add(mid, btn);
    place(f, mid, (FRAME_W - 760) / 2, 290);
    return f;
}
const CHECKS = [];
let PLAN_BLOCKED = false; // the Figma plan refused multi-action or conditional interactions
const NAV_FALLBACK = []; // layers that received a navigation-only interaction instead
function check(name, ok, detail = '') { CHECKS.push({ name, ok, detail }); }
function contentList(frame) {
    const nodes = frame.findAll((n) => { const t = getTag(n); return t && (t.role === 'content' || t.role === 'figure'); });
    return nodes.map((n) => { const t = getTag(n); return { seq: t.seq, kind: t.kind || 'figure', node: n, value: n.type === 'TEXT' ? n.characters : t.component }; })
        .sort((a, b) => a.seq - b.seq);
}
function rel(node, frame) {
    const b = node.absoluteBoundingBox, fb = frame.absoluteBoundingBox;
    return { x: round2(b.x - fb.x), y: round2(b.y - fb.y), w: round2(b.width), h: round2(b.height) };
}
function lh(n) { const v = n.lineHeight; return v && v.unit === 'PIXELS' ? round2(v.value) : -1; }
function setDefault(key, value) { V[key].setValueForMode(MODE_ID, value); }
function snapshot() { const s = {}; for (const [k] of VAR_DEFS)
    s[k] = V[k].valuesByMode[MODE_ID]; return s; }
function restore(s) { for (const k of Object.keys(s))
    V[k].setValueForMode(MODE_ID, s[k]); }
function overlaps(a, b) { return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h; }
function runChecks(built) {
    const snap = snapshot();
    for (const p of PASSAGES) {
        const O = built[p.key + 'O'], F = built[p.key + 'F'], Cc = built[p.key + 'C'];
        // 1. content parity
        const lo = contentList(O.frame), lf = contentList(F.frame), lc = contentList(Cc.frame);
        const same = (a, b) => a.length === b.length && a.every((x, i) => x.value === b[i].value && x.kind === b[i].kind);
        check(p.code + ': passage content identical in O, F and C', same(lo, lf) && same(lo, lc), lo.length + ' content items each (title, headings, paragraphs, figure, caption, references)');
        // 2. F and C start identically
        let diffs = [];
        lf.forEach((a, i) => {
            const b = lc[i];
            if (a.node.type === 'TEXT') {
                if (a.node.fontSize !== b.node.fontSize)
                    diffs.push(a.kind + ' size ' + a.node.fontSize + '/' + b.node.fontSize);
                if (Math.abs(lh(a.node) - lh(b.node)) > 0.01)
                    diffs.push(a.kind + ' line height ' + lh(a.node) + '/' + lh(b.node));
                if (JSON.stringify(a.node.fontName) !== JSON.stringify(b.node.fontName))
                    diffs.push(a.kind + ' font');
            }
            const ra = rel(a.node, F.frame), rb = rel(b.node, Cc.frame);
            if (ra.x !== rb.x || ra.y !== rb.y || ra.w !== rb.w || ra.h !== rb.h)
                diffs.push(a.kind + ' #' + a.seq + ' position F ' + JSON.stringify(ra) + ' C ' + JSON.stringify(rb));
        });
        check(p.code + ': F and the starting state of C have identical reading settings and layout', diffs.length === 0, diffs.length ? diffs.slice(0, 4).join('; ') : 'text size, line height, font, position and size of every content item match');
        // optional elements at the start
        const optC = Cc.frame.findAll((n) => { const t = getTag(n); return t && t.role === 'optional'; });
        const visibleOpt = optC.filter((n) => n.visible).map((n) => getTag(n).el);
        const pathF = F.frame.findOne((n) => { const t = getTag(n); return t && t.role === 'locationPath'; });
        const pathC = Cc.frame.findOne((n) => { const t = getTag(n); return t && t.role === 'locationPath'; });
        check(p.code + ': optional elements start with the same visibility in F and C', visibleOpt.length === 0 && pathF.visible === true && pathC.visible === true && !Cc.refs.focusTop.visible && !Cc.refs.focusBottom.visible, 'Location path shown. Site menu, related information and footer hidden. Section Focus off');
        // 3. panel does not move the reading area; geometry across widths and elements
        const colRef = rel(Cc.refs.column, Cc.frame), titleRef = rel(Cc.refs.title, Cc.frame);
        setDefault('panelOpen', false);
        setDefault('panelClosed', true);
        const colClosed = rel(Cc.refs.column, Cc.frame), titleClosed = rel(Cc.refs.title, Cc.frame);
        setDefault('panelOpen', true);
        setDefault('panelClosed', false);
        check(p.code + ': opening or hiding the panel leaves the reading area unchanged', JSON.stringify(colRef) === JSON.stringify(colClosed) && JSON.stringify(titleRef) === JSON.stringify(titleClosed), 'column ' + JSON.stringify(colRef));
        const panelBox = rel(Cc.refs.panel, Cc.frame);
        setDefault('confirmReset', true);
        setDefault('resetIdle', false);
        const panelConfirm = rel(Cc.refs.panel, Cc.frame);
        setDefault('confirmReset', false);
        setDefault('resetIdle', true);
        check(p.code + ': control panel fits inside the 720-unit viewport', panelBox.y + panelBox.h <= FRAME_H && panelConfirm.y + panelConfirm.h <= FRAME_H, 'panel bottom at ' + (panelBox.y + panelBox.h) + ' (' + (panelConfirm.y + panelConfirm.h) + ' while confirming reset)');
        const geo = [];
        const rail = Cc.frame.findOne((n) => n.name === 'Left rail');
        for (const w of WIDTHS) {
            setDefault('width', w.w);
            for (const menu of [false, true])
                for (const info of [false, true]) {
                    setDefault('el_menu', menu);
                    setDefault('el_info', info);
                    const c = rel(Cc.refs.column, Cc.frame);
                    const expectedX = (FRAME_W - w.w) / 2;
                    if (c.w !== w.w || Math.abs(c.x - expectedX) > 0.5)
                        geo.push(w.label + ' column at ' + c.x + ' width ' + c.w);
                    if (c.x + c.w > PANEL_X - 16)
                        geo.push(w.label + ' column reaches the panel');
                    if ((menu || info)) {
                        const r = rel(rail, Cc.frame);
                        if (r.x + r.w > c.x - 16)
                            geo.push(w.label + ' rail meets column');
                    }
                }
        }
        restore(snap);
        check(p.code + ': reading column stays centred and clear of the side areas at every width', geo.length === 0, geo.length ? geo.slice(0, 4).join('; ') : '3 widths x 4 element combinations checked');
        // 4. extreme settings: text stays inside the column; page height
        let overflow = [];
        const extremes = [[16, 1.4, 'N'], [24, 2.0, 'N'], [24, 2.0, 'W'], [16, 1.4, 'W']];
        const heights = [];
        for (const [s, r, wk] of extremes) {
            const d = DERIVED[s];
            setDefault('fsBody', s);
            setDefault('fsH1', d.h1);
            setDefault('fsH2', d.h2);
            setDefault('fsSmall', d.sm);
            setDefault('lhBody', round2(s * r));
            setDefault('lhSmall', round2(d.sm * r));
            setDefault('lhH1', d.lh1);
            setDefault('lhH2', d.lh2);
            setDefault('paraGap', d.pg);
            setDefault('secGap', d.sp);
            setDefault('width', WIDTHS.filter(w => w.key === wk)[0].w);
            const c = rel(Cc.refs.column, Cc.frame);
            for (const t of Cc.refs.contentTexts) {
                const b = rel(t, Cc.frame);
                if (b.x < c.x - 0.5 || b.x + b.w > c.x + c.w + 0.5)
                    overflow.push(t.name);
            }
            heights.push(s + '/' + r + '/' + wk + ': page ' + Math.round(Cc.frame.children[0].height));
        }
        restore(snap);
        check(p.code + ': text stays within the column at the extreme settings', overflow.length === 0, overflow.length ? overflow.slice(0, 3).join('; ') : heights.join(', '));
        // 5. Section Focus states (static layout)
        const fails = [];
        for (let i = 1; i <= 5; i++) {
            setDefault('focusOn', true);
            setDefault('focusOff', false);
            setDefault('focusIndex', i);
            for (let j = 1; j <= 5; j++)
                setDefault('show' + j, j === i);
            setDefault('hasPrev', i > 1);
            setDefault('hasNext', i < 5);
            const vis = Cc.refs.sections.map((s) => s.visible);
            if (vis.filter((x) => x).length !== 1 || !vis[i - 1])
                fails.push('section ' + i);
            if (!Cc.refs.focusTop.visible || !Cc.refs.focusBottom.visible)
                fails.push('bars hidden at ' + i);
            const top = rel(Cc.refs.focusTop, Cc.frame), sec = rel(Cc.refs.sections[i - 1], Cc.frame);
            if (sec.y < top.y + top.h - 0.5)
                fails.push('section ' + i + ' above the bar');
            if (Cc.refs.title.characters !== p.title)
                fails.push('title changed');
            for (const bar of [Cc.refs.focusTop, Cc.refs.focusBottom]) {
                const labels = bar.findAll((n) => /^Position label \d$/.test(n.name) && n.visible);
                if (labels.length !== 1 || labels[0].characters !== 'Section ' + i + ' of 5')
                    fails.push('position label at ' + i);
            }
        }
        restore(snap);
        check(p.code + ': Section Focus shows exactly one section with its location bar', fails.length === 0, fails.length ? fails.join('; ') : 'sections 1 to 5 (5 = references)');
        // 5b. side elements stay above the footer: all page elements shown, every Section Focus state and
        // the full passage, at the smallest and largest settings (short sections make the page shortest)
        const railFails = [];
        setDefault('el_menu', true);
        setDefault('el_info', true);
        setDefault('el_footer', true);
        for (const [s, r, wk] of [[16, 1.4, 'W'], [18, 1.6, 'M'], [24, 2.0, 'N']]) {
            const d = DERIVED[s];
            setDefault('fsBody', s);
            setDefault('fsH1', d.h1);
            setDefault('fsH2', d.h2);
            setDefault('fsSmall', d.sm);
            setDefault('lhBody', round2(s * r));
            setDefault('lhSmall', round2(d.sm * r));
            setDefault('lhH1', d.lh1);
            setDefault('lhH2', d.lh2);
            setDefault('paraGap', d.pg);
            setDefault('secGap', d.sp);
            setDefault('width', WIDTHS.filter(w => w.key === wk)[0].w);
            for (let i = 0; i <= 5; i++) {
                const on = i > 0;
                setDefault('focusOn', on);
                setDefault('focusOff', !on);
                setDefault('focusIndex', on ? i : 1);
                for (let j = 1; j <= 5; j++)
                    setDefault('show' + j, !on || j === i);
                setDefault('hasPrev', on && i > 1);
                setDefault('hasNext', on && i < 5);
                const rb = rel(Cc.refs.rail, Cc.frame), fb = rel(Cc.refs.footer, Cc.frame);
                if (rb.y + rb.h > fb.y - 0.5)
                    railFails.push(s + '/' + r + '/' + wk + (on ? ' section ' + i : ' full passage') + ': side elements end at ' + Math.round(rb.y + rb.h) + ', footer starts at ' + Math.round(fb.y));
            }
        }
        restore(snap);
        check(p.code + ': site menu and related information stay clear of the footer', railFails.length === 0, railFails.length ? railFails.slice(0, 3).join('; ') + (railFails.length > 3 ? ' (+' + (railFails.length - 3) + ' more)' : '') : '3 settings x (full passage + 5 sections), all elements shown');
        // 6. line length estimate at the starting values
        const cpl = (fr) => {
            const paras = contentList(fr).filter((x) => x.kind === 'para').map((x) => x.node);
            let chars = 0, lines = 0;
            for (const n of paras) {
                chars += n.characters.length;
                lines += Math.round(n.height / lh(n));
            }
            return round2(chars / lines);
        };
        check(p.code + ': average characters per line at the starting values', true, 'O ' + cpl(O.frame) + ', F ' + cpl(F.frame) + ', C ' + cpl(Cc.frame));
    }
    const after = snapshot();
    check('Variable defaults restored after the checks', JSON.stringify(after) === JSON.stringify(snap), '');
}
// Wording on participant screens: no description of a condition as better, easier or simplified,
// and no build, version, development or variable information. Passage text is excluded, because it
// is identical in every condition and contains ordinary words such as "fixed".
const BANNED_WORDS = /\b(simplif\w*|original|fixed|customis\w*|customiz\w*|condition\w*|better|easier|easiest|improv\w*|enhanc\w*|optimi\w*|recommended|development|build|version|beta|debug|variable\w*|test\w*|placeholder)\b/i;
function runWordingCheck(frames) {
    const hits = [];
    let n = 0;
    for (const fr of frames) {
        const texts = fr.findAll((x) => x.type === 'TEXT');
        for (const t of texts) {
            let p = t, inContent = false;
            while (p && p !== fr) {
                const g = getTag(p);
                if (g && (g.role === 'content' || g.role === 'figure')) {
                    inContent = true;
                    break;
                }
                p = p.parent;
            }
            if (inContent)
                continue;
            n++;
            const m = String(t.characters).match(BANNED_WORDS);
            if (m)
                hits.push(fr.name + ': "' + t.characters.slice(0, 50) + '" (' + m[0] + ')');
        }
    }
    check('Participant screens: no condition descriptions or technical wording outside the passage text', hits.length === 0, hits.length ? hits.slice(0, 4).join('; ') : n + ' interface and page-furniture text layers checked on ' + frames.length + ' frames');
}
// Figures: every label lies inside its drawing, and no two labels touch or overlap (6 units of
// horizontal clearance). Added in build 1.0.3 after the viewer showed two touching labels.
function runFigureCheck(figs) {
    const hits = [];
    let n = 0;
    const m = 6;
    for (const fig of figs) {
        const texts = fig.findAll((x) => x.type === 'TEXT');
        n += texts.length;
        const boxes = texts.map((t) => ({ s: String(t.characters), x: t.x, y: t.y, w: t.width, h: t.height }));
        for (const b of boxes)
            if (b.x < 0 || b.y < 0 || b.x + b.w > fig.width || b.y + b.h > fig.height)
                hits.push(fig.name + ': "' + b.s + '" outside the drawing');
        for (let i = 0; i < boxes.length; i++)
            for (let j = i + 1; j < boxes.length; j++) {
                const a = boxes[i], b = boxes[j];
                if (overlaps({ x: a.x - m, y: a.y, w: a.w + 2 * m, h: a.h }, b))
                    hits.push(fig.name + ': "' + a.s + '" and "' + b.s + '" touch');
            }
    }
    check('Figures: labels stay inside each drawing and do not touch one another', hits.length === 0, hits.length ? hits.slice(0, 4).join('; ') : n + ' labels in ' + figs.length + ' figures checked');
}
// ------------------------------------------------------------- pages/build --
async function preparePages() {
    const pages = {};
    for (const name of ['Read me', 'Prototype', 'Components']) {
        let page = figma.root.children.filter((p) => p.getPluginData('asvPage') === name)[0];
        if (!page) {
            if (name === 'Read me' && figma.root.children.length === 1 && figma.root.children[0].getPluginData('asvPage') === '') {
                page = figma.root.children[0];
            }
            else {
                page = figma.createPage();
            }
            page.setPluginData('asvPage', name);
        }
        page.name = name;
        await page.loadAsync();
        for (const c of page.children.slice())
            c.remove();
        pages[name] = page;
    }
    return pages;
}
async function prepareVariables() {
    const cols = await figma.variables.getLocalVariableCollectionsAsync();
    for (const c of cols)
        if (c.name === 'ASV prototype settings')
            c.remove();
    const coll = figma.variables.createVariableCollection('ASV prototype settings');
    MODE_ID = coll.modes[0].modeId;
    coll.renameMode(MODE_ID, 'Starting values');
    defineVariables();
    for (const [key, name, type, def] of VAR_DEFS) {
        const v = figma.variables.createVariable(name, coll, type);
        v.setValueForMode(MODE_ID, def);
        V[key] = v;
    }
    return coll;
}
async function loadFonts() {
    for (const style of ['Regular', 'Medium', 'Semi Bold', 'Bold'])
        await figma.loadFontAsync({ family: FONT, style });
    try {
        await figma.loadFontAsync({ family: FONT, style: 'Italic' });
        ITALIC_OK = true;
    }
    catch (e) {
        ITALIC_OK = false;
        WARN.push('Inter Italic is not available, so reference titles are not italic.');
    }
}
function writeReadMe(page, built, coll, stats) {
    const f = figma.createFrame();
    f.name = 'Read me';
    f.layoutMode = 'VERTICAL';
    f.itemSpacing = 14;
    f.paddingTop = 48;
    f.paddingBottom = 48;
    f.paddingLeft = 56;
    f.paddingRight = 56;
    f.resize(1100, 200);
    f.layoutSizingVertical = 'HUG';
    f.layoutSizingHorizontal = 'FIXED';
    f.fills = [solid(COL.white)];
    page.appendChild(f);
    const H = (s) => add(f, T(s, { size: 20, lh: 28, weight: 'Semi Bold' }), { fillW: true });
    const P = (s, color = COL.text) => add(f, T(s, { size: 14, lh: 21, color }), { fillW: true });
    add(f, T('Adaptable Study View research prototype', { size: 30, lh: 38, weight: 'Semi Bold' }), { fillW: true });
    const failedN = CHECKS.filter(c => !c.ok).length;
    P('Status: ' + (CHECKS.length - failedN) + ' of ' + CHECKS.length + ' automatic checks passed. ' + (WARN.length ? WARN.length + ' warnings in ' + warnGroups().length + ' groups (listed at the end).' : 'No warnings.'), failedN || WARN.length ? COL.sun : COL.text);
    P('Build ' + BUILD_VERSION + ', generated ' + new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC by the ASV prototype builder plugin. Rebuilding replaces the Read me, Prototype and Components pages and the variable collection "' + coll.name + '".');
    if (PLAN_BLOCKED) {
        H('Incomplete build: interactions limited by the Figma plan');
        P('Figma refused interactions with several actions or with conditions on the plan used for this file. The customisable controls, Section Focus, reset and the start-screen reset were therefore not added. The start-screen tiles only open their frames, without resetting any settings (' + NAV_FALLBACK.length + ' navigation-only interactions). The layouts, content and automatic checks below are unaffected. Do not use this build with participants. Move the file to a plan with advanced prototyping, such as the Figma for Education plan, and run the builder again.', COL.sun);
    }
    P('Content: study materials version ' + MATERIALS_VERSION + ' (practice passage and Passages 1 to 3, generated from materials.py). Passage IDs PR, P1, P2 and P3 match the question forms, the answer key and the item map. The materials were prepared before ethics review and have not yet been piloted.');
    P('No recruitment, participant feedback, pilot testing or data collection may take place before a favourable Ethics@Bath opinion. Until then, this file supports researcher-only construction and checks.', COL.sun);
    H('How to present');
    P('Open the Prototype page and present from the flow "Start screen". In the prototype viewer, open Options and choose "Fit width and height". Under Options > Advanced settings, untick "Enable Figma shortcuts" (otherwise the arrow keys, N and the space bar move between frames) and "Show hints on click". Options > Hide UI hides the Figma toolbar. Check these settings and the Display check frame at the start of each session.');
    H('Frames');
    P('Start screen (launcher), Display check and Pause screen, then one frame for each passage and condition: Practice, Passage 1, Passage 2 and Passage 3, each as O (original), F (fixed simplified) and C (customisable). Frames are 1440 x 720 units and scroll vertically. Every condition frame has a "Return to the start screen" button at the end of the page. Participant screens show only neutral codes such as "Passage 2 · C" and carry no build, version or condition descriptions.');
    H('Automatic checks run by the builder');
    for (const c of CHECKS)
        P((c.ok ? 'PASS  ' : 'FAIL  ') + c.name + (c.detail ? '. ' + c.detail : ''), c.ok ? COL.text : COL.sun);
    if (WARN.length) {
        H('Warnings (' + WARN.length + ', grouped by message)');
        for (const g of warnGroups())
            P(g.count + ' x  ' + g.msg + (g.example ? '  (first case: ' + g.example + ')' : ''), COL.sun);
    }
    H('Build statistics');
    P(stats);
    P('Interaction logic, variable changes in the running prototype and display on participants’ devices are not covered by these static checks. See the build specification for the manual checklist.');
    return f;
}
async function main() {
    figma.notify('Building the Adaptable Study View prototype…', { timeout: 4000 });
    await loadFonts();
    const pages = await preparePages();
    const coll = await prepareVariables();
    // components
    await figma.setCurrentPageAsync(pages['Components']);
    const comps = {};
    const compPage = pages['Components'];
    let cy = 0;
    const putComp = (c) => { compPage.appendChild(c); c.x = 0; c.y = cy; cy += c.height + 80; return c; };
    comps.oHeader = putComp(buildOHeader());
    comps.footer = putComp(buildFooter());
    comps.info = putComp(buildInfoPanel());
    const figBuilders = { LIB: buildFigureLib, BEES: buildFigureBees, TIME: buildFigureTime, HEAT: buildFigureHeat };
    const perPassage = {};
    for (const p of PASSAGES) {
        perPassage[p.key] = { figure: putComp(figBuilders[p.topic]()), menu: putComp(buildSiteMenu(p)) };
    }
    // prototype frames
    await figma.setCurrentPageAsync(pages['Prototype']);
    const proto = pages['Prototype'];
    const L = buildLauncher(0, 0);
    LAUNCHER = L.frame;
    proto.appendChild(L.frame);
    const display = buildDisplayCheck(GRID_X, 0);
    proto.appendChild(display);
    const pause = buildPause(GRID_X * 2, 0);
    proto.appendChild(pause);
    const built = {};
    PASSAGES.forEach((p, row) => {
        const y = (row + 1) * GRID_Y;
        const comp = { oHeader: comps.oHeader, footer: comps.footer, info: comps.info, figure: perPassage[p.key].figure, menu: perPassage[p.key].menu };
        const o = buildOriginal(p, 0, y, comp);
        proto.appendChild(o.frame);
        built[p.key + 'O'] = o;
        const f = buildSimplified(p, 'F', GRID_X, y, comp);
        proto.appendChild(f.frame);
        built[p.key + 'F'] = f;
        const c = buildSimplified(p, 'C', GRID_X * 2, y, comp);
        proto.appendChild(c.frame);
        built[p.key + 'C'] = c;
        const lab = T(p.code, { size: 40, weight: 'Semi Bold', color: COL.subtle });
        proto.appendChild(lab);
        lab.x = -520;
        lab.y = y + 20;
    });
    // launcher interactions
    for (const p of PASSAGES) {
        for (const m of ['O', 'F', 'C'])
            onClick(L.tiles[p.key + m], aDefaults(true).concat([navigateTo(built[p.key + m].frame)]));
    }
    onClick(L.util['display'], [navigateTo(display)]);
    onClick(L.util['pause'], [navigateTo(pause)]);
    onClick(L.util['back'], [back()]);
    // apply interactions
    let nActions = 0, nApplied = 0;
    const countActions = (acts) => acts.reduce((n, a) => n + 1 + (a.type === 'CONDITIONAL' ? a.conditionalBlocks.reduce((m, b) => m + countActions(b.actions), 0) : 0), 0);
    for (const r of PENDING_REACTIONS) {
        const acts = typeof r.actions === 'function' ? r.actions() : r.actions;
        try {
            await r.node.setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: acts }]);
            nActions += countActions(acts);
            nApplied++;
        }
        catch (e) {
            const msg = String(e);
            if (/current plan/i.test(msg)) {
                PLAN_BLOCKED = true;
                // Keep simple navigation working (for example the start-screen tiles) so that the
                // layouts can still be reviewed. Settings are not reset in this case.
                const navs = acts.filter((a) => a.type === 'NODE' && a.navigation === 'NAVIGATE');
                if (navs.length === 1) {
                    try {
                        await r.node.setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [navs[0]] }]);
                        NAV_FALLBACK.push(r.node.name);
                        nActions += 1;
                        nApplied++;
                        continue;
                    }
                    catch (e2) { }
                }
            }
            WARN.push('interaction on ' + r.node.name + ' :: ' + msg);
        }
    }
    // flows
    const flows = [{ nodeId: L.frame.id, name: 'Start screen' }];
    for (const p of PASSAGES)
        for (const m of ['O', 'F', 'C'])
            flows.push({ nodeId: built[p.key + m].frame.id, name: p.code + ' · ' + m });
    proto.flowStartingPoints = flows;
    // checks and report
    runChecks(built);
    runWordingCheck(proto.children.filter((n) => n.type === 'FRAME'));
    runFigureCheck(PASSAGES.map(p => perPassage[p.key].figure));
    const nNodes = proto.findAll(() => true).length + compPage.findAll(() => true).length;
    const stats = VAR_DEFS.length + ' variables. ' + nApplied + ' of ' + PENDING_REACTIONS.length + ' interactive layers received interactions (' + nActions + ' actions in total' + (NAV_FALLBACK.length ? ', ' + NAV_FALLBACK.length + ' of them navigation only' : '') + '). ' + flows.length + ' flow starting points. ' + nNodes + ' layers.';
    if (PLAN_BLOCKED) {
        const note = T('INCOMPLETE BUILD. The Figma plan used for this file does not allow interactions with several actions or with conditions, so the customisable controls, Section Focus, reset and the start-screen reset are missing. Do not use this file with participants. Move the file to a plan with advanced prototyping (for example the Figma for Education plan) and run the builder again. See the Read me page.', { size: 28, lh: 38, weight: 'Semi Bold', color: COL.sun });
        proto.appendChild(note);
        note.textAutoResize = 'HEIGHT';
        note.resize(FRAME_W, note.height);
        note.x = 0;
        note.y = -note.height - 80;
        note.name = 'Incomplete build notice';
    }
    writeReadMe(pages['Read me'], built, coll, stats);
    figma.viewport.scrollAndZoomIntoView([L.frame]);
    const failed = CHECKS.filter(c => !c.ok).length;
    console.log('[ASV] checks', JSON.stringify(CHECKS));
    console.log('[ASV] warning groups', JSON.stringify(warnGroups()));
    const g = warnGroups();
    figma.closePlugin((PLAN_BLOCKED ? 'Incomplete build: this Figma plan blocks most interactions. ' : 'Prototype built. ') + (CHECKS.length - failed) + ' of ' + CHECKS.length + ' checks passed' + (WARN.length ? ', ' + WARN.length + ' warnings. First: ' + g[0].msg.slice(0, 120) : '') + '. See the Read me page.');
}
main().catch((e) => {
    figma.closePlugin('Build stopped: ' + (e && e.message ? e.message : e));
});

import type { TravelStoryData } from '../types';

const P = '/assets/images/spiti/';
const PP = '/assets/images/profile/';

export const spitiData: TravelStoryData = {
  themeKey: 'spiti',
  navEyebrow: '🏔️ Spiti Valley · Trip Log · 2024',
  seoTitle: 'Spiti Valley Trip Log — Ravi Varma Gottumukkala',
  seoDescription: 'An 8-day motorcycle trip through Spiti Valley: Delhi to Manali, a water crossing that drowned two bikes, Kunzum Pass at night, and the world\'s highest post office.',
  hero: {
    eyebrow: 'Trip Log · Spiti Valley, Himachal · 2024',
    titleHtml: '<span class="grad">Spiti</span><br>The Journey Itself<br>Is the Destination',
    sub: "Delhi. Manali. Royal Enfields. A water crossing that swallowed two bikes. A military tow at midnight. Eight days of weather, welds, and one of the best rides of my life — exactly how it happened.",
    quote: '"The road to Kaza isn\'t a road. It\'s a road to heaven with deductibles."',
    stats: [
      { val: '4,551m', lab: 'Peak pass' },
      { val: '~900km', lab: 'Total rode' },
      { val: '8 days', lab: 'On the road' },
      { val: '2', lab: 'Drowned bikes' },
    ],
    flags: true,
    mountainFill: 'rgba(125,211,252,0.035)',
  },
  outro: {
    eyebrow: 'Trip complete · Spiti 2024',
    headingHtml: 'The Journey Itself<br><span class="grad">Was the Destination.</span>',
    quote:
      '"Every flooded engine, every towed kilometre, every pitch-black switchback — they weren\'t detours from the trip. They were the trip."',
    sub: "Spiti didn't care whether I was ready. It asked questions you can't answer at sea level. It answered some I didn't know I was asking. Then it handed me my bike back, waved me off, and told me to come again.",
    stats: [
      { val: '4,551m', lab: 'Kunzum Pass' },
      { val: '~900km', lab: 'Total rode' },
      { val: '8', lab: 'Days away' },
      { val: '∞', lab: 'Stories' },
    ],
    nextTrip: { to: '/ladakh', themeKey: 'ladakh', label: 'Ladakh Trip' },
  },
  chapters: [
    {
      num: '01', day: 'Day 1', icon: '🚌', location: 'Delhi → Manali', subtitle: 'The Overnight Bus to the Mountains',
      coords: [32.2432, 77.1892], zoom: 10, alt: '2,050m', tmp: '6°C', cond: 'Highway', condIcon: 'fa-bus', km: 0, mood: 'warm', routeEndIdx: 0,
      story: `Landed in Delhi mid-afternoon. Grabbed dinner at a dhaba near the ISBT and boarded the overnight Volvo to Manali. Twelve hours of highway, fitful sleep, and every time the bus lurched I woke up convinced we'd arrived. Eyes opened at 6am — and the window was a wall of mountain. Green, grey, jagged, cold. I couldn't stop grinning.`,
      pull: `"The bus doors opened and the air hit different. That was the moment the trip actually started — not the flight, not the ticket. This."`,
      photos: [P + 'spiti1.jpeg', P + 'spiti4.jpeg'], stats: ['12hrs bus', '6°C sunrise', 'Zero sleep'],
    },
    {
      num: '02', day: 'Day 2', icon: '🍲', location: 'Manali Town', subtitle: 'Chai, Paratha, and Prep',
      coords: [32.2432, 77.1892], zoom: 13, alt: '2,050m', tmp: '10°C', cond: 'Town · Prep', condIcon: 'fa-utensils', km: 0, mood: 'warm', routeEndIdx: 0,
      story: `Spent a full day just being in Manali. Wandered the Mall Road and the back-alleys of the old market — tiny shops, momos steaming on every corner, a butter chicken at a place behind the main strip that's still my benchmark. Rented helmets, bought gloves, checked fuel-stop distances. Every local we met said the same sentence about the road ahead: "Go slowly. Very slowly."`,
      pull: `"You plan a trip for months. Then a stranger at a dhaba whisper-warns you in one line and suddenly you're taking notes."`,
      photos: [P + 'spiti2.jpeg', P + 'spiti3.jpeg', P + 'spiti5.jpeg', P + 'spiti6.jpeg'], stats: ['Best butter chicken', 'Bikes secured', 'Warnings logged'],
    },
    {
      num: '03', day: 'Day 3 · AM', icon: '🏍️', location: 'Manali → Koksar', subtitle: 'The Ride Begins',
      coords: [32.41, 77.35], zoom: 11, alt: '3,140m', tmp: '7°C', cond: 'Switchbacks', condIcon: 'fa-motorcycle', km: 75, mood: 'warm', routeEndIdx: 3,
      story: `Keys in the ignition by 7am. Royal Enfields fired up, we climbed out of Manali and up toward Rohtang — switchbacks like spaghetti someone threw on a mountain. First stop at a tin-roofed dhaba in Koksar — stuffed aloo paratha, butter melting into the heat of it, and ginger tea so strong it chased the cold out of my hands. Eighteen kilometres later I was grinning like a maniac inside my helmet.`,
      pull: `"Aloo paratha, hot ginger tea, a bike engine ticking as it cools. Some meals are locations, not food."`,
      photos: [P + 'spiti7.jpeg', P + 'spiti8.jpeg', P + 'spiti9.jpeg'], stats: ['7am start', '🥞 Paratha #1', '☕ 4x ginger tea'],
    },
    {
      num: '04', day: 'Day 3 · Midday', icon: '⛰️', location: 'Gramphu → Chatru', subtitle: 'The Road to Heaven',
      coords: [32.33, 77.49], zoom: 11, alt: '3,360m', tmp: '2°C', cond: 'No guardrails', condIcon: 'fa-mountain', km: 135, mood: 'warm', routeEndIdx: 4,
      story: `Past Gramphu the "road" stopped being a road. Loose gravel, boulders that had decided to sit in the middle of the track, and on the downhill side — a 500-metre drop straight into the Chandra river. No guardrail. No margin. First gear, both hands steady, and a conversation with my own heart rate that lasted about four hours. Some locals call it the road to heaven. I understood why: every kilometre, you're briefly negotiating with the idea.`,
      pull: `"It's not a road. It's a suggestion the mountain made, and you spend every kilometre thanking it for the offer."`,
      photos: [P + 'spiti10.jpg', P + 'spiti11.jpeg', P + 'spiti12.jpeg'], stats: ['500m drops', 'No guardrails', '1st gear only'],
    },
    {
      num: '05', day: 'Day 3 · Afternoon', icon: '🌊', location: 'Chhota Dhara Crossing', subtitle: 'Mid-river. Mid-disaster.',
      coords: [32.35, 77.56], zoom: 12, alt: '3,550m', tmp: '4°C', cond: 'River · Glacial', condIcon: 'fa-water', km: 165, mood: 'cool', routeEndIdx: 5, water: true,
      story: `We rolled up to the crossing and it looked fine. Ankle deep, maybe. I lifted my feet off the pegs so my boots wouldn't get wet — the classic move. Halfway across, I realised I couldn't touch the riverbed anymore. Water past my waist, shoes gone, helmet off-balance. The bike coughed once, twice, then drowned — glacial water had poured straight into the air filter and into the engine. My friend's bike stalled a minute later. Two dead motorcycles. One very cold river. An Army truck rolled up out of nowhere, tied us on, and towed us out like it was Tuesday.`,
      pull: `"You lift your legs to keep your shoes dry. Ten seconds later the bike is underwater and your 'plan' is fifty metres downstream."`,
      photos: [P + 'spiti16.jpeg', P + 'spiti13.jpeg', P + 'spiti14.jpeg', P + 'spiti15.jpeg'], stats: ['Knee → waist', 'Engine drowned', 'Army tow 🪖'],
    },
    {
      num: '06', day: 'Day 3 · Night', icon: '🌙', location: 'Kunzum La → Kaza', subtitle: 'Pitch Black. Both Sides a Cliff.',
      coords: [32.2261, 78.0719], zoom: 10, alt: '4,551m → 3,800m', tmp: '−3°C', cond: 'Tow · No moon', condIcon: 'fa-moon', km: 260, mood: 'cool', routeEndIdx: 11, snow: true, darken: true,
      story: `By the time the bikes were drained and limping, the sun was almost down. We climbed Kunzum Pass — 4,551 metres, prayer flags cracking in the wind — in the last orange light. Then darkness. No street lamps. No moon. Just two shaky headlights and valleys falling away on both sides. We couldn't see where the edge was, so we stopped trying to. Reached Kaza well past midnight, dusty and half-frozen, and I have never been as happy to see a guesthouse light in my life.`,
      pull: `"Riding Kunzum in the dark, headlights bouncing off nothing, knowing there's a valley on both sides — that's where I learnt the definition of awake."`,
      photos: [P + 'spiti17.jpeg', P + 'spiti18.jpeg', P + 'spiti25.jpeg'], stats: ['4,551m ↑', '−3°C peak', '00:40 arrival'],
    },
    {
      num: '07', day: 'Day 4–5', icon: '📮', location: 'Kaza · Hikkim · Key', subtitle: 'Cricket, Highest Post Office, Monasteries',
      coords: [32.2966, 78.0125], zoom: 11, alt: '4,440m', tmp: '9°C', cond: 'Rest · Explore', condIcon: 'fa-landmark', km: 340, mood: 'warm', routeEndIdx: 13,
      story: `Kaza woke me up gently. Steaming breakfast in a mud-walled kitchen, the kind of hush only 3,800m gives you. We played gully cricket with the kids outside our guesthouse — no pads, one taped ball, rules invented mid-over. Then we rode up to Hikkim — the world's highest post office at 4,440m — and I mailed a postcard to myself just to say I did. Key Monastery after, perched on a ridge like it had grown there. Monks, yak-butter tea, a silence so thick it felt like a separate room.`,
      pull: `"A postcard mailed from 4,440m took six weeks to reach me in Hyderabad. I've never opened a piece of paper that slowly."`,
      photos: [PP + 'ravi6.jpeg', P + 'spiti26.jpeg', P + 'spiti23.jpeg', P + 'spiti24.jpeg'], stats: ['🏏 4-over match', '📮 Highest PO', '🛕 Key Gompa'],
    },
    {
      num: '08', day: 'Day 6–8', icon: '🔁', location: 'Kaza → Manali → Delhi', subtitle: 'Same Road. Same River. Different People.',
      coords: [32.2432, 77.1892], zoom: 9, alt: '2,050m', tmp: '12°C', cond: 'The Long Way Home', condIcon: 'fa-route', km: 900, mood: 'warm', routeEndIdx: 21,
      story: `Turned the bikes around and rode the whole thing in reverse. Same cliffs. Same dust. Same water crossing — and yes, my friend found a way to dunk his bike in exactly the same spot. Tow rope out again. We laughed so hard we nearly dropped the other bike too. Back to Manali by nightfall, Volvo to Delhi, flight home. Dust still on my jacket in the Hyderabad cab. The trip ended. Something else started.`,
      pull: `"The journey itself was the destination. Every drowned engine, every towed kilometre, every postcard — they were the point, not the detour."`,
      photos: [P + 'spiti19.jpeg', P + 'spiti20.jpeg', P + 'spiti21.jpeg'], stats: ['Same crossing 🌊', 'Same tow 🪖', '∞ stories'],
    },
  ],
  routeDense: [
    [32.2432, 77.1892], [32.272, 77.193], [32.375, 77.25], [32.41, 77.35], [32.33, 77.49],
    [32.35, 77.56], [32.37, 77.61], [32.41, 77.65], [32.44, 77.76], [32.4, 77.95],
    [32.25, 78.0], [32.2261, 78.0719], [32.3264, 78.05], [32.2966, 78.0125],
    [32.2261, 78.0719], [32.4, 77.95], [32.41, 77.65], [32.37, 77.61], [32.35, 77.56],
    [32.33, 77.49], [32.375, 77.25], [32.2432, 77.1892],
  ],
  tracks: [
    { src: '/assets/audio/let_it_ride.mp3', name: 'Let It Ride' },
    { src: '/assets/audio/you&I.mp3', name: 'You & I' },
  ],
  pinOverrides: { 5: true, 7: true, 18: true },
  tripMeter: true,
  ambientEffects: true,
  glowColor: 'rgba(255,107,53,0.2)',
  ghostRouteColor: 'rgba(125,211,252,0.1)',
};

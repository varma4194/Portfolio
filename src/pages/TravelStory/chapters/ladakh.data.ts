import type { TravelStoryData } from '../types';

const L = '/assets/images/leh/';
const PP = '/assets/images/profile/';

export const ladakhData: TravelStoryData = {
  themeKey: 'ladakh',
  navEyebrow: '🏔️ Ladakh · Trip Log · 2024',
  seoTitle: 'Ladakh Trip Log — Ravi Varma Gottumukkala',
  seoDescription: 'A 7-day, ~700km motorcycle trip through Ladakh: Khardung La at 5,602m, Nubra Valley sand dunes, the impossible blue of Pangong Tso, and Man Village.',
  hero: {
    eyebrow: 'Trip Log · Ladakh, India · 2024',
    titleHtml: '<span class="grad">Ladakh</span><br>The Route That<br>Changed Everything',
    sub: '7 days. ~700km. 5,602 metres above sea level. The full story, stop by stop, exactly how it happened.',
    stats: [
      { val: '5,602m', lab: 'Peak altitude' },
      { val: '~700km', lab: 'Total rode' },
      { val: '7 days', lab: 'On the road' },
      { val: '∞', lab: 'Memories' },
    ],
    mountainFill: 'rgba(255,107,53,0.04)',
  },
  outro: {
    eyebrow: 'Trip complete · Ladakh 2024',
    headingHtml: 'The Road Doesn\'t<br><span class="grad">End Here.</span>',
    sub: "Ladakh rewired something in me. The way it strips everything back — no signal, no distractions, no comfort zone — and then replaces it with something better. The next route is already being mapped.",
    stats: [
      { val: '5,602m', lab: 'Peak height' },
      { val: '~700km', lab: 'Total rode' },
      { val: '7', lab: 'Days away' },
      { val: '1', lab: 'Life rewired' },
    ],
    nextTrip: { to: '/spiti', themeKey: 'spiti', label: 'Spiti Valley Next' },
  },
  chapters: [
    {
      num: '01', day: 'Day 1', icon: '✈️', location: 'Leh Airport', subtitle: 'Touch Down in Thin Air',
      coords: [34.1357, 77.5461], zoom: 13, alt: '3,524m', tmp: '8°C', routeEndIdx: 1,
      story: `The window seat was the right call. We broke through the clouds and I just stopped. No trees. No green. Just massive, ancient, bone-dry mountains in every direction. My first actual thought was: okay, we're not in Hyderabad anymore. My second was that humans probably aren't supposed to be here.`,
      pull: `"One breath off the plane and I understood — this place plays by completely different rules."`,
      photos: [L + 'leh1.jpg', L + 'leh2.jpg', L + 'leh5.jpg'], stats: ['3,524m ↑', '~68% O₂', '8°C on landing'],
    },
    {
      num: '02', day: 'Day 1–2', icon: '🏨', location: 'Leh City', subtitle: 'The Waiting Game',
      coords: [34.1526, 77.5771], zoom: 13, alt: '3,524m', tmp: '10°C', routeEndIdx: 2,
      story: `Doctor's orders, everyone's orders: don't be stupid for 48 hours. So we weren't. Walked slowly. Drank embarrassing amounts of water. Had a headache all evening — the kind that quietly tells you that you've borrowed yourself from sea level and the altitude wants it back.`,
      pull: `"By day two the headache was gone. In its place was a strange, clean clarity I hadn't expected."`,
      photos: [L + 'leh7.jpg', L + 'leh6.jpg', L + 'leh3.jpg', L + 'leh9.jpg'], stats: ['48hrs rest', '∞ butter chai', 'Headache: real'],
    },
    {
      num: '03', day: 'Day 3', icon: '🏍️', location: "Bikes. Keys. Let's Go.", subtitle: 'Pick Up the Keys',
      coords: [34.1526, 77.5771], zoom: 13, alt: '3,524m', tmp: '12°C', routeEndIdx: 4,
      story: `Walked into the rental shop. Royal Enfield Himalayan — purpose-built for this terrain, and it shows. Full tank, bags strapped, jacket on. Sat in the parking lot with the engine off for a moment. Everything else — all the planning, all the messages — none of it mattered anymore. This was the trip.`,
      pull: `"The first kick of the engine in Ladakh is different from every other place. Maybe it's the altitude. Maybe it's everything."`,
      photos: [L + 'leh10.jpg', L + 'leh11.jpg', L + 'leh26.jpg'], stats: ['RE Himalayan ⛽', 'Full tank', 'North →'],
    },
    {
      num: '04', day: 'Day 3', icon: '🏔️', location: 'Khardung La Pass', subtitle: '18,379 Feet Up',
      coords: [34.2785, 77.599], zoom: 13, alt: '5,602m', tmp: '-5°C', routeEndIdx: 8,
      story: `The road is switchback after switchback, nothing on the outside except a very long drop. At 5,000m I noticed I was breathing harder than I should be for just sitting on a motorcycle. At the top — 5,602m — I killed the engine. Just wind. The most absurd view I've ever seen. We stayed 30 minutes, then the altitude reminded us firmly that we're not built for this.`,
      pull: `"Standing at 18,379 feet is the kind of thing you don't fully believe until you're doing it. Then you believe it very completely."`,
      photos: [L + 'leh13.jpg', L + 'leh12.jpg', L + 'leh14.jpg', L + 'leh15.jpg'], stats: ['5,602m ↑', '-5°C summit', '~50% O₂'],
    },
    {
      num: '05', day: 'Day 3–4', icon: '🏜️', location: 'Diskit, Nubra Valley', subtitle: 'Sand Dunes. Camels. What.',
      coords: [34.55, 77.57], zoom: 12, alt: '3,048m', tmp: '22°C', routeEndIdx: 13,
      story: `I was not prepared for sand dunes. You cross the world's highest motorable road and then — actual desert dunes appear. With Bactrian camels. Two humps. I stopped the bike and just laughed at the sky for thirty seconds. Only Ladakh. Guesthouse had no hot water and a window looking directly at a 6,000m peak. Chaos. 10/10.`,
      pull: `"Somewhere between the Karakoram desert and the Nubra River, I stopped trying to predict what this place would do next."`,
      photos: [L + 'leh18.jpg', L + 'leh17.jpg', L + 'leh16.jpg'], stats: ['3,048m ↑', '22°C valley', '🐪 Camels!'],
    },
    {
      num: '06', day: 'Day 5', icon: '🏞️', location: 'Pangong Tso', subtitle: 'The Impossible Blue',
      coords: [33.764, 78.6534], zoom: 12, alt: '4,350m', tmp: '-2°C', routeEndIdx: 27,
      story: `Every long trip has a moment. We turned a corner and Pangong was just — there. The bluest thing I've ever seen. Not just blue — it shifts. Blue to green to this silver that doesn't look real. I didn't speak for about ten minutes. Neither did anyone else. We camped there. Woke up at 5am in -2°C. Worth every second of the cold.`,
      pull: `"134km long. Crosses the India-China border. Doesn't care about either country. Standing there, neither did we."`,
      photos: [PP + 'ravi7.jpeg', PP + 'ravi11.jpeg', L + 'leh19.jpg'], stats: ['4,350m ↑', '-2°C night', '134km long'],
    },
    {
      num: '07', day: 'Day 6', icon: '🏡', location: 'Man Village', subtitle: 'End of the Line',
      coords: [33.72, 78.75], zoom: 13, alt: '4,350m', tmp: '-4°C', routeEndIdx: 29,
      story: `Most people turn back at Pangong. We didn't. Fifteen more kilometres on a road that's mostly a suggestion, and we reached Man village. Maybe twenty houses. Zero signal. The family there just fed us. No menu, no fuss, no transaction. I've eaten at really good restaurants. None of them felt like that meal.`,
      pull: `"The most remote I've ever been. Somehow, also the most at peace I've ever felt."`,
      photos: [L + 'leh22.jpg', L + 'leh20.jpg', L + 'leh21.jpg', L + 'leh24.jpg'], stats: ['0 bars 📵', '~20 homes', '∞/10 hospitality'],
    },
  ],
  routeDense: [
    [34.1357, 77.5461], [34.141, 77.56], [34.1526, 77.5771], [34.165, 77.582], [34.185, 77.586],
    [34.21, 77.5905], [34.235, 77.5952], [34.26, 77.5978], [34.2785, 77.599], [34.305, 77.604],
    [34.35, 77.596], [34.41, 77.582], [34.47, 77.5752], [34.55, 77.57],
    [34.48, 77.575], [34.39, 77.587], [34.29, 77.594], [34.2, 77.587], [34.1526, 77.5771],
    [34.07, 77.63], [33.98, 77.72], [33.92, 77.85], [33.88, 77.98], [33.86, 78.11],
    [33.83, 78.26], [33.805, 78.4], [33.785, 78.53], [33.764, 78.6534], [33.745, 78.69],
    [33.72, 78.75],
  ],
  tracks: [
    { src: '/assets/audio/let_it_ride.mp3', name: 'Let It Ride' },
    { src: '/assets/audio/you&I.mp3', name: 'You & I' },
  ],
  glowColor: 'rgba(255,107,53,0.2)',
  ghostRouteColor: 'rgba(255,107,53,0.08)',
};

/*
  ALL THE WORDS IN THE APP

  Change wording here and it changes everywhere.

  How to edit:
  - Change only the words between the quote marks "like this".
  - In words between `these marks`, leave ${city} or ${area} alone.
    The app swaps them for the real name, such as Mangalore.

  Places, events and bus timings do not belong here. They go in the data layer.
*/

// The app's name. To rename the app, change these two lines.
export const APP_NAME = "Count Me In";
const LOGO_LINES = ["COUNT", "ME IN"]; // the same name, split in two for the round logo

export const app = {
  name: APP_NAME,
  logoLines: LOGO_LINES,
  tagline: "Your city. Your gang. Your plan.",
  description: "A city guide for college students in Mangalore and Manipal.",
};

// The postcard around the Home map
export const mapFrame = {
  postcard: "Post card",
  wish: "wish you were here",
  stampCountry: "INDIA",
  stampPrice: "₹5",
};

// Words around the map
export const mapText = {
  label: (city: string) => `Map of ${city} areas. Not to scale.`, // read aloud
  times: "Time of day on the map", // read aloud, not shown
  window: "area.exe", // title of the window under the map
  tapPin: "Tap a pin to see what’s here",
  fromCampus: (minutes: number) => `About ${minutes} min from campus`,
};

// The buttons under the map
export const mapTimes = {
  sunrise: "Sunrise",
  sunset: "Sunset",
  night: "Night",
};

// What the colours on the map mean
export const mapKey = {
  pin: "Tap an area",
  water: "Water",
  shore: "Shore",
  trees: "Trees",
  mainRoad: "Main road",
  road: "Road",
  railway: "Railway",
};

// Words on the area pages
export const areaText = {
  listings: (count: number) => `${count} ${count === 1 ? "listing" : "listings"}`,
  suggest: (area: string) => `Suggest a place in ${area}`,
};

// The four moods on Places, in the design's order
export const moods = {
  dessert: "Dessert spot",
  food: "Food",
  party: "Party",
  outdoors: "Outdoors",
};
export type Mood = keyof typeof moods;

// Words on the Places screen and its cards
export const placeText = {
  backTo: (area: string) => `Back to ${area}`,
  count: (count: number) => `${count} ${count === 1 ? "place" : "places"}`,
  results: (mood: string, count: number) =>
    `${mood} · ${count} ${count === 1 ? "place" : "places"}`,
  search: "Search",
  searchHint: "Search places and events",
  eventsFound: "Events",
  eventCount: (count: number) =>
    `${count} ${count === 1 ? "event" : "events"}`,
  // The two rows of filter buttons. The row names are read aloud, not shown.
  areaRow: "Areas",
  filterRow: "Filters",
  allAreas: "All areas",
  openNow: "Open now",
  tonight: "Tonight",
  cheap: "₹",
  notCheap: "₹₹",
  samplePicture: "Sample picture",
  // The big word on a card that has no picture yet
  pictureWords: {
    food: "Food",
    dessert: "Sweet",
    workshops: "Make",
    outdoors: "",
    party: "",
    events: "",
  },
  // Made-up labels from the design. Replace them before launch.
  labels: {
    outdoors: "Student pick (sample)",
    late: "Late-night (sample)",
    other: "New this week (sample)",
  },
  notVerified: "Not verified yet",
  // The facts on a place's own page
  details: {
    category: "Category",
    area: "Area",
    distance: "Distance",
    price: "Price",
    tags: "Good to know",
    hours: "Timings",
  },
  hoursComing: "Timings coming soon",
};

// Names written on the maps
export const mapNames = {
  highway: "NH 66",
  nitk: "NITK",
  gurupura: "Gurupura river",
  sea: "ARABIAN SEA",
  mangaloreCoordinates: ["12.91° N", "74.86° E"] as [string, string],
  udupiRoad: "Manipal–Udupi Rd",
  tigerCircleRoad: "Tiger Circle Rd",
  swarna: "Swarna river",
  manipalCoordinates: ["13.35° N", "74.79° E"] as [string, string],
};

// The passport on Home and its own page
export const passport = {
  count: (stamped: number, total: number) =>
    `${stamped} of ${total} places stamped`,
  why: "Sign up to save your passport stamps.",
  stamped: (stamped: number, total: number) => `${stamped} of ${total} stamped`,
  // Your title, from the most stamps to the fewest
  ranks: [
    { from: 8, name: "Local legend" },
    { from: 5, name: "Knows the lanes" },
    { from: 3, name: "Finding your feet" },
    { from: 1, name: "Fresh off the bus" },
    { from: 0, name: "No stamps yet" },
  ],
  // Read aloud for each stamp
  stamp: (place: string, stamped: boolean) =>
    `${place}, ${stamped ? "stamped" : "not stamped"}`,
  how: "Stamp a place from its card in Places once you’ve been.",
  keep: {
    title: "Keep your passport",
    text: "Sign up so your stamps follow you to any phone. Sign-ups open soon.",
  },
};

// The Bus screen
export const busText = {
  runs: (frequency: string) => `Runs ${frequency}`,
  lastBus: "Last bus",
  sample: "(sample)",
  remind: (minutes: number) => `Remind me ${minutes} min before`,
  // The name of the reminder in Google Calendar
  reminder: (lastBus: string) => `Leave for the last bus (${lastBus})`,
  emergency: "Emergency",
  call: (number: string) => `Call ${number}`,
};

// Emergency contacts, on The Local
export const emergencyText = {
  helplines: "Helplines (India)",
  mine: "My contacts",
  none: "No contacts yet. Add someone you trust, like a parent or a close friend.",
  call: "Call",
  name: "Name",
  phone: "Phone number",
  add: "Add contact",
  added: "Contact saved on this phone",
  removed: "Contact removed",
  notValid: "Add a name and a valid phone number.",
  full: (most: number) =>
    `You can save up to ${most} contacts. Remove one to add another.`,
};

// The ⋯ menu on place cards
export const menuText = {
  more: "More options",
  window: "options",
  share: "Share",
  report: "Report outdated",
  undo: "Flagged, undo",
  // Nothing is sent until there is a backend, so the message says so
  flagged: "Flagged on this phone. We can’t receive reports yet.",
  unflagged: "Flag removed",
};

// The "Suggest a place" form, and the card that leads to it
export const suggestText = {
  missing: "Missing a spot?",
  tellUs: "Tell us about a place or event we should add.",
  name: "Place or event name",
  why: "Why should people go?",
  send: "Send for review",
  empty: "Fill in both boxes first.",
  // Change this when suggestions can really be sent
  notSent:
    "Looks good. We can’t receive suggestions yet, so this hasn’t been sent.",
};

// The wall calendar
export const calendarText = {
  previous: "Previous month",
  next: "Next month",
  food: "Food",
  publicHoliday: "Public holiday",
  festival: "Festival",
  longWeekend: "Long weekend",
  leave: "leave?", // on a day to take off for a long weekend
  // The ticket that opens when you tap a marked day
  window: "ticket.exe",
  daysToGo: (days: number) => `${days} ${days === 1 ? "day" : "days"} to go`,
  onNow: "on now!",
  over: "already over",
  takeOff: (date: string) => `take ${date} off`,
  samples:
    "Event and holiday dates are samples. Check them with your college.",
  // Read aloud after the date, such as "Fri 25 Dec, Christmas, long weekend"
  day: (marks: { events: number; holiday?: string; longWeekend: boolean }) =>
    [
      marks.events > 0 && `${marks.events} ${marks.events === 1 ? "event" : "events"}`,
      marks.holiday,
      marks.longWeekend && "long weekend",
    ]
      .filter(Boolean)
      .map((words) => `, ${words}`)
      .join(""),
};

// The day postcard
export const planText = {
  title: (stops: number) =>
    stops > 0
      ? `Day plan: ${stops} ${stops === 1 ? "stop" : "stops"}`
      : "Your day",
  times: ["11:00", "14:00", "17:00", "20:00"], // one for each stop
  blank: "Blank postcard. Add a spot from Places and it lands here.",
  postmark: "DAY · PLAN",
  stops: "in your day plan", // read aloud after the number on the Calendar tab
};

// Sharing the day plan
export const shareText = {
  // Such as "My day in Mangalore: 11:00 Kadri Park, 14:00 Mukka Beach. Count me in?"
  message: (city: string, stops: string[]) => {
    const plan = stops.map((stop, i) => `${planText.times[i]} ${stop}`);
    return `My day in ${city}: ${plan.join(", ") || "help me pick a spot"}. Count me in?`;
  },
  calendarTitle: (city: string) => `My day in ${city}`,
  whatsApp: "WhatsApp",
  telegram: "Telegram",
  copied: "Copied",
  copyBlocked: "Copy blocked here",
};

// The Local: saved places
export const savedText = {
  saved: "saved", // read aloud after the number on the heart
  empty: "Nothing saved yet. Tap Save on any place.",
  stops: (count: number) =>
    `${count} ${count === 1 ? "stop" : "stops"} in your day plan.`,
  stamped: (stamped: number, total: number, city: string) =>
    `${stamped} of ${total} places stamped in ${city}.`,
  missing: {
    title: "Know a spot we’re missing?",
    text: "Suggest a place and we’ll look at adding it.",
  },
};

// The kinds of events
export const eventTypes = {
  events: "Events",
  party: "Party",
  workshops: "Workshops",
};

// Words on the Events screen
export const eventText = {
  typeRow: "Types of event", // read aloud, not shown
  all: "All",
  over: "This event is over.",
  // Shown under a shared link, such as "Party · MG Road, Mangalore · Saturday 19 Dec 2026"
  preview: (type: string, where: string, date: string) =>
    `${type} · ${where} · ${date}`,
  // The facts on an event's own page
  details: {
    date: "Date",
    time: "Time",
    type: "Type",
    area: "Area",
  },
};

export const dates = {
  // Starts on Sunday, because that is how phones count the days
  weekdays: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ],
  // Our calendar starts on Monday
  weekdaysFromMonday: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  months: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  shortMonths: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ],
};

// The two cities, in the order they appear in the switch
export const cities = {
  mangalore: "Mangalore",
  manipal: "Manipal",
};
export type City = keyof typeof cities;

// Top bar. Read aloud by screen readers, not shown.
export const topBar = {
  city: "City",
};

// Bottom tab bar, in order from left to right
export const tabs = {
  label: "Main", // read aloud by screen readers, not shown
  home: "Home",
  events: "Events",
  places: "Places",
  calendar: "Calendar",
  bus: "Bus",
};

// Big title and small subtitle of each section
export const headings = {
  notFound: {
    title: "Page not found",
  },
  error: {
    title: "Something went wrong",
  },
  map: {
    title: "Pick your area",
    subtitle: "Tap a pin to see what’s around.",
  },
  weekend: {
    title: "This weekend",
  },
  events: {
    title: (city: string) => `Events in ${city}`,
    subtitle: "Events, workshops and party nights, all in one place.",
  },
  mood: {
    title: "Pick a mood",
    subtitle: "Tap a line to filter. Tap again to see everything.",
  },
  places: {
    title: "Places",
    subtitle: "Add up to four stops to your day.",
  },
  plan: {
    title: "Your day postcard",
    subtitle: "Check the order, then send it to the group chat.",
  },
  area: {
    title: "What are you after?",
    subtitle: (area: string) => `Only what’s listed in ${area}.`,
  },
  areaEmpty: {
    title: "Nothing listed yet",
    subtitle: (area: string) => `We don’t have anything for ${area} yet.`,
  },
  bus: {
    title: "Bus timings",
    subtitle: "Sample timings.",
  },
  passport: {
    title: "Passport",
  },
  saved: {
    title: "The Local",
    subtitle: (city: string) => `Your saved spots in ${city}.`,
  },
  emergency: {
    title: "Emergency contacts",
    subtitle: "Tap to call. Contacts you add stay on this phone.",
  },
  suggest: {
    title: "Suggest a place",
  },
};

// Words on buttons that appear on more than one screen
export const buttons = {
  addToDay: "Add to my day",
  addedUndo: "Added, undo",
  dayFull: "Day is full",
  addToCalendar: "Add to calendar",
  openInMaps: "Open in Maps",
  seeArea: "See what’s here",
  backToMap: "Back to map",
  openPassport: "Open passport",
  viewPassport: "View passport",
  findPlace: "Go find a place",
  beenHere: "I’ve been here",
  stampedUndo: "Stamped ✓ · Undo",
  signUp: "Sign up",
  save: "Save",
  saved: "Saved",
  share: "Share",
  undo: "Undo",
  remove: "Remove",
  clear: "Clear",
  browsePlaces: "Browse places",
  shareDay: "Share with the gang",
  closeShare: "Close share",
  copyInvite: "Copy invite",
  addToGoogleCalendar: "Add to Google Calendar",
  clearFilters: "Clear filters",
  suggestOne: "Suggest one",
  surprise: "Surprise me",
  close: "Close",
  tryAgain: "Try again",
  back: "Back",
};

// Short messages
export const messages = {
  added: "Added to your day",
  addedPlace: (place: string) => `Added: ${place}`,
  removed: "Removed from your day",
  dayFull: "Day is full. Remove one first.",
  stamped: (count: number, total: number) =>
    `Stamped ✓ Passport: ${count} of ${total}`,
  stampRemoved: "Stamp removed",
  noMatches: "Nothing matches yet.",
  notFound: "We can’t find that page.",
  error: "This page didn’t load properly. Please try again.",
  loading: `Loading ${APP_NAME}…`,
  signUpSoon: "Sign-ups open soon. Your stamps will be saved to your account.",
  timeComing: "Time coming soon",
};

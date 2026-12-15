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

// Temporary words for the placeholder page. Delete when the real Home screen is built.
export const placeholder = {
  title: "The frame is ready",
  body: "Real screens will go inside this frame.",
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
  addToCalendar: "Add to calendar",
  openInMaps: "Open in Maps",
  save: "Save",
  saved: "Saved",
  share: "Share",
  undo: "Undo",
  remove: "Remove",
  clear: "Clear",
  clearFilters: "Clear filters",
  suggestOne: "Suggest one",
  close: "Close",
  back: "Back",
};

// Short messages
export const messages = {
  added: "Added to your day",
  removed: "Removed from your day",
  dayFull: "Day is full. Remove one first.",
  noMatches: "Nothing matches yet.",
};

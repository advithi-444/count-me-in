import type { EmergencyContact } from "../types";

// Copied from design-reference/Count_Me_In_calendar_v37.html.
// Someone must check these numbers before launch.
export const emergencyContacts: EmergencyContact[] = [
  { number: "112", name: "All emergencies" },
  { number: "100", name: "Police" },
  { number: "108", name: "Ambulance" },
  { number: "101", name: "Fire" },
  { number: "1091", name: "Women helpline" },
  { number: "14416", name: "Mental health (Tele-MANAS)" },
];

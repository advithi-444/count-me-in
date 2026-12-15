# Design notes: Count Me In (calendar v37)

Notes on `Count_Me_In_calendar_v37.html`. That file is the source of truth. If these notes and the file disagree, the file wins.

**What it is:** a mobile-only city guide for students in Mangalore and Manipal, with a retro "paper and postcard" look. The page is at most 480px wide and centred on bigger screens.

These notes come from reading the code of the design file, not from clicking through it in a browser.

---

## 1. Look and feel

### Main colours

| Name | Hex | Used for |
|---|---|---|
| ink | `#33231A` | Text, borders, top bar, bottom bar |
| paper | `#EFE3C8` | Page background, light text on dark areas |
| card | `#FBF5E6` | Card background |
| rust | `#B5521B` | Main accent, selected tab, map pins |
| gold | `#E0A12E` | Main buttons, heading shadow, long weekends |
| teal | `#1F5C57` | Selected chips, sea on the map, calendar frame |
| pink | `#D9808A` | Offset shadow behind the map, calendar and postcard |

### Extra colours

| Hex | Used for |
|---|---|
| `#4E8265` | Green: Dessert, trees |
| `#B03A2E` | Red: Sundays and public holidays |
| `#C0392B` | Red ring around today |
| `#EADDBE` | Calendar paper |
| `#FBF7EC` | Passport page, place menu, typewriter paper |
| `#4B3123` to `#2A1A12` | Brown fade on the passport cover |
| `#85263A` to `#5E1525` | Maroon fade on the typewriter |
| `#16233F` | Dark blue tint on the map at night |

### Fonts

| Font | Used for |
|---|---|
| Anton | Big poster-style headings, place and event names, calendar numbers. Mostly capitals. |
| Barlow Condensed (500, 700) | Normal text (18px) and buttons (16px, bold, capitals) |
| Caveat (700) | Handwritten notes, map labels, postcard stops |
| Special Elite | Typewriter text: subtitles, small badges, mood picker, place menu |

Section headings are 36px.

### Spacing

- Page sides: 16px. Top: 18px. Extra room at the bottom for the tab bar.
- Between sections: 34px. Between stacked cards: 14px. Between buttons: 8px.
- Inside cards: 16px.
- Buttons are at least 44px tall in most places, so they are easy to tap.

### Borders and shadows

- Solid 2px or 3px ink borders.
- Hard shadows with no blur. The standard one is `5px 6px 0 rgba(51,35,26,.25)`. The map, calendar and postcard use `8px 8px 0` pink.
- Cards have square corners. Buttons and chips are fully rounded pills.
- Dashed and dotted lines everywhere, like tickets and stamps.
- Many cards are tilted slightly (about 0.5 to 1.3 degrees).
- A light paper grain covers the whole screen.
- Animations turn off for people who set "reduce motion" on their phone.

---

## 2. Screens and bottom tab bar

**Top bar (always visible):** logo, Mangalore / Manipal switch, Passport button, heart button.

**Bottom tab bar, in order:**

1. **Home**: area map, passport card, "This weekend" events
2. **Events**: event list with filters
3. **Places**: mood picker, search, filters, place cards
4. **Calendar**: wall calendar, then "Your day postcard" (the day plan)
5. **Bus**: bus timings and an emergency card

**Screens without a tab:**

- **Area**: opened from a map pin
- **Passport**: opened from the top bar
- **The Local**: opened from the heart button. Has saved spots, a passport summary and emergency contacts.
- **Suggest a place**: opened from several buttons

---

## 3. Reusable pieces

- **Buttons:** pill shape in plain, gold, teal, rust or dark; also full-width
- **Chips:** a row that scrolls sideways; teal when selected
- **City switch:** two halves, gold when selected
- **Heart button:** top bar, with a small number showing how many spots are saved
- **Section heading:** big title with a gold shadow and a typewriter subtitle
- **Plain card**
- **Place card:** picture, tape strip, "⋯" menu, details, handwritten note, buttons, small badge line
- **Event card:** big date, icon, name, "Add to calendar"
- **Bus card** and **emergency card**
- **Map frame** with pins and an info box underneath
- **Typewriter** mood picker
- **Wall calendar** with spiral binding
- **Ticket popup:** slides up from the bottom when you tap a calendar day
- **Postcard:** the day plan, with a stamp and postmark
- **Passport cover**, **visa page** and **round stamps**
- **Toast:** a short message above the tab bar; some have a link such as "View plan"
- **Sticky filter line:** shows active filters and a "Clear" button
- **Empty box:** "Nothing matches yet."
- **Text boxes:** square corners, ink border
- **Film strip:** a decorative divider on Home

---

## 4. Features and how they behave

**Mood picker (Places)**
- Four lines on a typewriter: Dessert spot, Food, Party, Outdoors.
- Tap one to filter and scroll to the results. Tap again to clear it.

**Surprise me (Places)**
- Adds one random place from the current city straight to the plan.
- It ignores the mood and filters that are switched on.
- If the plan is full, it says "Day is full".

**Map and pins (Home)**
- A hand-drawn map, marked "Not to scale". It is not a live map.
- Tapping a pin shows the area name, a short line and minutes from campus.
- Buttons: "See what's here" (Area screen) and "Open in Maps" (Google Maps).

**Filters (Places)**
- Area, search box, and tags: open late, under ₹200, veg friendly, good for groups, near campus, wifi and study.
- If several tags are on, a place must match all of them.
- "Open now" uses the phone's clock with simple rules: 10:00 to 22:00, or until 02:00 for "open late" places. It does not use real opening hours.
- "Tonight" simply shows "open late" places.
- Events can be filtered by type and by area.

**Day plan (Calendar tab)**
- Maximum 4 stops. Each city has its own plan.
- Times are fixed by position: 11:00, 14:00, 17:00, 20:00.
- Stops can be removed. They cannot be reordered, and times cannot be changed.
- "Count me in" changes to "You're in!". Nothing is sent, and it is not saved.

**Postcard share**
- "Share with the gang" opens: WhatsApp, Telegram, Copy invite, Add to Google Calendar (set to the coming Saturday).
- It shares **text only**, not a picture of the postcard.

**Saved items**
- "Save ♡" on a place card. The Local lists the saved names as plain text. They cannot be tapped or removed from there.

**Bus timings (Bus)**
- Each route shows how often it runs and the last bus. All are marked as samples.
- "Remind me 30 min before" opens Google Calendar. The app does not send a notification itself.
- "Directions" goes to the first stop in the day plan, or to NITK Surathkal / Tiger Circle if the plan is empty.

**Calendar**
- Weeks run Monday to Sunday. Arrows change the month, with a page-tearing animation.
- Shows event dots, holidays, festivals, long weekends, "leave?" days and a red ring on today.
- Long weekends are worked out automatically from the holidays.
- It always opens on December 2026.
- Tapping a marked day opens the ticket popup.

**Passport**
- "I've been here" on a place card adds a stamp. Each city has its own page.
- Titles by number of stamps: 0 No stamps yet, 1 Fresh off the bus, 3 Finding your feet, 5 Knows the lanes, 8 Local legend.
- "Sign up" only shows a "Sign-ups open soon" message.

**Bill splitting: NOT in the design as something you can see**
- The file description mentions "split the bill", and some leftover code for it exists.
- There is no bill box or button on any screen.

**Emergency contacts (The Local)**
- Six helplines to tap and call: 112, 100, 108, 101, 1091, 14416.
- Users can add up to 5 of their own contacts (name and phone number). They stay on that phone.
- The Bus screen has a smaller card with 112 and 108.

**Suggest a place**
- Two boxes: name, and why people should go.
- It is a mock-up: nothing is sent or stored.

**Report outdated**
- In the "⋯" menu on a place card, next to "Share".
- Changes to "Flagged, undo". It is only remembered on that phone and nobody is told.

**What is remembered on the phone:** city, day plans, saved spots, stamps, reports, "going" events and emergency contacts. There is no server and no login.

---

## 5. Sample data

Names in `[square brackets]` are placeholders, not real places. So are `[TIME]` and `[DATE]`.

| Data | What each item has | How many |
|---|---|---|
| City | Name | 2: Mangalore, Manipal |
| Area | Name, short line, position on the map, label side | Mangalore 8, Manipal 5 |
| Place | Name, type, tags, short note, area | Mangalore 16 (11 placeholders), Manipal 14 (9 placeholders) |
| Event | Day of December 2026, name, type, area | 3 per city, all placeholders |
| Bus route | Route name, how often, last bus time | 2 per city, all samples |
| Holiday | Date, name, public holiday or festival, icon | 7, from Dec 2026 to Mar 2027 |
| Helpline | Number, label | 6 |
| My contact | Name, phone number | Up to 5, added by the user |

- **Mangalore areas:** Hampankatta, MG Road, Lalbagh, Kadri, Bejai, Surathkal, Mukka, Panambur
- **Manipal areas:** Tiger Circle, End Point Road, Manipal Lake, Eshwar Nagar, Ananth Nagar
- **Place types:** Food, Dessert, Outdoors, Party, Events, Workshops
- **Event types:** Events, Party, Workshops
- **Price:** ₹ if tagged "under ₹200", otherwise ₹₹
- **Minutes from campus** are stored per area, separately from the places.
- **Pictures:** one beach drawing for Outdoors, one concert drawing for Party and Events, and coloured blocks with a word for the rest. There are no real photos.

---

## 6. Is it in the design?

| Item | Answer |
|---|---|
| Day and night mode | **NOT in the design** for the app as a whole. Only the Home map changes tint: day, evening (from 17:00) and night (19:30 to 05:30). It follows the clock and there is no switch. |
| Watermark | **NOT in the design** |
| Invite envelope | **NOT in the design.** Some unused envelope-style code (`.env`) is left over, but nothing shows it. The invite is plain text. |
| PG rentals | **NOT in the design** |
| Hotels and lodges | **NOT in the design** |

---

## 7. Questions for my teammate

**Missing or unfinished**

1. Are day/night mode, a watermark, an invite envelope, PG rentals, and hotels and lodges planned? If yes, can you design them?
2. Bill splitting is mentioned but there is no screen for it. Was it removed on purpose?
3. The calendar shows "✓ I'm going", but there is no button to mark an event as going. Where should it be?
4. What should "Count me in" on the postcard really do? Should friends be able to see who has joined?

**How things should work**

5. Should people be able to reorder stops or change the times?
6. Should "Surprise me" follow the chosen mood and filters?
7. Should sharing send a picture of the postcard, or is text enough?
8. The Local says "Your saved spots in Mangalore" but lists saved spots from both cities. Should it show one city only? Should the names open the place?
9. Workshops and events do not appear on the Area screens, and workshops are not in the mood picker. Is that intended?
10. Malpe Beach and Kaup Lighthouse have no area, so they are not on the map. Is that right?
11. Bus "Directions" goes to the first stop in the day plan, not to the bus stop. Is that intended?
12. Should the calendar open on the current month instead of always December 2026?

**Real information**

13. Who will give us the real places, events, photos, opening hours and bus timings, and who will keep them up to date?
14. Who will check the holiday dates and helpline numbers before launch?
15. Where should suggestions and "Report outdated" go, and who reviews them?
16. How should sign-up work (phone, email or Google), and what should it save?

# Progress: Count Me In

## Where I am now

- **Last finished task:** 7.5 Empty, loading and error states
- **Next task:** 7.6 Fix leftover issues (the rest of Phases 5 and 6, and 7.1, wait for my teammate)
- **Pushed to GitHub:** nothing yet
- **Last updated:** 18 December 2026

### How to resume in a new chat

Paste these three things into the new chat:

1. This whole file
2. The output of `git log --oneline -10`
3. The output of `git status`

---

## Task list

`[x]` = done, `[ ]` = not done, **WAITING** = needs my teammate's design or approval first

### Redesign: follow design v63

Design v63 replaced v37 on 17 December 2026. Do these before going on with Phase 4.

- [x] R1 New colours everywhere, except inside the maps (R3) and on the passport cover (R5)
- [x] R2 Buttons, city switch and filter rows. Keep our arrows and "This weekend".
- [x] R3 Redraw both maps, with the colour key and the Sunrise, Sunset and Night buttons
- [x] R4 Area info card as an old computer window, with an × to close it
- [x] R5 New passport cover on Home
- [x] R6 Check every finished screen against v63

### Phase 0: Setup

- [x] 0.1 Create the Next.js project
- [x] 0.2 Git branch `frontend-setup` and GitHub link
- [ ] 0.2b Rename `master` to `main` and push `main` to GitHub ONCE (only when I ask; tell my teammate first)
- [x] 0.3 Design file in `design-reference/` and design notes
- [x] 0.4 Write CLAUDE.md
- [x] 0.5 Write PROGRESS.md
- [x] 0.6 Run `npm.cmd run dev` and check localhost:3000

### Phase 1: Foundation

- [x] 1.1 Design tokens in globals.css (check against the design again in 7.4)
- [x] 1.2 Load the 4 fonts
- [x] 1.3 One content file for text and the app name
- [x] 1.4 Phone-width app shell, centred on laptop
- [x] 1.5 Bottom tab bar (Home, Events, Places, Calendar, Bus) and routes
- [x] 1.6 City switch (Mangalore / Manipal) with shared state
- [x] 1.7 Reusable components: Card, Button, Chip, Sheet/popup, Toast with Undo, Heart button, Empty state

### Phase 2: Data layer

- [x] 2.1 TypeScript types
- [x] 2.2 Dummy data (areas, places, events, bus routes, holidays, emergency contacts, categories), labelled sample
- [x] 2.3 Data-access functions
- [x] 2.4 One phone-storage file (saved, plan, stamps, contacts, going), safe when empty
- [x] 2.5 Check: no page imports dummy data directly

### Phase 3: Home and map

- [x] 3.1 Home screen layout
- [x] 3.2 Mood picker (Dessert, Food, Party, Outdoors) and Surprise me. These go on the Places screen, as in the design.
- [x] 3.3 Hand-drawn SVG map for each city
- [x] 3.4 Area pins, selected state, info card
- [x] 3.5 Neighbourhood pages
- [x] 3.6 Check the info card never covers pins

### Phase 4: Places and Events

- [x] 4.1 Places list and cards
- [x] 4.2 Place detail (image, description, category, area, timings, Open in Google Maps, heart)
- [ ] 4.3 Hotels and lodges category (NOT NEEDED for now: on the later list)
- [x] 4.4 Filters (area, category, Open now, Tonight, under ₹200, veg friendly, wifi and study, good for groups) and Clear filters. "This weekend" is about events, so it comes with 4.6.
- [x] 4.5 Search
- [x] 4.6 Events list (Events, Party, Workshops) and cards, with a "This weekend" button
- [x] 4.7 Event detail with Add to Google Calendar ("Count me in" for events is on the later list)
- [x] 4.8 Saved items and Saved view
- [x] 4.9 Empty states

### Phase 5: Plan and share

- [x] 5.1 Day plan inside the Calendar tab: add/remove stops, max 4, day-full message, Undo
- [x] 5.2 Add to my day buttons on cards (built with 4.1)
- [ ] 5.3 Postcard view (the order and Remove were built with 5.1. Reorder is **WAITING:** teammate)
- [ ] 5.4 Watermark (**WAITING:** design)
- [x] 5.5 Share the day plan as text: WhatsApp, Telegram, Copy invite and Google Calendar. (Sharing it as a postcard picture is still **WAITING:** teammate approval)
- [x] 5.6 Shareable page links
- [ ] 5.7 Auto itinerary (**WAITING:** ask teammate how it should work)
- [ ] 5.8 Invite a friend card and Copy invite (**WAITING:** envelope design)

### Phase 6: More features

- [ ] 6.1 More menu sheet (NOT NEEDED for now: the design has no More tab)
- [x] 6.2 Bus timings and last-bus helper
- [x] 6.3 Calendar with holidays and long weekends
- [x] 6.4 Passport stamps with Undo
- [ ] 6.5 Bill splitting (**WAITING:** design)
- [x] 6.6 Emergency contacts and add-your-own
- [x] 6.7 Suggest a place form, the "Missing a spot?" card at the end of Places, and Report outdated (frontend only. It says that nothing is sent yet, instead of "Sent for review")

### Phase 7: Polish and QA

- [ ] 7.1 Day and night automatic (**WAITING:** teammate approval)
- [x] 7.2 Check widths 360, 390, 412 (every screen, in both cities. Calendar days are 41 px wide at 360, because seven must fit. They are 72 px tall, so they are easy to tap)
- [x] 7.3 Accessibility check and the colour-tweak list for my teammate
- [x] 7.4 Check: no hard-coded hex, no direct data imports, and the design tokens still match the design
- [x] 7.5 Empty, loading and error states
- [ ] 7.6 Fix leftover issues, and delete the temporary page `src/app/pieces`. When `/pieces` goes, also delete what only it uses: `Sheet.tsx` and `toggleGoing` in `storage.ts`. Nothing uses `app.tagline` in `text.ts` either (found in 7.4)

### Phase 8: Handover

- [ ] 8.1 README
- [ ] 8.2 Wait for tests, commit everything
- [ ] 8.3 Pull request (push only when I ask)
- [ ] 8.4 Final walk-through against the PRD must-ship list

---

## Waiting on my teammate

**Needs a design**

- Watermark on the shared postcard (5.4)
- Invite envelope card (5.8)
- Bill splitting screen (6.5)
- How reordering stops on the postcard should look (5.3)
- What should the "Count me in" button on the day postcard do? In v63 it only changes to "You're in!" and tells nobody, so we left it out (5.5).
- On the day postcard, the postage stamp covers the corner of the first Remove button, as in v63 (5.1). Is that OK?

**Needs an answer or approval**

- Day and night mode (7.1). Design v63 has it for the map only (R3). Should the rest of the app change too?
- The map says "Sunrise" from 5 am to 4 pm, as in v63 (R3). Would "Day" be clearer?
- At night, the ring around a pin (for people using a keyboard) is light instead of the design's dark one, which was hard to see (R3). Is that OK?
- Sharing the day plan as a postcard picture (5.5). The design shares text only. We build text sharing first and add the picture if they approve.
- How the auto itinerary should work (5.7)
- The look of the event pages (4.7). They are not in the design.
- The look of the "Page not found" screen (4.9). It is not in the design.
- The look and words of the "Something went wrong" screen (7.5). It is not in the design.
- The "Loading Count Me In…" message on slow connections (7.5). The words are from v63, and it uses our message bar.
- With no internet, a new page shows the phone's own "no internet" page (7.5). Making the app work offline would be a new feature. Do we want it?
- Keeping the design's tabs and areas instead of the PRD's
- The 2-box suggest form for now (6.7)
- Who will give us the real places, events and bus timings
- The passport book has room for 16 stamps, and Mangalore already has 16 places (6.4). With more places the stamps get smaller. Should it get extra pages?
- The calendar's key shows Food, as in v63, but no event is of the type Food. Keep it? (6.3)
- The names of the bus stops, so the Bus screen can have its "Directions" button (6.2)
- Area pages leave out events and workshops, as in the design (3.5). For example, Lalbagh has a pottery workshop, but its page only shows Food. Is that on purpose?
- Can the design's two sample pictures (beach and crowd) be used in the public app? (4.1)
- Who made the leather passport cover picture, and can we use it in the public app? (R5)
- When you open Places from an area tile, the typewriter comes first and the matching places are below it, as in the design. Should it go straight to the places? (3.2)
- The Events screen has a "This weekend" button that is not in the design (4.6). The PRD also asks for "Tonight" there. Should we add it?
- The filter rows on Places and Events have arrow buttons and fading edges (4.4). The design has neither, so the buttons looked cut off, and a mouse could not slide them. Is the look OK?
- The sample events, such as "[Open mic]", are in the design's places list too, so searching shows them twice: as a place and as an event (4.5). Should events be only in Events?
- Price signs are a guess, as in the design: ₹ if a place is tagged "under ₹200", ₹₹ for the rest. Can we get real prices? (4.1)
- "Not verified yet" replaces "Last verified [DATE]" on place cards (4.1).
- "This weekend" follows the real date, and "Time coming soon" replaces `[TIME]` (3.1). Both are small differences from the design.
- Undo on short messages (1.7). The PRD asks for it, but the design does not show it. It uses the style of the design's "View plan" button.
- Who will check the holiday dates and the helpline numbers before launch. Both are copied from the design and not checked yet.
- On place cards in v63, "Open in Maps" is raised but "Save" beside it is flat (R2). Is that on purpose?
- In v63, "Surprise me" is plain words at the end of the filter row, so it is easy to miss (R2). Is that OK?
- Design v63 is "almost final". What might still change?
- Before 0.2b: tell them `main` is about to be created on GitHub

**Contrast, needs teammate approval**

These words are hard to read in design v63. Small text should score at least 4.5, and big text at least 3. We follow v63 until they answer.

| Words | Where | Score | In our app now? |
|---|---|---|---|
| Pale on gold | Dessert tile on area pages | 1.45 | Yes |
| Pale on gold | FOOD, SWEET and MAKE pictures (a dark shadow helps) | 1.55 | Yes |
| Black on red | Party tile on area pages | 2.51 | Yes |
| Pale on gold | "Share with the gang", "Open passport" on the saved page | 1.55 | Yes |
| Pale on gold | Window title bars: area.exe, ticket.exe, options | 1.87 | Yes |
| Gold on pale | "Long weekend" line on the calendar ticket | 1.87 | Yes |
| Red on black | The chosen Sunrise, Sunset or Night button | 2.51 | Yes |
| Red on red | The number on the Calendar tab while that tab is open. The white digit is easy to read, but its red circle disappears. | 1 | Yes |
| Red on grey | Sunday numbers in the calendar | 3.81 to 4.09 | Yes |
| Red on grey | "leave?" on the calendar | 4.25 | Yes |
| Gold on pale | Festival drawings on the calendar (pictures need 3) | 1.6 | Yes |
| Brown-yellow on cream | Names on the third and ninth passport stamps, and others in that ink | 3.29 | Yes |
| Orange on cream | Names on the sixth passport stamp, and others in that ink | 4.13 | Yes |
| Faded on cream | Passport stamps you do not have yet | About 1.3 | Yes |

---

## Notes and decisions

Decided on 17 December 2026:

- Design v63 is the main design. Its screens, places, events and bus times are the same as in v37. The look is different.
- The maps are redrawn (R3). They follow the clock: sunrise from 5 am, sunset from 4 pm, night from 7 pm. Someone can pick another time, and it lasts until they refresh. The colours are in `globals.css`: the normal set is sunrise, and `map-sunset` and `map-night` change it.
- Buttons are raised or flat, as in v63 (R2). Use `raised` on `Button` or `buttonStyle()` for the raised ones. The Back button is 44px high, not 40 as in v63, so it is easier to tap.
- The title bar of the old computer windows is `src/components/WindowBar.tsx` (R4). The calendar ticket uses it too (6.3). The place menu uses it too, without the × (6.7).
- Small differences from v63 that we keep (R6): the filter rows line up with the page edge instead of starting 16px further left, place names have a taller area to tap, and our own additions (arrows, "This weekend", "Time coming soon", "Not verified yet").
- `scroll-padding` in `globals.css` keeps whatever the keyboard is on clear of the top and bottom bars (R6).
- The passport cover is a picture, `public/passport-cover.jpg` (R5). The name "Count Me In" is part of it, so a new app name would need a new picture.
- The paper picture is off, as in v63. The file `public/paper.jpg` is still there but not used.
- PG rentals are not in this version. They are on the later list in `DECISIONS.md`. The PRD (v2) still lists them as a must-have (R7), so skip that in 8.4.
- Hotels and lodges are not in this version either (R8 in the PRD, so skip that in 8.4 too). A first version was built and taken out again. It is in the Git history, in commit `8c0b77c`, "Add hotels and lodges".
- The look of the place pages (4.2) is fine.
- Opening hours, descriptions, photos and other place details will be collected and added through the backend.

Decided on 16 December 2026:

- The design's five tabs (Home, Events, Places, Calendar, Bus) and its top bar win over the PRD's.
- The corrected PRD (v2) is in `design-reference/Count-Me-In-PRD-v2.pdf`. The old one was removed, but it is still in the Git history.
- PRD v2 still differs from `DECISIONS.md` in three places. Follow `DECISIONS.md`:
  - Areas: v2 lists 6 per city, including Malpe. We use the design's 8 and 5.
  - Study spots: v2 makes them a category. We use a filter.
  - Suggest form: v2 has 6 boxes. We use 2 for now.
- Postcard picture sharing waits for my teammate. Build text sharing first. This replaces the sharing decision in `DECISIONS.md`.

Earlier notes:

- All decisions, and the "later" list, are in `design-reference/DECISIONS.md`. Main rule for now: follow the design.
- On 15 December 2026 I chose to keep those decisions where my task list was different. This changed the wording of 1.5, 3.2, 4.7, 5.1, 5.5, 6.1 and 6.5.
- The starter's automatic dark mode was removed. Day and night mode is task 7.1 and needs teammate approval.
- When someone zooms in a lot, the screen acts like one narrower than 320 px. Classes that start with `zoomed:` are only for that (7.3), so normal phones keep the design's look.
- The phone frame is `src/components/AppShell.tsx`. It includes the grain from the design.
- The Home screen is built. The maps are in `src/components/map/`.
- Area pages are built (3.5). Their tiles open Places with the area and category in the link, such as `/places?area=mangalore-kadri&category=food&from=mangalore-kadri`. Places keeps all its filters in the link. `from` is the area page to go back to.
- Changing city on an area page goes back to Home, as in the design. Opening an area link moves the city switch to that area's city (our addition).
- Every place has a page, such as `/places/mangalore-kadri-park`. Tap the picture or name on a card to open it. No place has opening hours, a description or a real photo yet. Add `hours`, `description` or `photo` to the data and they show up by themselves.
- Changing city on a place page goes to the Places list.
- The "I've been here" button is `src/components/BeenHereButton.tsx` (6.4). It is on place cards, as in v63, and on place pages (our addition). Undo is on the button itself.
- The passport page is in `src/app/passport/` (6.4). `PassportBook.tsx` is the book, and `Stamp.tsx` has the drawings. A place gets its drawing from its position in the places list, as in the design, so add new places at the end of their city's list. The flying cover on Home is `src/lib/flyCover.ts`.
- The "⋯" menu on place cards is `src/components/PlaceMenu.tsx` (6.7). In v63 the button sits on the left by mistake, because the calendar's dots have the same style name. We put it on the right, above its menu. Report outdated is only remembered on that phone, and the message says so.
- The labels on place cards, such as "New this week (sample)", are made up. They are in `src/content/text.ts`.
- "Open now" is the design's guess until we have real opening hours: 10 am to 10 pm, or until 2 am for "open late" places. The rule is in `src/lib/places.ts`. "Tonight" shows the "open late" places.
- The strip at the top of Places also names the chosen tags, such as "under ₹200". The design leaves them out.
- The search box on Places looks at names, areas and categories. It also finds events that are not over yet. It works together with the filters, but the filters do not change which events it finds, as in the design.
- The search box is locked until the screen is ready. Without that, words typed in the first moment were lost.
- The suggest form is `src/app/suggest/SuggestForm.tsx` (6.7). It sends nothing until there is a backend, and says so. Then change `suggestText.notSent` and `menuText.flagged` in `src/content/text.ts`.
- "This weekend" uses the real date, and hides when there are no events. Event cards say "Time coming soon" until we have real times.
- The tab bar is `src/components/TabBar.tsx`. The number on Calendar is how many stops are in this city's day plan.
- The day postcard is `src/app/calendar/DayPostcard.tsx` (5.1). The calendar is above it.
- The wall calendar is `WallCalendar.tsx` and `MonthPage.tsx` in `src/app/calendar/` (6.3). The date sums and the long weekend rules are in `src/lib/calendar.ts`. Our changes from v63: it opens on the current month, "I'm going" is not in the key, "leave?" is not cut off, and long month names are a little smaller so they do not touch the arrow.
- The page-turning movement is off on phones and laptops that ask for less movement. This laptop does (Windows Settings, Accessibility, Visual effects, Animation effects).
- The Bus screen is `src/app/bus/` (6.2). "Remind me 30 min before" opens Google Calendar with today's time, or tomorrow's if it has passed. "Directions" is left out until we have the stop names, because in v63 it goes to the first stop in the day plan. The 112 and 108 numbers come from the sample emergency contacts, and someone must check them before launch.
- The browser tab name and the preview under a shared link come from `src/lib/pageInfo.ts` (5.6). Preview pictures need the app's real web address, so add them when it is online.
- A Places link with filters but no area also names the city, such as `/places?category=food&city=manipal` (5.6). Links to the main screens open in the friend's own city.
- Sharing is `src/app/calendar/SharePanel.tsx` (5.5). Every way of sharing uses the same message, with the times. Copy invite and Add to Google Calendar have their own rows, because in v63 they run off the edge of the phone. Copying only works on localhost or a secure (https) site.
- The top bar is `src/components/TopBar.tsx`. Passport is a placeholder page. The number on the heart is `src/components/SavedCount.tsx`.
- If a page breaks, people see `src/app/error.tsx`. If the top bar or tabs break, they see `src/app/global-error.tsx`. Both use `ErrorScreen.tsx` (7.5). The fonts moved to `src/lib/fonts.ts` so both can use them.
- For links inside the app, use `src/components/Link.tsx`, not `next/link`. It says "Loading" when a page is slow (7.5).
- If a place's photo cannot load, its card shows the gold block from v63 (7.5).
- A wrong or old link shows `src/app/not-found.tsx` (4.9). Known quirk for 7.6: leaving a wrong place, area or event link logs a hidden browser message (React #419). It also did before 4.9, and the app works normally after it.
- The saved page is `src/app/the-local` (4.8). Our two changes from v63: a saved name opens its page, and the list and the number count only the city you are in. The emergency contacts are in the same folder: `EmergencyContacts.tsx` has the helplines, and `MyContacts.tsx` has the ones people add (6.6). Those stay on the phone and are never sent anywhere. Our change from v63: removing a contact offers Undo.
- `src/components/TextField.tsx` is a box to type in, with its name above it. The suggest form uses it too (6.7).
- `src/lib/storage.ts` remembers the city, saved places, day plans, stamps, "going" events, reported places and my contacts. It stays in that browser only, and clearing the browser data erases it.
- The reusable pieces are in `src/components/`. Try them at localhost:3000/pieces. That page is temporary.
- Pop-ups that slide up from the bottom use `src/components/Popup.tsx`, which does the opening and closing. `Sheet.tsx` is the plain one, and `src/app/calendar/Ticket.tsx` is the calendar ticket (6.3). Our changes from v63 on the ticket: an event's name opens its page, and a past event says it is over instead of "Add to calendar".
- Pages ask for data with the functions in `src/data/index.ts`. The code check fails if a page opens the sample data directly.
- Sample data is in `src/data/sample/`, copied from the design. 20 of the 30 places, all events and all bus timings are made up (`isSample: true`).
- Event pages are `src/app/events/[id]/page.tsx` (4.7). Tap an event's name to open one. Open in Maps shows the event's area, because events have no exact address yet. When an event is over, "This event is over." takes the place of Add to calendar. Events can have a `description`, which stays hidden until the real data has one.
- The sample events are on 18, 19 and 20 December 2026, so "This weekend" and the Events screen are empty after that. The Events screen hides events that are over.
- To rename the app, change the two name lines at the top of `src/content/text.ts`.
- When using the keyboard, the outline on the top bar and tab buttons is gold (dark brown on the chosen city). The design uses teal, which is too dark to see on the brown bar (add to the 7.3 list).
- The round Next.js "N" helper is hidden in `next.config.ts`, because it covered the Home button. Errors still show.
- All app wording and the app name live in `src/content/text.ts`.
- The GitHub repo is public, so anything pushed can be seen by anyone.

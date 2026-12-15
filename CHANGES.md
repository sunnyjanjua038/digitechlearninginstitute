# What changed in this redesign

Run it the same way as before:

```bash
npm install
npm run dev
```

## 1. New design system

| | Before | Now |
|---|---|---|
| Dark ground | navy `#0A1628` | deep teal-green `#0A2E29` |
| Accent | cyan `#22D3EE` | marigold `#E9A13B` |
| Light ground | white | paper `#F4F5F0` |
| Headings | Space Grotesk | Bricolage Grotesque |
| Body | Inter | Inter (unchanged) |
| Mono | JetBrains Mono everywhere | JetBrains Mono, code only |

The Tailwind token *names* were kept (`navy`, `brand`, `ink`, `mist`) and only
their values swapped, so the eight service pages picked up the new palette
without being rewritten. New tokens: `paper`, `line`, `brand.clay`.

Everything lives in `tailwind.config.js` and `src/index.css`.

Also removed: all-caps monospace eyebrow labels, glow shadows, gradient card
washes, and the `→` glyphs appended to link text.

## 2. Contact number

**One place to edit: `src/data/site.js`.**

```js
whatsapp: '923116496500',      // used for every wa.me link
phoneDisplay: '+92 311 6496500',
phoneHref: '+923116496500',    // used for tel: links
```

`+92 344 1686709` and `+92 301 7919027` are both gone. `+92 311 6496500` is
now the only number anywhere on the site, and nothing hardcodes it — every
page imports from `site.js`.

## 3. Course detail pages

New route: `/courses/:slug` → `src/pages/CourseDetail.jsx`.

Course cards are now whole-card links, so tapping anywhere opens the detail
page. Each page shows:

- level, length, format, and a module/topic count
- **Skills you will have when you finish** — the `outcomes` array
- **The syllabus** — `modules`, each with its `topics`
- what you will build (`projects`), tools used (`tools`), prerequisites
  (`requirements`)
- a "good next step" link driven by `nextUp`

All of this content lives in `src/data/courses.js`. To add a course, append an
object with the same shape — no component changes needed.

## 4. Contact form goes to WhatsApp

`src/components/ContactForm.jsx` + `src/lib/whatsapp.js`.

No backend, no email. On submit the form validates, builds a formatted message
and opens a `wa.me` chat that already contains it.

**Important:** `wa.me` cannot send silently — it opens WhatsApp with the text
pre-filled and the person taps send. That is the only way to do this without a
server. For true auto-send you need the WhatsApp Cloud API plus a small
backend endpoint; the form's `handleSubmit` is the single place that would
change.

The form also handles a blocked pop-up by showing a manual "Open the chat"
link, so the message is never lost.

## 5. Animations

- **Hero** — headline lines rise in sequence, then the code panel types itself
  out with a live caret and syntax highlighting (`src/hooks/useTypewriter.js`)
- **Skills ticker** — continuous marquee of the stack taught
- **Navbar** — condenses on scroll, animated active-link underline, a scroll
  progress rule, animated mobile menu
- **Course cards** — left rule grows on hover
- **Syllabus + vision timeline** — the spine fills as you scroll through it
- **Reveals** — `src/components/Reveal.jsx`, a single IntersectionObserver
  primitive with optional stagger
- **FAQ accordion** — measures its own content and animates to that height

All of it is disabled for visitors with `prefers-reduced-motion: reduce`.

## Verification

This code was parsed and server-rendered before delivery: all 42 source files
parse, and all 18 routes render without errors, including `/courses/:slug` with
an unknown slug and the 404 route.

It was **not** run through `vite build` — the uploaded `node_modules` contains
only the Windows native binaries (`@rolldown/binding-win32-x64-msvc`), so the
Linux build could not run here. Your own `npm install` will fetch the right
ones.


---

# Second round of changes

## 6. The form now sends directly

`src/components/ContactForm.jsx` posts to `api/enquiry.js`, which forwards the
message to your WhatsApp through the **WhatsApp Cloud API**. The visitor stays
on the page; WhatsApp never opens on their device.

**This needs setting up before it works.** A browser cannot send a WhatsApp
message on its own — something server-side has to do it. Steps:

1. Create a Meta app with WhatsApp Business at `developers.facebook.com`.
2. Note the **phone number ID** and generate a **permanent access token**.
3. Create a message template with one body variable, for example:
   `New website enquiry: {{1}}` — Meta usually approves utility templates in
   a few hours.
4. Deploy with the environment variables from `.env.example` set on your host.
   On Vercel, `api/enquiry.js` is picked up automatically.

A template is required because the Cloud API only allows free-form text to
someone who messaged you in the last 24 hours, and enquiry notifications fall
outside that. The code falls back to plain text if no template is configured.

**Until it is configured**, the endpoint returns 503 and the form shows a
"that did not go through" screen with a WhatsApp button carrying the typed
message. Nobody's enquiry is lost while you set this up.

## 7. Work section — a prototype for every project

`/portfolio` now lists six projects, each opening `/portfolio/:slug` with a
**working prototype running in the browser**:

| Project | Prototype does |
|---|---|
| Shopify Store | Filter collections, add to cart, checkout |
| Custom Online Store | Colour swatches, sold-out sizes, live stock warning |
| Local Business Website | Tabbed services/areas/hours, WhatsApp enquiry |
| Admin Dashboard | Date ranges that redraw the chart and figures |
| Business Management Software | Search stock, sell items, stock drops live |
| Appointment Booking | Pick service, day and slot; taken slots disabled |

Code lives in `src/components/prototypes/`, registered in that folder's
`index.js`. `src/components/DeviceFrame.jsx` wraps each one in browser chrome
with a desktop/phone toggle and a reset button. The cards on `/portfolio` show
the *real* prototype scaled down and frozen, not a stock illustration.

To add a project: write the prototype component, register it in
`prototypes/index.js`, and add an entry to `src/data/portfolio.js`.

## 8. Back button on service pages

`src/components/ServiceBar.jsx` sits above the hero on all nine service pages
and on every project page. It uses browser history when the visitor came from
inside the site, and falls back to the index when they landed directly from a
Google result or a shared link — so it is never a dead end. A breadcrumb sits
on the right.

## 9. Shopify stores

Added as a service (`/services/shopify-stores`) with a full landing page, and
as a prototype. The site copy now says plainly that DigiTech both teaches and
builds — business websites, Shopify stores, online shops, booking pages,
dashboards and custom software, for shops, clinics, wholesalers or anyone.

## 10. Colour

Refined rather than replaced. The ground went deeper and cooler
(`#0A2F2C`), and there are now **two working accents** instead of one:

- **marigold** `#EFA034` — learning, primary buttons
- **mint** `#34C2A4` — services and software work
- **clay** `#C8552E` — errors and single points of emphasis

Giving the services side its own accent means the Work and Services pages read
as a distinct part of the site without needing a second layout.


---

# Third round of changes

## 11. Dark and light mode

`src/hooks/useTheme.jsx` plus `ThemeToggle` in the navbar. It follows the
device setting until the visitor chooses, then remembers the choice. A small
script in `index.html` applies the theme before first paint, so there is no
white flash on a dark phone.

Under the hood every surface and text colour moved onto CSS variables
(`:root` and `.dark` in `index.css`), and Tailwind's colour names point at
them. That means dark mode needed no duplicate classes anywhere.

In dark mode the page goes near-black and the full-bleed bands become
*lighter* than the page, so they still read as bands. Prototype screens stay
light on purpose — a phone screen shows the app's theme, not the website's.

## 12. Route banner and enrolment modal

`RouteAnnouncer` slides in a prompt when someone navigates from the navbar.
The wording matches where they landed ("Enrol today — nine courses, all
taught online", "Want one like this for your business?"). It never fires on
first load, skips the contact page, auto-dismisses, and stays dismissed for
the session once closed.

Its **Fill the form** link opens `EnrollModal`: a skill picker across all ten
courses, first and last name, email, address and WhatsApp number. Submitting
sends straight to WhatsApp.

## 13. Contact form: validation instead of errors

The "That did not go through" screen is gone. Instead:

- `src/lib/phone.js` validates the number properly before anything is sent.
  Pakistani mobiles are checked against real network prefixes, not just digit
  count. `0300 1234567`, `+92 300 1234567`, `00923001234567` and bare
  `3001234567` all normalise to the same thing; `0399 1234567` and
  `030012345` are rejected with **"Please provide a correct WhatsApp number"**.
- On submit the message is sent through `/api/enquiry`, with one quiet retry.
- If the server is unreachable, WhatsApp opens with the message ready rather
  than showing an error, so the enquiry always arrives.

**Worth knowing:** checking whether a number is *registered on WhatsApp* is
not something the Cloud API exposes — the old contacts endpoint was retired.
Format validation is as far as this can honestly go without sending a message
to the visitor first. What the code does guarantee is that malformed numbers
are caught before submission.

## 14. Flutter & Dart course, with demo apps

New course at `/courses/flutter-dart` — Dart language, widgets, state,
navigation, APIs, and publishing to the Play Store. Six modules, twenty-four
topics.

Its demo apps are a prototype at `/portfolio/flutter-apps`: a task manager, a
weather app and a food-ordering app, switchable inside a phone shell. The
course page links straight to it.

## 15. Shopify store prototype, rebuilt

`/portfolio/shopify-store` is now a full five-screen store: catalogue →
product page → bag → checkout → confirmation. Checkout has a real payment
step with **cash on delivery and a dummy card form** (test number
4242 4242 4242 4242), delivery thresholds, an order summary and an order
number on confirmation. Nothing is charged — it is a demonstration.

## 16. Prototype imagery

`src/components/prototypes/Art.jsx` draws the product photography as inline
SVG — six garment shapes across six colourways, plus a store banner. Chosen
over image files because it ships with the site, needs no network or CDN,
stays sharp at any size, and re-colours per product without an image
pipeline.


---

# Fourth round — the send bug, and a dark studio redesign

## 17. The false "Request received" screen (bug fix)

Two mistakes stacked into a confident lie:

1. `setStatus('sent')` ran **unconditionally** after the send attempt, so the
   success screen appeared whether or not anything worked.
2. The WhatsApp fallback used `window.open()` *after* an `await`. That loses
   the browser's user-gesture context, so the popup was silently blocked and
   no tab ever opened.

Fixed in both `ContactForm.jsx` and `EnrollModal.jsx`:

- Success is only ever shown when the server confirms it.
- The WhatsApp hand-off now runs **inside the click**, before any `await`,
  and falls back to navigation if a popup blocker still interferes.
- New flag `VITE_WHATSAPP_API_ENABLED` (default `false`). While it is off the
  forms don't attempt a send that cannot work — they go straight to the
  WhatsApp hand-off, which genuinely delivers. Set it to `true` once
  `api/enquiry.js` has real Cloud API credentials.
- Wording is honest: **"One more tap — it only reaches us once you press send
  there."**

## 18. Redesign: dark studio

Dark is now the default theme; light is the opt-in. The toggle still works.

**Colour.** The teal-and-marigold scheme is gone. The site is now near-black
neutral with a single violet accent:

| Role | Value |
|---|---|
| Page | `#08090B` |
| Panels / cards | `#0E1014` |
| Hairlines | `#1F2329` |
| Accent | `#7C5CFF` violet |
| Positive | `#3DDC97` mint |
| Error | `#F0604D` |

**Shapes.** The pill-heavy look is gone. Buttons are `8px` radius, cards
`10px`, chips `6px`. Cards lost their drop shadows in favour of a hairline
border plus a 1px inner highlight — the flat, precise look of a modern
developer tool rather than a soft consumer app.

**Spacing.** One vertical rhythm across every page (`.section-y`, 80px rising
to 112px), and the content measure narrowed from 80rem to 78rem so pages read
as more composed.

**Type.** Bricolage Grotesque swapped for **Inter Tight** at display sizes —
cleaner and more neutral, with tighter tracking on headings. Section labels
are now small monospace tags with a dot, instead of the ruled line.

**Depth.** Dark panels carry a fine 56px plotted grid and a violet bloom that
fades out toward the edges, plus a thin custom scrollbar in dark mode.


---

# Fourth round — send bug fixed, design rebuilt dark-first

## 17. The false "Request received" screen (bug)

The enrolment modal showed success even when nothing had been sent. Two faults
stacked:

1. `window.open()` was called *after* an `await`, which loses the browser's
   user-gesture context, so the WhatsApp fallback was silently blocked.
2. `setStatus('sent')` then ran unconditionally, regardless of the result.

Fixed three ways:

- **Success is never assumed.** `sent` is only set when the server confirms.
- **The WhatsApp hand-off runs inside the click**, before any `await`, so it
  cannot be blocked. If a popup blocker still interferes it navigates instead.
- **`VITE_WHATSAPP_API_ENABLED` (default `false`).** While off, the forms go
  straight to the WhatsApp hand-off rather than attempting a send that cannot
  work. Set it to `true` once `api/enquiry.js` has real Cloud API credentials.

Wording is honest now: *"One more tap — it only reaches us once you press send
there."*

## 18. Dark-first redesign

**Colour.** The teal-and-marigold palette is gone. The site is now near-black
neutrals (`#08090C` page, `#111318` surfaces) with one violet accent
(`#7C5CFF`) and a blue secondary. Dark is the bare default — no class needed —
and `.light` on `<html>` swaps the variables for the light theme.

**Type.** Bricolage Grotesque replaced with **Inter Tight** for headings
against Inter for body. Tighter tracking, heavier display weights.

**Shapes.** Pill buttons replaced with a 10px radius; cards moved from
`rounded-2xl` to a 12px radius. Buttons gained an inset top highlight and a
coloured glow on hover; cards gained a hairline border, a faint accent line
that fades in along the top edge on hover, and a restrained 2px lift.

**Spacing.** Section rhythm increased to `py-20 sm:py-28`, and the content
column narrowed from `max-w-7xl` to `max-w-6xl` for more breathing room.

**Shell.** The navbar is now translucent over the page with a blur, rather
than a separate coloured band. Dark sections carry a faint plotted grid and a
single soft accent bloom so large dark areas have depth.

Prototype screens deliberately keep their own light app UI — a phone screen
shows the app's theme, not the website's.


---

# Fifth round — reverted to the previous design

The dark-first violet redesign has been rolled back. The site is on the
teal-green / marigold / mint system again, with Bricolage Grotesque headings,
pill buttons, 16px cards and the `max-w-7xl` container rhythm. Light and dark
both follow the device by default, as before.

**The send fix from round four is kept.** Success is still never assumed, the
WhatsApp hand-off still runs inside the click, and `VITE_WHATSAPP_API_ENABLED`
still gates the server path.

## Layout bug found during the revert

`max-w-content` was in use on **71 container elements** but was never defined
in `tailwind.config.js`. An undefined Tailwind class emits no CSS, so every
page container had no maximum width and stretched edge-to-edge on desktop.

It is now defined as `80rem` (1280px, the same as `max-w-7xl`), which is what
the markup was asking for. If the spacing looked wrong on a wide screen
before, this was very likely why.

## 4. December 2026: trend courses and a clearer path for students

- **4 new courses** at the top of `src/data/courses.js`, each with a full
  detail page: AI-Powered Web Development, AI Automation for Business,
  Freelancing with AI (Upwork & Fiverr), and Shopify & E-commerce. They carry
  `isNew: true`, which shows a "New" badge and lists them under the new
  "New: AI & freelancing" filter on `/courses`. No fees are shown anywhere.
- **Homepage**: a two-way choice right under the hero ("I want to learn" /
  "I want it built", `src/components/TwoPaths.jsx`), then the new courses with
  a "Book a free demo class" WhatsApp button (`FREE_CLASS_MESSAGE` in
  `src/lib/whatsapp.js`, tracked as source `free-demo-class`). The old small
  courses block near the bottom was removed. The "freelance income" card now
  points at the freelancing course.
- **Fix**: in dark mode the selected filter button on `/courses` had white text
  on a white background, and the edge fade hid the first button on desktop.
  The fade now only applies on phones (`.mask-fade-x-mobile`).
- Page titles and descriptions for `/` and `/courses` mention the new courses.

# DigiTech Learning Institute — Website

A modern, responsive React + Tailwind CSS website for DigiTech Learning Institute, a
Pakistan-based technology learning and software services company.

## Tech Stack

- React 19 (Vite)
- React Router
- Tailwind CSS 3
- lucide-react (icons)

## Project Structure

```
digitech-learning/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Sticky navbar with mobile hamburger menu
│   │   ├── Footer.jsx           # Site footer
│   │   ├── Hero.jsx             # Homepage hero section
│   │   ├── Logo.jsx             # Text/monogram logo (replace with real logo — see below)
│   │   ├── TerminalWindow.jsx   # Signature "terminal" visual motif, reused across pages
│   │   ├── SectionHeading.jsx   # Reusable section heading (eyebrow + title + description)
│   │   ├── CourseCard.jsx       # Reusable course card with expandable "what you'll learn"
│   │   ├── ServiceCard.jsx      # Reusable service card
│   │   ├── PortfolioCard.jsx    # Reusable demo-project card
│   │   ├── CTASection.jsx       # Reusable call-to-action band
│   │   ├── ContactForm.jsx      # Frontend-ready contact form (see "Connecting the form")
│   │   ├── VisionTimeline.jsx   # Today → Growth → Future → Long-Term Vision timeline
│   │   ├── WhyChoose.jsx        # "Why Learn & Work With DigiTech?" grid
│   │   ├── WhatsAppButton.jsx   # Floating WhatsApp button
│   │   └── ScrollToTop.jsx      # Resets scroll position on route change
│   ├── data/
│   │   ├── courses.js           # Course content (edit here to add/remove courses)
│   │   └── services.js          # Service content (edit here to add/remove services)
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Courses.jsx
│   │   ├── Services.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx                  # Route definitions
│   ├── main.jsx                 # App entry point
│   └── index.css                # Tailwind directives + global styles
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── vite.config.js
```

## Running the Project Locally

1. **Install dependencies** (Node.js 18+ recommended):
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:5173`.

3. **Build for production:**
   ```bash
   npm run build
   ```
   The optimized site will be output to the `dist/` folder.

4. **Preview the production build locally:**
   ```bash
   npm run preview
   ```

## Adding the Real Logo

No logo file was available at build time, so `src/components/Logo.jsx` currently renders a
text + monogram placeholder in the brand's navy/cyan colors. To use the real DigiTech logo:

1. Add the logo image file to `src/assets/` (e.g. `logo.svg` or `logo.png`).
2. In `src/components/Logo.jsx`, replace the placeholder SVG/text with an `<img>` tag pointing
   to the imported logo file.
3. The component already accepts a `variant` prop (`"dark"` for use on dark backgrounds like
   the navbar/footer) if you have both a light and dark version of the logo.

## Connecting the Contact Form

The contact form in `src/components/ContactForm.jsx` is frontend-ready but not yet connected
to a backend. On submit, it currently only logs form data to the console. To make it
functional, update the `handleSubmit` function to send `formData` to:

- An email service such as **Formspree** or **EmailJS**, or
- A custom backend API endpoint.

## Editing Content

- **Courses:** edit `src/data/courses.js`
- **Services:** edit `src/data/services.js`
- **Contact details:** search for the email/phone in `src/components/Footer.jsx`,
  `src/components/ContactForm.jsx`, `src/components/WhatsAppButton.jsx`, and
  `src/pages/Contact.jsx`
- **Colors/fonts:** edit `tailwind.config.js`

## Notes

- No prices, fake reviews, fake statistics, fake clients, or fake addresses have been added,
  per the project brief. Course pricing shows "Contact us for course details."
- The Portfolio page shows labeled "Demo Project" categories only, since no real client
  projects were provided.
- The physical Kamalia institute is presented throughout as a future goal, not an existing
  campus.

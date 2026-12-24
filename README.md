# ElectriSave

**Know your power. Cut your bill.**

ElectriSave is a full-stack energy companion for smarter homes. It is being built to show area-wise load-shedding schedules, let households register their appliances and electricity use, flag heavy loads during peak hours with an **80W rule**, and suggest lower-watt swaps that reduce the monthly bill.

The current milestone includes the Next.js project setup, the **home page UI**, and **login + signup pages with client-side validation**. MongoDB is installed as the database driver, but no API routes, models, or real authentication are wired up yet.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, React 19, TypeScript) |
| Styling | Tailwind CSS v4 (Turbopack loader) |
| Icons | `lucide-react` |
| Fonts | Space Grotesk (display), DM Sans (body), JetBrains Mono (labels) via `next/font` |
| Database | MongoDB via `mongoose` (installed, wired up in the next phase) |
| Motion | CSS only; respects `prefers-reduced-motion` |

## Getting started

```bash
npm install
cp .env.example .env.local   # add your MongoDB URI when DB features are added
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint    # ESLint
npm run build   # production build
npm start       # serve the production build
```

## What is on the home page

- **Brand header and logo** — custom electricity mark (plug prongs + bolt), sticky navigation, responsive mobile menu.
- **Hero** — “Know your power. Cut your bill.” with a sample home energy dashboard showing the next cut, peak hours, and lower-watt swaps.
- **Marquee strip** — core value props in the yellow/black brand style.
- **Why ElectriSave** — area-wise load-shedding, appliance-level clarity, and smarter swaps.
- **Interactive savings preview** — pick an appliance, adjust daily hours, and see estimated kWh saved per month. Uses simple `watts × hours × 30 / 1000` math. All wattages are illustrative.
- **Feature bento** — load-shedding timeline, appliance register, watt-wise swap card, and bill forecast preview.
- **80W peak-hour rule** — K-Electric Karachi peak windows (6–10 PM Nov–Mar, 6:30–10:30 PM Apr–Oct) with a sample playbook showing what to pause, shift, swap, or run safely.
- **How it works + final CTA** and footer.

> Area schedules, rates, and savings numbers shown on the page are preview/sample data. Karachi peak-hour timings follow K-Electric's seasonal schedule; your own peak rate will be configurable in a later phase.

### Karachi peak hours (K-Electric)

Peak windows live in `src/lib/peak-hours.ts` and use Pakistan Standard Time (`Asia/Karachi`):

| Season | Months | Peak hours (higher ToU rate) |
| --- | --- | --- |
| Winter | November – March (includes December) | 6:00 PM – 10:00 PM |
| Summer | April – October | 6:30 PM – 10:30 PM |

These apply to eligible Time-of-Use connections for 4 hours each day. The hero and auth preview cards show the November–March window (the current season in December); the peak-hours section lists both seasons.

## Login and signup pages

| Route | Purpose |
| --- | --- |
| `/login` | Email + password login form with show/hide password, “Remember me”, forgot-password guidance, and inline validation. |
| `/signup` | Full name, email, password, confirm password, and an estimates acknowledgement checkbox. Includes a live password checklist and show/hide password toggles. |

Both pages share a split layout: a dark ElectriSave brand panel with a sample plan preview on desktop, and a light form panel with a soft grid. On phones the brand panel hides and a “Home” link appears at the top.

- Validation lives in `src/lib/auth-validation.ts` and runs on blur and on submit; errors are linked to fields with `aria-describedby`.
- **These forms are UI-only for now.** A valid submit shows a clear notice that accounts are not connected yet. No credentials are sent or stored, and no account is created or logged in.
- Login ↔ signup links and the home page header/footer/final CTA connect the pages.

## Project structure

```text
src/
  app/
    globals.css              # Tailwind theme tokens, patterns, auth surface, marquee, range slider
    icon.svg                 # Favicon matching the ElectriSave mark
    layout.tsx               # Fonts, metadata, root layout
    page.tsx                 # Home page sections
    login/page.tsx           # Login page
    signup/page.tsx          # Signup page
  components/
    logo.tsx                 # ElectriSave logo lockup (dark/light tone)
    site-header.tsx          # Sticky navigation + mobile menu (client)
    hero-dashboard.tsx       # Hero energy dashboard visual
    savings-preview.tsx      # Interactive kWh savings preview (client)
    site-footer.tsx          # Footer
    auth/
      auth-shell.tsx         # Split brand + form layout
      auth-field.tsx         # Labeled input + password show/hide (client)
      form-notice.tsx        # Info/error status notice
      login-form.tsx         # Login form + validation (client)
      signup-form.tsx        # Signup form + live checklist (client)
  lib/
    auth-validation.ts       # Shared form validation helpers
    peak-hours.ts            # K-Electric Karachi seasonal peak-hour config
```

## Brand

- **Ink:** `#090a08`
- **Volt yellow:** `#f7d917`
- **Paper:** `#f3efe3`

## Next phases

1. MongoDB connection helper, Mongoose models, and seed data (areas, schedules, appliances).
2. Wire the login/signup forms to secure authentication (password hashing, sessions, protected dashboard).
3. APIs for area-wise load-shedding schedules, appliance registration, usage logging, and bill estimates.
4. Peak-hour rate configuration and the 80W heavy-load alert engine.
5. Watt-wise swap recommendations and monthly savings reports.

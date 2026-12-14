# LifeDrop — Give Blood. Share Life.

LifeDrop is a responsive React frontend demonstration that helps people explore donor discovery, donor profile registration, local blood requests, and a community dashboard. It extends the original LifeDrop identity into a multi-page app built for Front End Engineering coursework and viva practice.

## Links

- [Live LifeDrop portal](https://life-drop-blood-donation-portal-puce.vercel.app)
- [Donor API response](https://life-drop-blood-donation-portal-puce.vercel.app/api/donors)

## Project objectives

- Demonstrate how a React interface can connect donor profiles with people searching by blood group and location.
- Show controlled forms, validation, CRUD flows, filters, routing, shared context, asynchronous data services, and local persistence.
- Keep sample records clearly labelled and make browser-only behavior and privacy limits visible.

## Features

- Landing page with dynamic directory statistics, How It Works, blood group shortcuts, and an image-array awareness gallery.
- Donor finder: search by name and city, filter by blood group and availability, sort, clear filters, paginate, open a details modal, and open a dynamic profile route.
- Donor registration and edit forms with age, phone, email, date, and required-field validation. User profiles update the directory immediately and can be removed.
- Blood requests with create, filter by group/city/urgency, detail expansion, status update, and delete flows.
- Demo login/signup, logout, SessionStorage session persistence, redirect behavior, and a protected dashboard with live counts and blood group distribution.
- Loading, storage-error, empty, validation, and toast states; keyboard accessible modals; reduced-motion support; responsive navigation/layout.

## Technologies

- React and JavaScript ES modules
- Vite and `@vitejs/plugin-react`
- React Router DOM
- CSS, LocalStorage, and SessionStorage
- Fetch API and a read-only Node.js REST endpoint for sample donors
- Node.js test runner

## Install and run

```bash
npm ci
npm run dev
```

Vite prints the local URL. To make a production bundle and serve it locally:

```bash
npm run build
npm run preview
```

Run the automated tests with `npm test`. Use Node.js 24 for development and testing. The tests cover combined donor filters, an empty result, form validation, and the donor client against a real local HTTP server.

The API integration test opens a temporary loopback port. If you are running the project in a restricted sandbox, allow localhost access for the full suite.

## API and deployment

Both `npm run dev` and `npm run preview` serve `GET /api/donors`. The endpoint returns the labelled sample profiles as JSON. The frontend merges them with user-created profiles from this browser. If the sample API is unavailable, the app displays the error and still loads any readable local records.

On Vercel, import the repository using the Vite preset. The app builds to `dist`, `api/donors.js` serves the endpoint, and `vercel.json` rewrites direct page URLs for React Router. After deployment, open `/api/donors` and a deep link such as `/donors/demo-1` to verify both routes. The JSON endpoint depends on a host that runs the function.

## Folder structure

```text
src/
  components/   Shared UI: forms, modal, cards, navigation, toast, route guard
  context/      Shared donor, request, authentication, and notification state
  data/         Blood groups, labelled samples, image data, form defaults
  hooks/        Document title, reveal observer, toast timeout
  pages/        Home, donors, details, registration, requests, dashboard, auth, 404
  services/     Donor, request, and demo-session persistence
  utils/        Formatting, phone normalization, city summary helper
  main.jsx      React, Router, and context setup
  App.jsx       Routes and shared layout
public/images/  Local SVG illustrations
style.css       Design system and responsive layouts
vite.config.js  Vite React plugin configuration
```

## React and JavaScript concepts

- `useState` controls form data, finder filters, modal visibility, async submit status, login state, and portal data.
- `useRef` focuses the finder, registration form, request modal form, and modal close control without storing DOM references in state.
- `useEffect` starts the donor API and browser storage reads at mount, updates document titles, manages toast timers, watches scroll-reveal elements, and traps/restores modal focus.
- `AWARENESS_IMAGES` stores image paths, alt text, and captions. The reusable `AwarenessImage` component renders the array with `.map()`.
- `fetchDonors()` uses `fetch` and `async/await` to load sample profiles over HTTP. `fetchRequests()` reads browser storage. Provider initialization demonstrates `.then()`, `.catch()`, and `.finally()`.
- Context API centralizes shared data and actions. Custom hooks are `usePortal`, `useDocumentTitle`, `useReveal`, and `useToastTimeout`.
- React Router provides `NavLink`, `Link`, dynamic `/donors/:id`, `useParams`, `useSearchParams`, `useNavigate`, a 404 route, and a protected dashboard.
- Practical array methods include `map`, `filter`, `reduce`, `forEach`, `sort`, and `slice` for rendering, search, statistics, and ordering.

- Vite splits secondary routes into separate chunks through `React.lazy` and `Suspense`.

## Data and authentication limits

- **LocalStorage is browser-specific.** Donors and blood requests do not synchronize between devices, browsers, or separate people.
- **Demo authentication is not password-secure.** Signup creates a temporary demo session; passwords are not stored. SessionStorage only persists the demo session for that browser tab/session.
- **This frontend is not a secure database.** Never enter real medical, identity, or private contact data into this demo.
- Sample profiles contain no invented contact details. Community profiles are unverified. Requests are not sent to a hospital or fulfilled.
- Production authentication, shared data, consent/verification, secure contact handling, and request delivery all require a backend and appropriate security controls.

## Future improvements

Extend the sample API with authenticated shared storage, add consent and verification workflows, provide server-backed notifications, and expand automated coverage to component and browser interactions.

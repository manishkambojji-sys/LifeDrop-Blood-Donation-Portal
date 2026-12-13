# LifeDrop Viva Preparation

Use these answers as a guide and point to the cited files while explaining the running project. Donor profiles and requests are a local frontend demo, not verified medical records.

## Architecture and components

1. **What does LifeDrop do?** It demonstrates donor search, donor registration, blood request management, demo authentication, and a dashboard. The app is assembled from React pages and shared components under `src/`.
2. **What is the project entry point?** `src/main.jsx` mounts React, `BrowserRouter`, and `PortalProvider` into the `root` element from `index.html`.
3. **What does `App.jsx` do?** It declares the routes and shared page layout, including the header, footer, global loading/error state, and toast.
4. **Why are components split into files?** Components such as `DonorCard`, `DonorForm`, `RequestForm`, `Modal`, and `Toast` isolate reusable UI and behavior.
5. **How do components receive data?** Parents pass data and callbacks as props; for example `DonorCard` receives `donor` and the detail/edit/delete handlers.
6. **What is JSX?** JSX is the JavaScript syntax used to describe the React UI, such as the mapped donor cards in `DonorsPage.jsx`.
7. **What is conditional rendering?** The UI renders loading skeletons, empty states, errors, profile details, and protected pages based on the current state.

## State, context, and hooks

8. **Where is shared app state stored?** `PortalProvider` in `src/context/PortalContext.jsx` stores donors, requests, session user, loading/error state, and toasts.
9. **Why use Context API here?** It lets routes read shared donor/request data and actions without passing them through every intermediate component.
10. **What is `usePortal()`?** It is a custom hook that reads `PortalContext` and throws a clear error if used outside the provider.
11. **How is `useState()` used?** Forms, filters, selected modal records, page number, auth inputs, submission status, and shared portal data all use state.
12. **What is a controlled component?** An input whose `value` comes from React state and whose `onChange` updates that state, as in the donor and request forms.
13. **Why does `DonorForm` use `useRef()`?** It focuses the name input when the registration form mounts without putting the DOM element into state.
14. **How does `Modal` use refs?** It stores the dialog, close control, callback, and previously focused element to trap and restore keyboard focus.
15. **What does `useEffect()` do in the provider?** On mount it loads donor and request data asynchronously, then updates loading and error state.
16. **Why does `useEffect()` take a dependency list?** It defines when the side effect should rerun; for example `useDocumentTitle` updates the browser title when the title changes.
17. **What is `useMemo()` used for?** `HomePage` memoizes summary values and `DashboardPage` memoizes blood group distribution until their source data changes.
18. **What is `useCallback()` used for?** The provider memoizes shared handlers such as donor save, request create, notification, login, and logout.
19. **Which custom hooks are included?** `usePortal`, `useDocumentTitle`, `useReveal`, and `useToastTimeout` each package reusable context or effect behavior.

## Promises and data storage

20. **How are donors loaded?** `fetchDonors()` calls `GET /api/donors` using Fetch and merges the labelled sample profiles with registrations saved in LocalStorage.
21. **Where is `.then()` shown?** Provider initialization handles successful loading with `.then()` in `PortalContext.jsx`.
22. **What does `.catch()` do?** It converts a rejected load into visible error state rather than leaving the page silently loading.
23. **Why use `.finally()`?** It clears the loading state after either a successful or failed request.
24. **Where is `async/await` used?** Donor and request create/update/delete service functions and form submissions await the storage operation.
25. **How are storage write failures handled?** Service errors reject the operation; forms keep their entered values, show an inline error, and send an error toast.
26. **What is stored in LocalStorage?** User-created donor profiles and blood request records, in this browser only.
27. **What is stored in SessionStorage?** A small demo session record for navigation and protected-route behavior; no password is stored.
28. **Is this production authentication?** No. Client-side session data can be edited and is not secure. Real authentication needs a backend and secure password handling.
29. **How can you demonstrate the REST API?** Open the browser Network panel and reload. Inspect the JSON response for `GET /api/donors`. Explain how React shows the results, handles a failed response, and ends the loading state.
30. **What is JSON used for?** `JSON.parse()` turns stored text into data; `JSON.stringify()` serializes the changed arrays before saving.

## Arrays, routing, and interactions

31. **How does the awareness gallery render images?** `AWARENESS_IMAGES` holds each image path, alt description, and caption; `HomePage` maps the entries into `AwarenessImage` components.
32. **Where is `filter()` used?** The donor finder combines name, city, blood group, and availability predicates; request filters combine group, city, and urgency.
33. **Where is `reduce()` used?** Dashboard group counts are accumulated from the donor records before chart rows render.
34. **Where is `forEach()` used?** `countDistinctCities()` walks donor records to build a normalized unique city set for live statistics.
35. **Where is `sort()` used?** The directory sorts matching profiles by name, city, or blood group; the dashboard orders recent profiles by creation date.
36. **How does pagination work?** The filtered list is divided into pages with `slice()` using a fixed page size and current page state.
37. **How does donor detail routing work?** The `/donors/:id` route uses `useParams()` to find the matching profile in shared state.
38. **What does `useNavigate()` do?** Registration navigates to the directory after saving, while authentication returns to the originally requested protected route.
39. **How is the dashboard protected?** `ProtectedRoute` checks the session state and redirects signed-out visitors to `/login` while remembering the requested URL.
40. **How does a blood group tile affect search?** It links to `/donors?bloodGroup=...`; `useSearchParams()` initializes the selected filter.
41. **How does the modal support keyboard users?** It focuses into the dialog, traps Tab navigation, closes on Escape, restores prior focus, and locks background scrolling.
42. **How are errors announced accessibly?** Form errors use `role="alert"`; success messages use status semantics, and the toast exposes success or alert roles.

## Project limitations

43. **Are sample donors verified?** No. Sample records are labelled, and deliberately do not contain invented contact details.
44. **Are real requests delivered to a hospital?** No. Request records stay in LocalStorage and the UI says they have not been sent or fulfilled.
45. **Can another browser see the same records?** No. Shared accounts/devices need a backend database and authorization.
46. **Why not put real donor contact information in the demo?** Browser storage is not secure or access-controlled, so real personal or medical information should not be entered.
47. **What should be added for a production system?** Secure backend authentication, consent and verification, access controls, secure persistence, audit history, and a real hospital/donor communication workflow.

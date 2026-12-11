# InternConnect Elite

A responsive internship registration and management portal built by **Bikesh Sah** for the **Cognifyz IT Solutions Pvt. Ltd. Full Stack Development Internship**, Level 2, Task 3 — Advanced CSS Styling and Responsive Design.

Explore a domain, submit a fictional applicant, receive a confirmation, and inspect the session dashboard. This local educational project demonstrates the registration experience and does not process recruitment applications.

## Run locally

Use Node.js 22 and npm. Development and verification used Node 22.13.1 and npm 10.9.2. From the Task 3 folder run

```sh
npm ci
npm start
```

Open [the local portal](http://127.0.0.1:3000). Stop the server with Ctrl+C. In PowerShell, use `npm.cmd` if script execution is restricted. To choose another port, set `$env:PORT = '3100'` before starting the server. The first install requires access to npm. Bootstrap, its JavaScript bundle, icons and fonts are served locally after installation.

## Objectives and official task mapping

| Official requirement | Implementation | Where to demonstrate it |
| --- | --- | --- |
| Create a complex layout with multiple sections | Landing hero with a live session preview, statistics, six features, domain cards, four-step process, technology stack, FAQ, registration CTA and footer | Home page and its section navigation |
| Experiment with advanced CSS, transitions and animations | Token-based gradients, dotted hero texture, floating decoration, card hover, progress changes, entry animations and animated receipt checkmark | Hover a feature, edit a required field, submit a profile, then emulate reduced motion |
| Use a CSS framework for a consistent responsive interface | Locally installed Bootstrap 5.3 grid, containers, navbar collapse, cards, buttons, alerts, form controls, input groups, progress, accordion, toast, offcanvas and responsive table | Compare the desktop dashboard with a 375px viewport |

## What changed from Task 2

Task 1 introduced the Express form and EJS confirmation. Task 2 supplied the current field definitions, validation, route/controller split, UUID receipts, duplicate detection, in-memory store and regression tests. Its main screen combined an introduction with the form. Navigation and dashboard statistics were limited, and the records view lacked a domain chart.

Task 3 lives in a separate project folder. It reuses the Task 2 backend and adds a dedicated registration view and multi-section home page. The original home form remains available under **Register on this page**. The eight requested domains appear alongside **Data Analytics** to preserve a valid Task 2 choice. All session counts start at zero. Progress on an unsubmitted form stays in the browser. Each stored record represents one completed registration.

## Pages and architecture

| Entry point | Purpose |
| --- | --- |
| `GET /` | Landing page and live session metrics. The original `/#registration` link opens the inline form with JavaScript enabled. |
| `GET /register` | Six-section registration form. Domain cards preselect a listed option through the query string. |
| `POST /submit` | Validate the URL-encoded form. Invalid fields return 400 with feedback, duplicate email returns 409, and success redirects with 303. |
| `GET /success/:id` | Server-rendered receipt with a private UUID link. Refreshing it does not resubmit. |
| `GET /registrations` | Session totals, represented domains, latest fictional applicant, storage status, domain counts and scrollable registration records. |

The browser posts HTML form fields to Express. The controller calls the validator, which checks the shared field definitions. The store adds valid submissions, rejects duplicate emails and assigns a UUID plus a public display ID. EJS escapes submitted text when rendering the response. The dashboard uses the display ID so browsing records does not disclose receipt links, contact details or motivation statements. Treat the receipt URL as private because anyone who has it can open it while the server is running.

```text
server.js                    Express configuration and local asset mounts
routes/registrationRoutes.js HTTP routes
controllers/                 Submission, confirmation and dashboard handlers
utils/catalog.js             Domain names, icons, descriptions and technologies
utils/validators.js          Field definitions and validation
storage/registrationStore.js In-memory records and duplicate detection
views/                       Landing, registration, dashboard, receipt and errors
views/partials/              Shared head, navigation, brand, footer and form
public/css/                  Design system and responsive overrides
public/js/                   Theme bootstrap, UI controls and form feedback
tests/                       Validator, HTTP lifecycle, fixture and Chromium tests
package.json                 Dependencies and npm commands
package-lock.json            Reproducible dependency versions
```

## Design and customization

- **Color and typography.** Start with the custom properties at the top of `public/css/style.css`. Indigo (#4F46E5) identifies primary actions, purple (#7C3AED) extends gradients and slate anchors content. Cyan, success, warning and error tokens are available for semantic accents. Inter falls back to system fonts. The preview uses a monospace face for session details.
- **Responsive layout.** A single column is the starting point. The form grid expands at 576px, the hero and registration sidebar split at 768px, and dashboard/navigation controls switch at 1200px. Grid's `minmax(0,1fr)` lets content shrink. The table has its own horizontal scroll region. Bootstrap rows and columns organize feature cards, and Flexbox handles actions and navigation.
- **Surface and motion.** The hero layers gradients with a pseudo-element dot pattern. The brand mark uses `aspect-ratio`, the container uses `calc()`, and `clamp()` scales spacing and headlines between readable limits. The sticky header has a solid background fallback for backdrop filtering. Keyframes draw attention to the receipt, progress and section entries. The reduced-motion rule disables animation, transitions and smooth scrolling.
- **Themes.** `theme.js` runs before the styles load. It reads the system preference on first use and applies Bootstrap's color mode. The toggle saves only the theme in localStorage. Theme controls in the header and dashboard stay in sync.
- **Registration.** The partial renders the same field metadata used by the server. Required-group progress counts a group only when its value passes the browser checks. Optional fields do not change the denominator. Try an invalid email, change the selected domain, select skills and watch the motivation counter. Feedback uses associated messages and submission focuses the first invalid control.
- **Domain chart.** Each row shows its count, and the bar width equals that count divided by all completed registrations. An empty dashboard renders guidance before any division occurs. Register two fictional applicants in different domains to see two equal bars.
- **A small design exercise.** Change the hero grid column ratio in `responsive.css`, then compare 768px and 1440px. Change the primary token and check focus and hover states in both modes. To add a domain, edit the catalog once and verify the card, dropdown, server validation and chart together.

## Testing

```sh
npm test
npm run test:browser
```

The first command starts isolated app processes and exercises the Node test suite. The second launches headless Chrome with a temporary profile and a fresh server. It defaults to the standard Windows Chrome path. Elsewhere set `CHROME_PATH` to a Chromium or Chrome executable. Run the browser check from an environment allowed to launch local processes.

### Results from the development run

**35 backend checks passed, 0 failed, 0 skipped.** The browser script also exited successfully. It uses the Chrome DevTools Protocol to interact with the rendered pages.

| Area | Executed check and result |
| --- | --- |
| Client and server validation | Passed. Blank client submission focused the name field. Server tests covered required values, formats, allowed options, malformed and oversized bodies, and boundary values. |
| Successful, invalid and duplicate registrations | Passed. Valid posts produced a receipt, invalid input retained safe values, duplicate email was rejected, and client submissions worked with JavaScript enabled and disabled. |
| Storage and privacy | Passed. Restart cleared the store and invalidated the receipt. Refresh did not add another record. The dashboard omitted email and receipt UUID. |
| Layout and overflow | Passed at 320, 375, 425, 576, 768, 992, 1200, 1440 and 1920px for home, form, receipt, empty dashboard and populated dashboard. The form changed column count and the populated table scrolled within its region at 320px. |
| Navigation and links | Passed. Mobile hamburger, offcanvas open/close, accordion expansion, homepage link destinations and fragment IDs were exercised. The keyboard Tab key reached the skip link. |
| Form and dashboard data | Passed. Domain preselection, conditional focus field, completion progress, empty records, populated chart counts and record rows were checked. |
| Theme and motion | Passed. Chrome rendered light mode, restored dark mode after refresh, applied the entrance keyframe and card transition, and suppressed the entrance animation under reduced motion. |
| Browser errors | No uncaught JavaScript exceptions or console errors were captured during the tested flow. Expected invalid submissions have HTTP error statuses. |

The inherited HTTP test now checks the public ID and verifies that the receipt UUID stays private. The inherited browser test targets the dedicated form and adds Task 3 coverage.

**Manual verification remaining.** Check screen-reader announcements, full keyboard traversal and focus visibility, contrast across interaction states, animation quality, physical touch targets, landscape on a real phone, and Safari/Firefox rendering. Automated geometry checks cannot judge visual comfort.

## Screenshots

Capture your own local session using fictional information. Suggested placeholders for the portfolio submission follow.

| Capture | Placeholder |
| --- | --- |
| Desktop landing page | Add desktop home screenshot |
| Mobile registration | Add form and completion indicator screenshot |
| Dashboard in dark mode | Add populated dashboard screenshot |
| Confirmation | Add receipt screenshot with browser address bar cropped |

## Two-minute demonstration script

| Time | On screen | What to say |
| --- | --- | --- |
| 0:00–0:15 | Home and live preview | “I’m Bikesh Sah. InternConnect Elite is my Cognifyz Level 2 Task 3 project. It demonstrates internship registration using fictional data. The preview reads from the current server session.” |
| 0:15–0:30 | Features, domain cards and FAQ | “I used Bootstrap columns for features and CSS Grid for domains. Each category opens the same registration form with the selected domain already filled in.” |
| 0:30–0:55 | Pre-filled fictional form with one required field empty | “The browser highlights missing information. When I complete this field, the progress bar updates. Express checks the values again and rejects duplicate emails.” |
| 0:55–1:12 | Submit and show confirmation | “The server stores the profile in memory and redirects to this EJS receipt. Refreshing this page leaves the registration count unchanged.” |
| 1:12–1:32 | Dashboard and domain chart | “The table shows a public registration ID. The chart uses actual counts from the store. Restarting the server clears these demonstration records.” |
| 1:32–1:48 | Narrow viewport, offcanvas menu and theme switch | “At mobile widths the sidebar becomes a Bootstrap offcanvas menu. The table scrolls inside its card. My theme choice persists when I refresh.” |
| 1:48–2:00 | CSS tokens, reduced-motion rule and test output | “Shared variables control the palette. The reduced-motion setting disables decorative movement. I verified the backend and exercised nine widths in Chrome.” |

Before recording, start a fresh server, prepare a fictional profile, and keep the form and home page in separate tabs. Avoid recording the private receipt URL.

## GitHub upload

From this Task 3 folder, create an empty repository in your own GitHub account. Choose the visibility you want and copy its remote URL. Review staged files before committing. Run these commands only inside the Task 3 project folder.

```sh
git init -b main
git add .
git status --short
git commit -m "Build responsive InternConnect Elite Task 3 portal"
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

Replace `YOUR_REPOSITORY_URL` with your actual URL. Include the lockfile. The supplied ignore file excludes installed dependencies, logs and local environment files.

## ZIP submission

After committing the reviewed project, create the submission from tracked files.

```sh
git archive --format=zip --prefix=InternConnect-Elite/ --output=../InternConnect-Elite-Task-3.zip HEAD
```

Extract the ZIP to a fresh folder. Inside its project directory run `npm ci`, `npm test` and `npm start`. Check the home page and register one fictional applicant before submission.

## Limitations and learning outcomes

The server binds to loopback. Records last for one process, and the dashboard is a shared view of fictional applicants in that session. There are no accounts, persistent database or employer connections. Use fictional details only. The app requires npm packages to be installed locally before first launch.

This task demonstrates how to give an existing server-rendered workflow a new information hierarchy while keeping its validation contract, adapt a desktop dashboard to a phone, and support theme and motion preferences through shared CSS. Future work could include cross-browser visual regression checks and usability testing with keyboard and screen-reader users.

**Author** — Bikesh Sah

# CV Automation: Frontend

Next.js web application of the CV automation platform. It has two parts:

- **Applicant form** (`/`): an applicant chooses a job, submits their CV and sees what the system read from it.
- **Company admin** (`/admin`): the company publishes jobs, edits them and reads the ranked applicants after a job ends.

All data comes from the Flask backend, `job_cv_automation_server`.

## Technologies

| Area | Technology | Used for |
|---|---|---|
| Framework | Next.js 15 (App Router, Turbopack in dev) | Pages, server actions, middleware, API proxy |
| UI library | React 19 | Components, `useActionState` for forms |
| Language | TypeScript | Whole project |
| Styling | Tailwind CSS 4 | Dark theme, shared form styles in `src/app/styles/common.css` |
| UI helpers | HeroUI (spinner), Framer Motion | Loading indicator |
| Lint | ESLint (`eslint-config-next`) | `npm run lint` |

There is no database and no state library. The browser talks to Next.js, and Next.js talks to Flask.

## How the system works

```mermaid
flowchart LR
    subgraph Browser
      A[Applicant form /]
      B[Admin pages /admin]
    end
    subgraph Next.js server
      C[/api/* rewrite/]
      D[Server actions and pages<br/>+ middleware]
    end
    E[Flask backend :8000]
    A -->|fetch /api/jobs/open, form post| C --> E
    B --> D -->|X-API-Key| E
```

### Applicant side

1. On load the form fetches the open jobs from `GET /api/jobs/open` and fills the job dropdown. It shows the closing date of the chosen job, and an empty or error message when no job can be loaded.
2. The applicant fills in name, email, phone and a PDF CV. A server action (`src/Actions/ApplicationFormAction.ts`) checks the fields and posts the form to `/api/form_data_handling`.
3. Next.js forwards every `/api/*` request to the Flask server (a rewrite in `next.config.ts`), so the browser only calls its own origin and no CORS setup is needed. The proxy waits up to 120 seconds because reading a CV can be slow.
4. On success the page shows what was extracted: contact details, education, experience with responsibilities, skills, projects and links (`ApplicantResultSection`). If the backend refuses the application, for example because the job has closed, its message is shown.

### Admin side

1. **Sign in.** `/admin/login` asks for one password (`ADMIN_PASSWORD`). A correct password sets an `httpOnly` cookie holding a hash of the password. `src/middleware.ts` redirects every `/admin` page to the login page without that cookie, and each page checks it again (`requireAdmin`).
2. **Jobs list** (`/admin`): every job with its end time, number of applications and status (`Open`, `Ranking in progress`, `Ranked`).
3. **New job and edit** (`/admin/jobs/new`, `/admin/jobs/{id}`): title, description, end date and time, and marking criteria with weights. The form shows the weight total live and the backend's validation messages per field. An open job can be edited until it ends.
4. **Ranking** (`/admin/jobs/{id}` once the job is ranked): applicants from best to least match with the total out of 100. Each row opens to show the mark and the reason for every criterion, plus the applicant's contact, education, experience and projects.
5. **Navigation.** The header links to the jobs list, the new job form, the public application form (new tab) and sign out.

The company API key (`COMPANY_API_KEY`) and the admin password exist only on the Next.js server. Admin pages and server actions call Flask from there, so the browser never receives the key.

The ranking is created by the backend's nightly run (21:00) after a job's end time, so a job shows as `Open` or `Ranking in progress` until then.

## Project structure

```
src/
  app/
    page.tsx                         Applicant page
    components/layout/               Form and result views
    components/ui/                   Small shared UI pieces
    admin/login/                     Admin sign in
    admin/(panel)/                   Admin pages: layout with navigation, jobs list, job form, ranking
    styles/                          Global and shared form styles
  Actions/                           Server actions (application form, admin)
  lib/                               Server-only admin helpers, formatting
  types/                             Types of the backend responses
  middleware.ts                      Protects /admin
next.config.ts                       /api proxy to Flask
```

## Run it locally

Requirements: Node.js 20 or newer, and the backend running (see its README).

```powershell
npm install
copy .env.local.example .env.local   # then fill in the values
npm run dev                          # http://localhost:3000
```

| Variable | Purpose |
|---|---|
| `API_SERVER_URL` | Address of the Flask backend. Default `http://127.0.0.1:8000`. Use `127.0.0.1`, not `localhost`, because Flask listens on IPv4 only |
| `COMPANY_API_KEY` | Must be the same value as `COMPANY_API_KEY` in the backend `.env` |
| `ADMIN_PASSWORD` | The password for `/admin`. You choose it. Changing it signs everyone out |

Restart `npm run dev` after changing `.env.local`.

| Address | Page |
|---|---|
| `http://localhost:3000/` | Applicant form |
| `http://localhost:3000/admin` | Admin (jobs list) |
| `http://localhost:3000/admin/jobs/new` | New job |

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | ESLint |

## Notes

- Only PDF CVs are accepted.
- Admin access is a single shared password, with no separate users or roles.
- In production, serve the app over HTTPS and set strong values for `ADMIN_PASSWORD` and `COMPANY_API_KEY`.

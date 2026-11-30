# Car Show 2027 Registration Dashboard

Administration dashboard for AutoVista Events at Sorsogon City Coliseum. The dashboard uses the .NET registration API by default; local sample data can be enabled for offline development.

## Run locally

```sh
npm install
npm run dev
```

Check the production bundle and lint rules with:

```sh
npm run build
npm run lint
```

## Dashboard features

- Summary cards calculate counts and Philippine Peso totals from all sample registrations.
- Participant name search is debounced by 400 ms. Type and status filters reset the current page.
- The registration table shows participant contact information, vehicle plate, registration status, and payment status.
- Pagination offers 5, 10, or 20 rows per page.
- Loading, empty, and retryable error states are included.
- Responsive KPI cards and a horizontally scrollable table support smaller screens.

Sample records and local filter/pagination functions live in `src/api/sample-data.js`.

## Backend API preparation

The frontend calls these confirmed endpoints:

- `GET /api/registrations`
- `GET /api/registrations/summary`

Set `VITE_API_BASE_URL` using `.env.example` as a reference. The API was tested at `http://localhost:5205` against the registration backend on `origin/backend`; it returned paged registration data and summary totals, and allowed the Vite dev-server origin through CORS. The app displays “API Connected” only after both API requests succeed.

Set `VITE_USE_SAMPLE_DATA=true` to use local fixtures instead. Otherwise, API errors are surfaced with a retry action rather than silently replacing live data with fixtures.

## Source layout

- `src/api/` — sample data and API boundary
- `src/components/` — KPI cards, filters, table, badges, and pagination
- `src/hooks/` — debounced search hook
- `src/pages/` — registration dashboard page

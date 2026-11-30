# Car Show 2027 Registration Dashboard

Administration dashboard for AutoVista Events at Sorsogon City Coliseum. The dashboard currently runs on sample data while the backend API contract and port are confirmed.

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

The expected endpoints supplied for this project are:

- `GET /api/registrations`
- `GET /api/registrations/summary`

Set `VITE_API_BASE_URL` using `.env.example` as a reference. The example uses `http://localhost:5205`; confirm the actual port and response shapes with the backend developer before connecting. The app continues to use sample data today. No live API request has been implemented or verified.

## Source layout

- `src/api/` — sample data and API boundary
- `src/components/` — KPI cards, filters, table, badges, and pagination
- `src/hooks/` — debounced search hook
- `src/pages/` — registration dashboard page

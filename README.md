# Medical Report UI

Angular 17 application for creating diagnostic reports, managing the laboratory test catalogue, viewing saved reports, and generating PDFs. This repository contains the UI only; the standalone Spring Boot backend is in the sibling `medical-report-backend` project.

## Local development

- UI: `http://localhost:4200` (`npm start`)
- Backend API: `http://localhost:8080` (run `mvn spring-boot:run` from `medical-report-backend`)
- API base URL: `src/app/api-config.ts`

The backend must be connected to PostgreSQL and allow the UI origin `http://localhost:4200`. See the backend project's README and `docs/` for setup and API contracts. Authentication is not yet integrated into the UI/backend flow.

## Main UI areas

- `src/app/components/report-form`: patient/sample data, recipient, test selection, result entry, and report save.
- `src/app/components/report-list`: saved reports and PDF/print actions.
- `src/app/components/test-management`: laboratory test definitions and reference ranges.
- `src/app/services`: API clients, correlation ID interceptor, and PDF generation.

Install packages with `npm install`, then start with `npm start`. Run unit tests with `npm test` where the configured ChromeHeadless browser is available.

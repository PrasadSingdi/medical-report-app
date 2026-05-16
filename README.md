# Medical Report Application

A comprehensive Angular application for generating and managing medical laboratory reports with PostgreSQL database integration.

## Features

- **Patient Information Management**: Complete patient details with type selection (Mr./Miss/Mrs./Other)
- **Test Management**: Create and manage laboratory tests with reference intervals
- **Report Generation**: Generate professional PDF reports with company branding
- **Database Integration**: PostgreSQL database for persistent data storage
- **CRUD Operations**: Full Create, Read, Update, Delete functionality for reports and tests

## Prerequisites

- Node.js 18+
- PostgreSQL 12+
- Angular CLI 17+

## Database Setup

1. **Create Database**:
   ```sql
   CREATE DATABASE reports;
   ```

2. **Database Connection Details**:
   - Server: medical
   - Database: reports
   - Host: localhost
   - Port: 5432 (default)
   - Username: postgres
   - Password: postgres

## Installation

1. **Clone and Install Dependencies**:
   ```bash
   cd "e:\apex project\medical-report-app"
   npm install
   ```

2. **Start PostgreSQL Service**:
   Make sure PostgreSQL is running on your system.

3. **Start the Application**:
   ```bash
   # Start both frontend and backend simultaneously
   npm run dev

   # Or start them separately:
   # Terminal 1 - Backend API
   npm run server

   # Terminal 2 - Angular Frontend
   npm start
   ```

4. **Access the Application**:
   - Frontend: http://localhost:4200
   - Backend API: http://localhost:3000

## API Endpoints

### Reports
- `GET /api/reports` - Get all reports
- `GET /api/reports/:id` - Get report by ID
- `POST /api/reports` - Create new report
- `PUT /api/reports/:id` - Update report
- `DELETE /api/reports/:id` - Delete report

### Tests
- `GET /api/tests` - Get all tests
- `POST /api/tests` - Create new test
- `PUT /api/tests/:id` - Update test
- `DELETE /api/tests/:id` - Delete test

### Health Check
- `GET /api/health` - API health status

## Database Schema

### medical_reports table
```sql
CREATE TABLE medical_reports (
  id VARCHAR(50) PRIMARY KEY,
  patient_info JSONB NOT NULL,
  tests JSONB NOT NULL,
  comments TEXT,
  created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### laboratory_tests table
```sql
CREATE TABLE laboratory_tests (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  sub_tests JSONB NOT NULL,
  created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Project Structure

```
medical-report-app/
├── server/
│   └── server.js              # Express.js backend API
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── report-form/   # Report creation/editing form
│   │   │   ├── report-list/   # Report listing and management
│   │   │   ├── test-management/ # Test creation and management
│   │   │   └── sidebar/       # Navigation sidebar
│   │   ├── models/
│   │   │   └── report.model.ts # TypeScript interfaces
│   │   ├── services/
│   │   │   ├── report.service.ts     # Data management service
│   │   │   └── pdf-generator.service.ts # PDF generation
│   │   └── app.component.ts   # Main app component
│   ├── index.html
│   ├── main.ts                # Application bootstrap
│   ├── styles.css
├── package.json
├── README.md
└── server/
    └── server.js
```

## Key Features

### Patient Information
- Patient Type: Mr., Miss, Mrs., Other (dropdown)
- Name fields: First Name, Middle Name, Last Name
- Age, Gender, Mobile Number (optional)
- Complete address and contact details

### PDF Generation
- Professional medical report layout
- Company branding (header with logo, footer with contact info)
- Compact patient information display
- Test results with value-based color coding
- Multi-page support for long reports

### Database Integration
- PostgreSQL for persistent storage
- JSONB fields for complex data structures
- Automatic table creation on startup
- Full CRUD operations via REST API

## Development

### Adding New Tests
1. Navigate to "Manage Tests" section
2. Click "Add New Test"
3. Fill in test details and reference intervals
4. Add sub-tests as needed

### Creating Reports
1. Navigate to "Create Report"
2. Fill patient information
3. Select tests to include
4. Add comments (optional)
5. Generate PDF or save to database

### Managing Reports
- View all saved reports
- Edit existing reports
- Download PDF reports
- Print reports
- Delete reports

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Verify connection credentials in `server/server.js`
- Check database exists: `CREATE DATABASE reports;`

### Port Conflicts
- Backend runs on port 3000
- Frontend runs on port 4200
- Change ports in respective configuration files if needed

### Build Issues
```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Angular cache
rm -rf .angular
```

## Technologies Used

- **Frontend**: Angular 17, TypeScript, RxJS
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL
- **PDF Generation**: HTML-to-PDF (Browser native)
- **Styling**: CSS3, Grid, Flexbox

## License

This project is for educational and medical laboratory management purposes.

1. **Install Dependencies**
   ```bash
   cd "e:\apex project\medical-report-app"
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```
   The application will be available at `http://localhost:4200`

3. **Build for Production**
   ```bash
   npm run build
   ```
   Output will be in the `dist/medical-report-app` folder.

## Usage Guide

### Creating Reports

1. Navigate to **"Create Report"** from the sidebar
2. Fill in **Patient Information**:
   - Patient Name (required)
   - Age (required)
   - Gender (dropdown)
   - Vial ID (auto-generated, can regenerate)
   - Request Number (auto-generated, can regenerate)
   - Sample Type (dropdown)
   - Client Name & Code (dropdown)
   - Dates (collected, registered, reported)

3. **Select Tests**:
   - Choose tests from "Available Tests" section
   - Tests will appear in "Selected Tests" section
   - Enter observed values for each test parameter

4. **Export Report**:
   - **Save** - Stores report in application memory
   - **Download PDF** - Generates and downloads PDF file
   - **Print** - Sends to printer

### Managing Tests

1. Navigate to **"Manage Tests"** from the sidebar
2. **Create New Test**:
   - Click "+ New Test"
   - Enter test name and category (e.g., "Complete Blood Picture", "HAEMATOLOGY")
   - Click "Create"

3. **Add Sub-Tests**:
   - Select a test from the list
   - Click "+ Add Sub-Test"
   - Fill in sub-test details:
     - Name (e.g., "HAEMOGLOBIN")
     - Method (e.g., "Photometry")
     - Unit (e.g., "gm%")
     - Biological Reference Interval (min, max, unit)

4. **Manage Sub-Tests**:
   - Edit or delete existing sub-tests
   - Reference intervals are stored for report generation

### Viewing Reports

1. Navigate to **"View Reports"** from the sidebar
2. See all created reports in a table
3. For each report:
   - **Download PDF** - Download as PDF file
   - **Print** - Send to printer
   - **Delete** - Remove from archive

## Data Model

### Patient Information
- Name, Age, Gender
- Vial ID (unique, auto-generated)
- Request Number (unique, auto-generated)
- Doctor reference, Sample type
- Client information (name, code)
- Dates (collected, registered, reported)

### Tests & Sub-Tests
- **Test**: Main category (e.g., "Complete Blood Picture")
- **Sub-Test**: Individual parameters with:
  - Name
  - Method of testing
  - Unit of measurement
  - Biological reference intervals

### Reports
- Patient information
- Selected tests with observed values
- Creation date
- Unique report ID

## PDF Report Format

Generated PDF includes:
- Patient information header
- Test results table with:
  - Test category and name
  - Sub-test names and methods
  - Observed values (entered by user)
  - Units
  - Biological reference intervals
- Signature section for laboratory personnel

## Technologies Used

- **Angular 17** - Frontend framework
- **TypeScript** - Programming language
- **pdfmake** - PDF generation library
- **RxJS** - Reactive programming
- **CSS3** - Styling

## Default Test Data

The application comes pre-loaded with a "Complete Blood Picture (CBP)" test under "HAEMATOLOGY" category with sub-tests including:
- Haemoglobin
- RBC Count
- WBC Count
- Platelet Count
- PCV, MCV, MCH, MCHC

You can modify, add, or remove tests via the "Manage Tests" section.

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 15+
- Edge 90+

## Notes

- All data is stored in browser memory (not persisted on refresh)
- For production, integrate with a backend database
- PDF generation requires patient information and at least one test
- Dates can be set to past or future dates

## Future Enhancements

- Backend integration for persistent storage
- Database connectivity
- Multi-user support
- Advanced report filtering and search
- Report templates/presets
- Digital signatures
- Automatic report numbering system
- Email report functionality
- Multiple language support

## License

This project is open-source and available for private use.

## Support

For issues or feature requests, please create an issue in the project repository.

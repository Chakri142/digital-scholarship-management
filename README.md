# Digital Scholarship Management System (ScholarSetu)

> **Case Study 4 – UN Sustainable Development Goal 4: Quality Education**  
> *Centralized, transparent, paperless platform for scholarship discovery, institutional document verification, government sanctioning, and Direct Benefit Transfer (DBT) fund disbursement.*

---

## 1. Project Description

**Digital Scholarship Management System is a web-based platform designed to digitize and streamline the scholarship application, verification, approval and disbursement process. The system provides a centralized interface for students to discover scholarships and track applications, educational institutions to verify student information and documents, and government authorities to review applications, approve scholarships and monitor disbursement.**

---

## 2. Problem Statement & Case Study Context

Government and philanthropic scholarships exist to support economically disadvantaged and meritorious students. However, traditional manual scholarship processing suffers from:
1. **Application Tracking Blindspots**: Students struggle to track whether applications are received, under scrutiny, or delayed.
2. **Institutional Verification Bottlenecks**: Colleges struggle to manually verify physical income certificates, marksheets, and attendance records.
3. **Government Disbursal Delays**: Authorities experience manual delays in validating quotas and releasing sanction funds, leading to mid-semester dropouts.

### Alignment with SDG 4 (Quality Education)
ScholarSetu removes socioeconomic friction and educational inequity by automating eligibility checks, providing instant digital audit trails, and routing verified funds directly via **Direct Benefit Transfer (DBT)** to students' Aadhaar-linked accounts.

---

## 3. Key Features

- **Centralized Scholarship Discovery**: Multi-faceted filtering by State, Scheme Category, Income Limit, Education Level, and Gender.
- **5-Step Application Wizard**: Step-by-step guided application with live validation, client-side integrity checks, and document attachment previews.
- **Interactive Visual Status Tracker**: 5-stage timeline tracker (`SCH-2026-XXXX`) showing live progress across Student, Institution, and Ministry with timestamps and remarks.
- **Institutional Verification Desk**: Side-by-side student profile inspection, document validity checks, reason-based rejections, and direct Ministry forwarding.
- **Government Sanction & DBT Module**: Executive oversight, sanction order generation (`MOE/2026/SANCT-XXXX`), and simulated batch PFMS direct credit transfer.
- **Live State Persistence**: Full interactive state management in `localStorage` — refreshed browsers maintain all applicant submissions, review decisions, and disbursements.
- **Visual Analytics**: Dynamic interactive charts powered by **Chart.js** displaying monthly application velocity, fund allocation, and demographic breakdowns.

---

## 4. User Roles & Demo Credentials

The prototype includes pre-configured demo credentials with one-click autofill on the login screen:

| Role | Demo Email | Demo Password | Default Landing Page | Key Capabilities |
| :--- | :--- | :--- | :--- | :--- |
| **Student / Applicant** | `student@demo.com` | `Student@123` | `pages/student-dashboard.html` | Discover schemes, apply via 5-step wizard, track status, manage certificates |
| **Educational Institution** | `institution@demo.com` | `Institution@123` | `pages/institution-dashboard.html` | Verify enrollment, inspect marksheets & income certs, approve or reject |
| **Government Authority** | `authority@demo.com` | `Authority@123` | `pages/authority-dashboard.html` | Grant sanctions, manage scholarship schemes, release DBT funds, export reports |

---

## 5. Technology Stack

- **Structure**: HTML5 (Semantic elements, accessible WCAG AA standards)
- **Styling**: Vanilla CSS3 (Custom design system variables, glassmorphism, responsive grid & flexbox, print stylesheets)
- **Logic & State**: Vanilla JavaScript (Modular ES6 architecture, `localStorage` mock database engine)
- **Icons**: Font Awesome 6.4 (CDN)
- **Charts**: Chart.js (CDN)
- **Typography**: Google Fonts (*Outfit* & *Inter*)

---

## 6. Project Architecture & File Structure

```text
slot-a-co-3-at-3/
│
├── index.html                           # Public Portal Landing Page & Quick Tracker
│
├── pages/
│   ├── login.html                       # Multi-Role Login with 1-Click Demo Fill
│   ├── register.html                    # Student Registration & Password Strength Meter
│   ├── scholarships.html                # Searchable & Filterable Scholarship Catalog
│   ├── scholarship-details.html         # Scheme Guidelines, Criteria & Apply Trigger
│   ├── student-dashboard.html           # Student Portal Metrics, Charts & Recent Apps
│   ├── application.html                 # 5-Step Dynamic Application Wizard
│   ├── application-status.html          # Interactive Visual Status Timeline Tracker
│   ├── documents.html                   # Student Document Vault & Re-upload Desk
│   ├── notifications.html               # Notification Center with Filter Tabs
│   ├── profile.html                     # Student Profile Management
│   ├── institution-dashboard.html       # Institution Verification Queue & Metrics
│   ├── institution-review.html          # Deep Document & Identity Verification Screen
│   ├── authority-dashboard.html         # Ministry Oversight Analytics & Pipeline
│   ├── authority-review.html            # Final Sanction Review & Letter Generation
│   ├── manage-scholarships.html         # Scholarship Scheme CRUD Management
│   ├── disbursement.html                # PFMS Direct Benefit Transfer (DBT) Module
│   └── reports.html                     # Analytics Dashboard & CSV Report Exporter
│
├── css/
│   ├── style.css                        # Design System, Tokens, Typography, Modals, Toasts
│   ├── dashboard.css                    # Sidebar Layout, Metric Cards, Charts, Tables, Stepper
│   └── responsive.css                   # Mobile Drawer, Breakpoints & Print Stylesheet
│
├── js/
│   ├── demo-data.js                     # Seed Database (Scholarships, Apps, Users, DBT)
│   ├── app.js                           # Toast System, Modals, Formatters, Session Manager
│   ├── auth.js                          # Auth Engine, Role Redirection & Password Meter
│   ├── scholarships.js                  # Search, Multi-Filter & Catalog Renderer
│   ├── applications.js                  # 5-Step Application Wizard & Timeline Engine
│   ├── student.js                       # Student Dashboard Controller & Charts
│   ├── institution.js                   # Verification Workflow & Decision Controller
│   ├── authority.js                     # Ministry Sanctions, Scheme CRUD, DBT & Reports
│   └── notifications.js                 # Notification Dispatcher & Badge Service
│
├── assets/
│   ├── logos/                           # National Emblem & ScholarSetu Branding SVGs
│   └── icons/                           # SDG 4 Quality Education Badge SVG
│
├── README.md                            # Complete Project Documentation
└── .gitignore                           # Git hygiene rules
```

---

## 7. How to Run Locally

### Option 1: Direct Browser Launch
1. Open the project root folder.
2. Double click `index.html` (or right click & select "Open with Chrome / Edge / Firefox").
3. The entire application, navigation, filtering, forms, and cross-role simulation run client-side.

### Option 2: Using a Local HTTP Server (Optional)
If you prefer running via a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node / npx
npx serve .
```
Then visit `http://localhost:8000` in your web browser.

---

## 8. Interactive End-to-End Simulation Flow

You can experience the complete scholarship lifecycle across the 3 roles:

```text
1. [STUDENT]
   Browse Scholarships (scholarships.html) 
   → Fill 5-Step Wizard (application.html) 
   → Submit (Generates SCH-2026-XXXX)

2. [INSTITUTION]
   Login as institution@demo.com 
   → Open Queue (institution-dashboard.html) 
   → Inspect Documents & Click "Verify & Forward" (institution-review.html)

3. [MINISTRY AUTHORITY]
   Login as authority@demo.com 
   → Open Ministry Review (authority-review.html) 
   → Approve Sanction Order 
   → Open DBT Module (disbursement.html) & Click "Release & Disburse Batch"

4. [STUDENT RETURN]
   Re-open Application Tracker (application-status.html?id=SCH-2026-XXXX) 
   → Observe Step 5 "Disbursed" with UTR Transaction Reference!
```

---

## 9. Future Backend Roadmap

The frontend is architected with clean domain separation so that replacing `localStorage` with REST API endpoints is straightforward:

```text
┌─────────────────────────┐
│     Frontend UI         │
│  (HTML5 / CSS3 / JS)    │
└────────────┬────────────┘
             │ JSON REST Calls / JWT
┌────────────▼────────────┐
│   Node.js / Express API │
└────────────┬────────────┘
             │
┌────────────▼────────────┐
│ PostgreSQL / MongoDB DB │
└─────────────────────────┘
```

- **Authentication**: JWT & OAuth 2.0 with Aadhaar e-KYC integration.
- **Document Storage**: AWS S3 / DigiLocker integration for tamper-proof credentials.
- **Banking Rails**: Webhook integration with National Payments Corporation of India (NPCI) & PFMS.

---

## 10. Security Note

> [!NOTE]
> **Academic Prototype Note**: Authentication and data persistence in this first version are simulated using client-side JavaScript and browser `localStorage` for ease of demonstration and evaluation. A production deployment requires secure server-side authentication, authorization, encryption at rest, input sanitization, and database security.

---

## 11. Academic Evaluation & Code Standards

This repository adheres to standard Software Engineering principles:
- **Clean Architecture & Separation of Concerns**: Logic is compartmentalized into dedicated JS modules (`auth.js`, `scholarships.js`, `applications.js`, `student.js`, `institution.js`, `authority.js`).
- **Design Tokens**: Standardized CSS variables for harmonious government + modern ed-tech aesthetics.
- **Accessibility & Responsiveness**: Mobile-friendly navigation drawer, collapsible sidebar, touch-optimized tap targets, and WCAG AA contrast compliance.
- **Maintainability**: Semantic HTML, clear naming conventions, and no bloated monolithic files.

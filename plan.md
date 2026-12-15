Blood-Bank — Project Development Plan
1. Project Overview
Project Name: Blood-Bank

Main Heading: Welcome to Blood Group — We Care About Your Family ❤️

Tagline: Donate Blood, Save Lives. Connect Donors, Build Hope.

Project Objective:

Build a modern, dynamic, responsive blood donor directory where users can register themselves by providing their blood group and contact information.

Other visitors can search and view basic donor information, while only authenticated administrators can access private donor details.

The website will also provide educational information about blood donation, common diseases, their symptoms, prevention, and treatment options.

Core Goals
Create a platform for blood donor registration.
Make blood group searches simple and accessible.
Protect donor contact information and addresses.
Provide an admin dashboard for managing donor records.
Educate users about blood donation and health awareness.
Build an attractive, animated, 3D-inspired user interface.
2. Technology Stack
Recommended technologies:


Layer	Technology
Frontend	Next.js
Programming Language	TypeScript
Styling	Tailwind CSS
Animations	Framer Motion
3D Effects	Three.js / React Three Fiber
Icons	Lucide React
Backend	Next.js API Routes
Database	PostgreSQL
ORM	Prisma
Authentication	Auth.js
Form Validation	Zod
Deployment	Vercel
Database Hosting	Supabase / Neon
The application should use a modular architecture so additional functionality can be added later.

3. Website Design and User Experience
Design Theme
Create a premium healthcare-inspired interface.

Color palette:

Primary: Deep Red (#C62828)
Secondary: Dark Red (#8E0000)
Background: White (#FFFFFF)
Accent: Soft Pink (#FFE5E5)
Text: Dark Charcoal (#252525)
Highlight: Light Red (#FF5252)
Visual Design
Use:

Glassmorphism cards.
Soft shadows and glowing effects.
Smooth scrolling.
Animated buttons.
3D blood drop illustrations.
Floating medical icons.
Gradient backgrounds.
Attractive background images related to blood donation and healthcare.
Smooth page transitions.
Animated statistics counters.
Responsive navigation.
Homepage Hero Section
Main heading:

"Welcome to Blood Group — We Care About Your Family"

Supporting text:

"Every drop counts. Connect with blood donors, help people in emergencies, and become someone's reason to smile."

CTA buttons:

Become a Donor
Find Blood Donors
Learn More
Hero visual:

A large animated 3D blood drop with floating medical elements and a healthcare-inspired background.

Homepage Sections
Hero section.
Website statistics.
Search blood donors.
Why Donate Blood?
How It Works.
Featured blood groups.
Blood donation awareness.
Latest health blogs.
About Blood-Bank.
Contact section.
Footer.
4. User Registration System
Create a donor registration page.

Registration Fields

Field	Type
Full Name	Text
Blood Group	Dropdown
Mobile Number	Phone
Alternate Mobile Number	Phone
Email Address	Email
Address	Textarea
City	Text
State	Dropdown
Pincode	Text
Date of Birth	Date
Consent	Checkbox
Blood Group Options
A+
A-
B+
B-
AB+
AB-
O+
O-
Registration Features
Form validation.
Mobile number validation.
Email validation.
Duplicate registration checks.
Success and error notifications.
Loading animations.
Secure database submission.
Consent before saving personal information.
Registration Flow
User opens the registration page.
User enters personal and blood group information.
The system validates the submitted information.
User submits the form.
Backend stores the information securely.
Admin can review the submitted record.
Approved donor information becomes visible in the public directory.
5. Public Donor Directory
This is one of the most important features.

Normal visitors must only be able to see the following information:


Information	Public Access
Donor Name	Yes
Blood Group	Yes
State	Yes
Mobile Number	No
Alternate Number	No
Email	No
Full Address	No
City	No
Pincode	No
Donor Directory Features
Display donor cards.
Search by donor name.
Filter by blood group.
Filter by state.
Responsive card layout.
Pagination.
Sorting options.
Example Donor Card
Rahul Sharma

<escape>🩸</escape> Blood Group: O+

<escape>📍</escape> State: Maharashtra

Private contact details must never appear in public HTML, API responses, browser state, or network payloads.

6. Admin Authentication
Create a separate admin login page.

Admin URL: /admin/login

Admin Login Fields
Email Address
Password
Security Features
Secure password hashing.
Server-side authentication.
Role-based authorization.
Session management.
Login rate limiting.
Secure cookies.
Logout functionality.
Protection against unauthorized access.
Only administrators with the appropriate permissions can access the dashboard.

Public users must not be able to register themselves as administrators.

7. Admin Dashboard
Admin URL: /admin/dashboard

Create a modern dashboard with analytics cards, charts, tables, and filters.

Dashboard Statistics
Total Registered Donors.
Total A+ Donors.
Total A- Donors.
Total B+ Donors.
Total B- Donors.
Total AB+ Donors.
Total AB- Donors.
Total O+ Donors.
Total O- Donors.
Total Pending Registrations.
Donor Management
Admin should be able to:

View all donor records.
View complete personal information.
Add new donors.
Edit donor information.
Delete donor records.
Approve or reject registrations.
Search by name.
Filter by blood group.
Filter by state.
Filter by city.
Search by mobile number.
Filter by registration date.
Export donor records to CSV.
Admin Donor Table

Name	Blood Group	State	Mobile	Status	Action
Rahul	O+	Maharashtra	Private	Approved	View
Priya	B+	Delhi	Private	Pending	View
Amit	AB+	Gujarat	Private	Approved	View
When the admin clicks View, a detailed donor profile should open containing all authorized information.

Admin Analytics
Use interactive charts to display:

Donors by blood group.
Donors by state.
Monthly registrations.
Registration approval statistics.
8. About Page
Create an attractive About Us page.

Suggested Content
Who We Are

Blood-Bank is a blood donor connection platform designed to make finding blood donors easier and more accessible.

Our Mission

Our mission is to connect people who need blood with people willing to donate blood.

Our Vision

A world where no patient struggles to find a blood donor because of a lack of connections or awareness.

Additional Sections
Our Mission.
Our Vision.
Why Blood Donation Matters.
How Our Platform Works.
Our Commitment to Privacy.
Community Impact.
9. Health and Medical Blog Section
Create a dedicated blog section to educate visitors about diseases, health awareness, blood donation, prevention, and treatment.

Blog Categories
Blood Disorders.
Blood Donation Awareness.
Common Diseases.
Health and Nutrition.
First Aid and Emergency Awareness.
Disease Prevention.
Suggested Blog Topics

Blog Title	Category
Understanding Anemia	Blood Disorders
What Is Thalassemia?	Blood Disorders
Understanding Leukemia	Blood Disorders
What Causes Low Hemoglobin?	Health
Importance of Blood Donation	Awareness
Understanding Sickle Cell Disease	Blood Disorders
How to Maintain Healthy Hemoglobin Levels	Nutrition
Understanding Blood Groups	Education
Myths and Facts About Blood Donation	Awareness
Importance of Regular Health Checkups	Prevention
Blog Page Features
Blog listing cards.
Featured blog section.
Category filters.
Search functionality.
Blog detail pages.
Related articles.
Attractive medical illustrations.
Reading time.
Publication date.
Medical Content Guidelines
Use medically reliable sources.
Include symptoms, causes, prevention, diagnosis, and treatment information.
Explain when medical consultation is necessary.
Have medical content reviewed by qualified healthcare professionals.
Clearly mention that blog articles are educational and not a substitute for professional medical advice.
10. Database Design
Recommended database: PostgreSQL.

Table 1: Donors

Column	Type
id	UUID
fullName	VARCHAR
bloodGroup	ENUM
mobileNumber	VARCHAR
alternateNumber	VARCHAR
email	VARCHAR
address	TEXT
city	VARCHAR
state	VARCHAR
pincode	VARCHAR
dateOfBirth	DATE
consent	BOOLEAN
status	ENUM
createdAt	TIMESTAMP
updatedAt	TIMESTAMP
Table 2: Admins

Column	Type
id	UUID
name	VARCHAR
email	VARCHAR
passwordHash	VARCHAR
role	VARCHAR
createdAt	TIMESTAMP
Table 3: Blogs

Column	Type
id	UUID
title	VARCHAR
slug	VARCHAR
description	TEXT
content	TEXT
category	VARCHAR
image	VARCHAR
authorId	UUID
published	BOOLEAN
createdAt	TIMESTAMP
Table 4: Audit Logs

Column	Type
id	UUID
adminId	UUID
action	VARCHAR
recordId	UUID
createdAt	TIMESTAMP
Audit logs should record important administrative activities without unnecessarily copying sensitive personal information.

11. Security and Privacy
Security is a critical part of this project because donor information contains sensitive personal data.

Required Security Measures
Encrypt sensitive information at rest.
Use HTTPS.
Hash passwords using a secure password hashing algorithm.
Implement server-side role-based access control.
Protect admin API endpoints.
Validate all incoming requests.
Prevent SQL injection.
Protect against XSS and CSRF.
Apply rate limiting.
Secure session cookies.
Implement database backups.
Maintain audit logs.
Restrict access to sensitive donor information.
Implement account recovery securely.
Most Important Rule
Public API:

GET /api/donors

Must return only:

Donor name.
Blood group.
State.
Admin API:

GET /api/admin/donors

Can return complete donor records after verifying administrator authentication and permissions.

Never rely on frontend hiding to protect private data. Enforce access restrictions at the backend and database level.

Also provide donor consent, data correction, deletion, and retention controls in accordance with applicable privacy laws.

12. Suggested Project Folder Structure

text
blood-bank/
│
├── public/
│   ├── images/
│   ├── backgrounds/
│   ├── illustrations/
│   └── models/
│
├── prisma/
│   └── schema.prisma
│
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── about/
│   │   ├── register/
│   │   ├── donors/
│   │   ├── blogs/
│   │   ├── contact/
│   │   ├── admin/
│   │   │   ├── login/
│   │   │   └── dashboard/
│   │   └── api/
│   │
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── DonorCard.tsx
│   │   ├── DonorForm.tsx
│   │   ├── BlogCard.tsx
│   │   ├── AnimatedBackground.tsx
│   │   └── ThreeDModel.tsx
│   │
│   ├── lib/
│   │   ├── prisma.ts
│   │   ├── auth.ts
│   │   ├── validation.ts
│   │   └── permissions.ts
│   │
│   ├── services/
│   │   ├── donorService.ts
│   │   ├── adminService.ts
│   │   └── blogService.ts
│   │
│   └── types/
│
├── .env
├── .env.example
├── package.json
├── README.md
└── plan.md
13. Development Phases
Phase 1: Project Setup
Initialize Next.js.
Configure TypeScript.
Install Tailwind CSS.
Configure Prisma.
Connect PostgreSQL.
Set up the folder structure.
Phase 2: Frontend Development
Develop homepage.
Create navigation and footer.
Build About page.
Create registration page.
Create public donor directory.
Build blog pages.
Make the interface responsive.
Phase 3: Animations and 3D
Add Framer Motion.
Create 3D blood drop visual.
Add floating animations.
Add scroll-based animations.
Add animated counters.
Implement smooth transitions.
Optimize 3D assets for mobile performance.
Phase 4: Backend Development
Create database models.
Implement donor registration API.
Implement validation.
Implement public donor API.
Implement admin donor API.
Implement blog APIs.
Phase 5: Admin Dashboard
Build admin login.
Implement authentication.
Create dashboard statistics.
Create donor management table.
Implement search and filters.
Add donor approval functionality.
Implement editing and deletion.
Add CSV export.
Phase 6: Security
Implement role-based authorization.
Protect private donor fields.
Configure secure cookies.
Add rate limiting.
Configure data encryption.
Implement audit logs.
Test unauthorized access attempts.
Phase 7: Testing
Test donor registration.
Test duplicate records.
Test admin login.
Test admin permissions.
Test public information visibility.
Test all filters.
Test responsive layouts.
Test mobile performance.
Test accessibility.
Phase 8: Deployment
Deploy frontend and backend on Vercel.
Host PostgreSQL database.
Configure environment variables.
Configure production domain.
Enable HTTPS.
Configure backups.
Perform final production testing.
14. Future Enhancements
After the first version is complete, consider adding:

OTP-based mobile verification.
Email verification.
Donor availability status.
Blood donation request system.
Emergency blood request notifications.
Email and SMS notifications.
WhatsApp integration.
Donor location-based discovery.
Maps integration with donor consent.
Donation history.
Blood donation eligibility information.
Multi-admin roles.
Advanced analytics.
Multilingual support.
Any emergency matching feature should clearly explain that the directory does not guarantee donor availability or replace hospitals and licensed blood banks.

15. Final Acceptance Criteria
The project will be considered complete when:

The Blood-Bank homepage is attractive and responsive.
The heading and branding are implemented.
Users can register with all required fields.
Blood groups are correctly categorized.
Public users can view donor names, blood groups, and states only.
Public users cannot access private donor information through APIs.
Admin can securely log in.
Admin can view complete donor information.
Admin can add, edit, approve, and delete donor records.
Admin can filter donors by blood group, city, and state.
Admin can export records.
About page is completed.
Health blog section is completed.
3D visuals and animations are implemented.
Website works on mobile, tablet, and desktop.
Security and privacy tests pass.
Website is successfully deployed.
16. Final Project Vision
Blood-Bank should not look like an ordinary registration website.

It should feel like a modern healthcare platform with:

Premium 3D visuals.
Beautiful animations.
Clean healthcare-inspired design.
Simple donor registration.
Easy blood group discovery.
Secure administrator dashboard.
Educational health content.
Strong privacy protection.
Final Tagline:

"Your One Registration Can Become Someone's Second Chance at Life."

**Blood-Bank — We Care About Your Family. ❤️"

Recommended implementation order
I recommend building this in three major milestones:

MVP: Homepage, registration, database, public donor directory, and secure admin login.

Advanced dashboard: Donor filters, analytics, approval system, editing, and CSV export.

Premium experience: 3D animations, health blogs, advanced visuals, and deployment.

One important recommendation: Do not make donor contact information publicly accessible, even temporarily. The backend should enforce the privacy rules from the very first version.

## Implementation Progress

Last updated: 2026-12-14

- [x] Initialize Next.js, TypeScript, Tailwind CSS, and project dependencies.
- [x] Create the responsive Blood-Bank homepage and navigation.
- [x] Create the public donor directory and search/filter interface.
- [x] Implement `/api/donors` with public-only name, blood group, and state fields.
- [x] Create the donor registration form and Zod validation API.
- [x] Add Prisma PostgreSQL models for donors, admins, blogs, and audit logs.
- [x] Create protected admin API authorization with `x-admin-api-key`.
- [x] Create admin login and dashboard interface shells.
- [x] Create About, Contact, and Health Blog pages.
- [x] Restrict the project to Uttarakhand and add Uttarakhand city filters and registration fields.
- [x] Replace public sample donor records with Uttarakhand cities.
- [x] Add a persistent dark/light mode toggle in the navigation.
- [x] Add highlighted emergency blood-contact information with two Uttarakhand contacts.
- [x] Add six health blog articles with dedicated tips and medical guidance pages.
- [x] Add a community story and blog submission section to the health blog.
- [x] Add 3D-style hover and blood-drop animations with responsive dark-mode styling.
- [x] Connect MongoDB using `Mongo_URI` for donor registrations and service reviews.
- [x] Create and seed the dummy admin account `admin` with a securely hashed password.
- [x] Add admin login, secured session cookies, and forgot-password guidance.
- [x] Add date picker support and native month/year calendar selection for date of birth.
- [x] Make the Find Blood Donors CTA visible in dark mode.
- [x] Add Hindi titles, descriptions, and practical tips to health articles.
- [x] Add a service review and rating comment box.
- [x] Fix donor registration submission validation and show field-level error details.
- [x] Add an admin Donors view with name/mobile/email search, blood-group, city, and status filters.
- [x] Add full authorized donor detail dialogs for mobile, email, address, DOB, consent, and status.
- [x] Add a mobile slide-in sidebar navigation for public pages.
- [x] Add a mobile slide-in sidebar navigation for the admin dashboard.
- [x] Add responsive layouts for mobile, tablet, desktop, short screens, and wide screens.
- [x] Make dashboard tables horizontally scrollable and donor details fit on narrow screens.
- [x] Add Approve and Reject actions for pending donor registrations.
- [x] Add fixed `+91` prefixes to mobile and alternate-mobile donor fields.
- [ ] Implement persistent donor editing and deletion workflows.
- [ ] Add secure CSV export for authorized admin users.
- [x] Fix the `/blogs` instant-navigation validation issue for interactive client sections.
- [x] Improve admin login and dashboard text contrast in dark mode.
- [x] Add test donor seed records covering A+, A-, B+, B-, AB+, AB-, O+, and O-. 

## MongoDB and Demo Admin Setup

- Database name: `bloodbank`
- MongoDB connection: configured through `Mongo_URI` in `.env`
- Collections: `donors`, `admins`, `adminSessions`, and `reviews`
- The admin account is created with `scripts/create-admin.mjs` (`npm run create:admin`) using `ADMIN_USERNAME` and `ADMIN_PASSWORD` from the environment. No default credentials exist.
- Admin passwords are bcrypt-hashed, sessions are stored hashed, and login is rate limited.
- Account recovery: rerun `npm run create:admin` with a new password (this also signs out every admin session).
- [x] Implement secure admin sessions, password hashing, and login rate limiting.
- [ ] Complete donor approval, editing, deletion, filtering, and CSV export workflows.
- [ ] Populate and implement blog detail routes.
- [ ] Add automated privacy, authorization, registration, and responsive tests.
- [ ] Configure production deployment and database backups.

## Phase 2: Awareness, Voluntary Declaration, Removal and Notifications

Last updated: 2026-12-15

- [x] Add a blood-donation awareness film-style section to the homepage with rotating 3D-style educational scenes.
- [x] Add doctor, patient, volunteer, mother, blood-bag, and hospital visual scenes.
- [x] Add eight bilingual topics covering emergencies, patients, safe donation, eligibility, families, pregnancy, and voluntary participation.
- [x] Add English, Hindi, and bilingual subtitle controls with pause/play and scene navigation.
- [x] Add a prominent “Show your interest” organization joining panel.
- [x] Add English and Hindi voluntary blood donor agreement terms.
- [x] Show the declaration modal whenever a user opens the Become a Donor/registration flow.
- [x] Require server-side declaration acceptance in addition to general consent.
- [x] Keep donor fields hidden until the declaration is accepted; closing the dialog shows an English/Hindi notice and keeps registration locked.
- [x] After a successful donor submission, show a bilingual thank-you and pending-admin-approval confirmation instead of reopening the terms gate.
- [x] Add admin Remove actions in the donor table and donor detail dialog.
- [x] Permanently delete removed donors from MongoDB so they disappear from the public directory.
- [x] Record donor removal activity in the audit log collection.
- [x] Add provider-ready Twilio SMS and Resend email notification infrastructure.
- [x] Send a registration/thank-you notification after a donor submits.
- [x] Send an approval notification after an administrator approves the donor.
- [x] Store notification delivery results in `notificationLogs` for audit/debugging.
- [ ] Configure live Twilio production phone and SMS sender credentials.
- [x] Add a default-off `NOTIFICATIONS_ENABLED` switch; SMS and email remain scaffolded and will not send until explicitly enabled.
- [ ] Configure live Resend domain and verified sender credentials.
- [ ] Add WhatsApp/SMS delivery preference and retry controls.
- [ ] Add downloadable/printable bilingual declaration PDF.

### Notification Environment Variables

- `TWILIO_ACCOUNT_SID`: Twilio account SID.
- `TWILIO_AUTH_TOKEN`: Twilio authentication token.
- `TWILIO_FROM_NUMBER`: Verified or purchased Twilio sender number in E.164 format.
- `RESEND_API_KEY`: Resend API key.
- `RESEND_FROM_EMAIL`: Verified sender, for example `Blood-Bank <notifications@example.org>`.

SMS and email are optional until these variables are configured. Registration and approval still succeed and their delivery attempts are recorded in `notificationLogs`.


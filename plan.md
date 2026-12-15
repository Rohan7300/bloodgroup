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

## Phase 3
1. Project Overview
BloodGroup is a blood donor connection platform designed to connect people who need blood with voluntary blood donors.

The existing application already provides:

Donor registration.
Donor search.
Blood group filtering.
Database integration.
Admin authentication.
Blood request coordination.
Privacy protection.
Responsive UI.
Blog and informational pages.
The next development phase will focus on building an institutional partnership ecosystem and a centralized notification system.

Main objectives
Enable hospitals to manage their blood requests.
Enable NGOs to manage donors, volunteers and campaigns.
Allow administrators to manage partner organizations.
Introduce donor verification.
Build a blood donation campaign management system.
Track platform impact and performance.
Create a centralized notification system.
Introduce regional administrators.
Allow admins to publish emergency blood requirements.
Allow admins to broadcast blood donation camp announcements and other important updates through SMS, email or in-app notifications.
2. Feature Development Modules
Module 1: Hospital Portal
Objective
Provide a dedicated dashboard for registered hospitals and authorized hospital representatives.

Features
Hospital Registration

Hospital name.
Hospital type.
Registration number.
Contact person.
Email address.
Mobile number.
State.
District.
City.
Complete address.
Supporting verification documents.
Admin Approval

New hospital registrations must remain pending.
Main admin can approve or reject hospitals.
Only approved hospitals can access the hospital dashboard.
Hospital accounts must have organization-specific access.
Hospital Dashboard

Display:

Total submitted requests.
Active requests.
Completed requests.
Cancelled requests.
Recent activities.
Organization profile.
Blood Request Management

Hospital representatives can:

Submit a blood requirement.
Select blood group.
Enter required units.
Enter hospital location.
Provide patient-related request information.
Set urgency.
View request status.
Update or cancel eligible requests.
Request Status

Pending.
Under Review.
Published.
Donor Responses Received.
Coordinating.
Fulfilled.
Cancelled.
Expired.
Testing Plan
Hospital registration validation.
Duplicate hospital registration prevention.
Admin approval workflow.
Rejected hospital cannot access dashboard.
Unapproved hospital cannot submit public requests.
Hospital can only view its own records.
Hospital can create a blood request.
Invalid blood group is rejected.
Hospital can update eligible requests.
Hospital can cancel a request.
Request status updates correctly.
Unauthorized API access is blocked.
Mobile dashboard works correctly.
Module 2: NGO Portal
Objective
Allow registered NGOs to manage their volunteer networks, donor recruitment and blood donation campaigns.

Features
NGO Registration

NGO name.
Registration number.
Organization type.
Contact person.
Mobile number.
Email.
State.
District.
Address.
Supporting documents.
Website (optional).
NGO Dashboard

Display:

Total volunteers.
Registered donors associated with the NGO.
Active campaigns.
Completed campaigns.
Upcoming donation camps.
Monthly activity.
Volunteer Management

Add volunteers.
View volunteer details.
Update volunteer records.
Manage volunteer status.
Associate consenting donors with NGO campaigns.
NGO Campaign Management

Create campaign.
Campaign name.
Description.
Campaign location.
Start date.
End date.
Target donor count.
Contact person.
Campaign status.
NGO Reports

Total volunteers.
Donor registrations.
Campaign participation.
Confirmed donations.
Campaign performance.
Testing Plan
NGO registration works.
Duplicate NGO registration is prevented.
Admin approval is required.
NGO dashboard loads.
NGO can manage its volunteers.
NGO cannot access another NGO's data.
Campaign creation works.
Campaign updates work.
Campaign deletion or cancellation follows permissions.
Reports display correct information.
Unauthorized API access is blocked.
Module 3: Partner Management
Objective
Provide the main administrator with centralized management of hospitals, NGOs and other institutional partners.

Features
Partner Directory

Display:

Organization name.
Organization type.
Contact person.
Email.
Mobile number.
State.
District.
Verification status.
Registration date.
Account status.
Partner Types

Hospital.
Blood Centre.
NGO.
College.
Corporate CSR Partner.
Community Organization.
Partner Administration

Admin can:

Add partners.
Edit partner information.
Approve partners.
Reject partners.
Suspend partners.
Reactivate partners.
View verification documents.
Assign regional administrators.
View organization activity.
Partner Details

Each partner should have:

Unique partner ID.
Organization profile.
Authorized users.
Partnership status.
Associated campaigns.
Blood requests.
Activity history.
Testing Plan
Partner creation works.
Partner editing works.
Approval and rejection work.
Suspended partners lose dashboard access.
Partner search works.
Partner filtering works.
Partner activity history is recorded.
Partner data is isolated.
Only authorized admins can manage partners.
Module 4: Donor Verification
Objective
Improve donor trust and data quality through a structured verification process.

Verification Levels
Registered.
Mobile Verified.
Admin Verified.
Partner Verified.
Verification must not be presented as medical eligibility or a guarantee of donor availability.

Features
Admin Verification Dashboard

Display:

Donor name.
Donor ID.
Blood group.
District.
Registration date.
Verification status.
Verification documents, if applicable.
Admin Actions

Approve verification.
Reject verification.
Request additional information.
Suspend verification.
Record verification notes.
Donor Profile

Show an appropriate verification badge.

Verification History

Record:

Previous status.
Updated status.
Admin who performed the action.
Date and time.
Reason for the change.
Testing Plan
Mobile OTP verification.
Invalid OTP rejection.
Expired OTP rejection.
Verification status updates.
Admin approval works.
Admin rejection works.
Verification history is saved.
Donor cannot approve their own verification.
Unauthorized verification API access is blocked.
Private verification documents are not publicly accessible.
Module 5: Campaign Manager
Objective
Provide centralized management of blood donation camps and awareness campaigns.

Campaign Types
Blood Donation Camp.
Donor Registration Drive.
Blood Donation Awareness.
College Campaign.
NGO Campaign.
Corporate Donation Campaign.
Campaign Creation
Admin, or authorized partners, can create campaigns with:

Campaign title.
Campaign type.
Description.
Banner image.
Organizer name.
Campaign location.
Full address.
Start date.
End date.
Start time.
End time.
Contact information.
Registration link.
Maximum participants.
Campaign status.
Campaign Status
Draft.
Scheduled.
Published.
Ongoing.
Completed.
Cancelled.
Public Campaign Listing
Users can:

View upcoming camps.
Search by district.
Filter by campaign date.
View campaign details.
Register interest.
Contact the organizer.
Campaign Notifications
When an approved campaign is published:

Send in-app notification.
Send email to eligible subscribers.
Send SMS to users who have opted in.
Allow district-specific notification targeting.
Provide an unsubscribe or preference option.
Testing Plan
Campaign creation.
Campaign editing.
Campaign publishing.
Campaign scheduling.
Campaign cancellation.
Campaign date validation.
Campaign registration.
Duplicate registration prevention.
District filtering.
Notification delivery.
Notification deduplication.
Cancelled campaign notification.
Campaign mobile responsiveness.
3. Module 6: Impact Analytics
Objective
Give administrators, hospitals and NGOs meaningful information about their activities and the overall impact of BloodGroup.

Main Admin Dashboard
Display:

Donor Statistics

Total registered donors.
Verified donors.
Active donors.
Temporarily unavailable donors.
Blood group distribution.
District-wise donor distribution.
Request Statistics

Total blood requests.
Pending requests.
Active requests.
Completed requests.
Cancelled requests.
Expired requests.
Successfully coordinated requests.
Partner Statistics

Total hospitals.
Total NGOs.
Total approved partners.
Pending partner approvals.
Active organizations.
Campaign Statistics

Total campaigns.
Upcoming campaigns.
Completed campaigns.
Campaign registrations.
Confirmed donations.
Notification Statistics

Notifications created.
Notifications sent.
Delivery success.
Delivery failures.
Email engagement, where supported.
SMS delivery status, where supported.
Analytics Filters
Date range.
State.
District.
Partner organization.
Blood group.
Campaign type.
Charts
Monthly donor registrations.
Blood group distribution.
District-wise donor distribution.
Blood request trends.
Request fulfillment trends.
Campaign participation.
Partner growth.
Role-Based Analytics
Main Admin:

Full platform analytics.
Regional Admin:

Assigned regional statistics only.
Hospital:

Own organization's request statistics.
NGO:

Own organization's volunteer and campaign statistics.
Testing Plan
Dashboard statistics match database records.
Date filters work.
District filters work.
Blood group charts display accurate information.
Request counts are accurate.
Partner analytics are isolated.
Regional admin sees only assigned regions.
Hospital sees only its own analytics.
NGO sees only its own analytics.
Cancelled and expired requests are counted correctly.
Analytics do not expose private donor information.
Large datasets load efficiently.
4. Module 7: Notification Center
Objective
Build one centralized notification system for all registered BloodGroup users.

This module is particularly important because the platform will need to communicate emergency blood requirements, donation camps and important announcements.

Notification Categories
Emergency Blood Requirement.
Blood Donation Camp.
Blood Donation Awareness.
Platform Announcement.
Important Updates.
Partner Organization Updates.
Account and Verification Updates.
Notification Delivery Channels
In-App Notifications

Every registered user should have a notification page inside their account.

Email Notifications

Send notifications to users who have opted in to email updates.

SMS Notifications

Send important updates to users who have opted in to SMS notifications.

WhatsApp can be considered as a later integration using an approved business messaging provider.

Notification Page
Create a dedicated user-facing page.

Suggested route:

/notifications

Features:

View all notifications.
View unread notifications.
Read notification details.
Mark as read.
Mark all as read.
Filter by category.
View notification date.
View notification source.
Open relevant blood request or campaign.
Delete or dismiss notifications where appropriate.
Notification Preferences
Users should be able to manage:

Emergency blood request alerts.
Donation camp announcements.
General platform announcements.
Email preferences.
SMS preferences.
Essential transactional account messages and optional promotional or awareness messages should be handled according to their respective consent and legal requirements.

Admin Notification Management
Create an admin-side notification management section.

Suggested route:

/admin/notifications

Features:

Create notification.
Edit draft notification.
Preview notification.
Publish notification.
Schedule notification.
Cancel scheduled notification.
View notification history.
View delivery statistics.
Retry failed deliveries.
View target audience.
View delivery failures.
Notification Targeting
Admin can select:

All opted-in users.
Specific state.
Specific district.
Specific blood group.
Specific donor availability group.
Hospital partners.
NGO partners.
Specific user groups.
Do not send blood requirement alerts to unrelated users if the request can be targeted more appropriately.

Notification Workflow
Admin creates notification.
Admin selects notification category.
Admin enters notification content.
Admin selects audience.
System validates the target audience.
Admin previews the notification.
Admin confirms publishing or scheduling.
System creates an immutable notification campaign record.
System creates delivery jobs.
Delivery workers send notifications through selected channels.
System records delivery results.
Users receive in-app notifications and channel messages.
Admin can view delivery reports.
Testing Plan
Notification creation works.
Notification editing works before publishing.
Notification publishing works.
Scheduled notifications publish at the correct time.
Cancelled notifications are not sent.
All-user targeting works.
District targeting works.
Blood group targeting works.
User preferences are respected.
Email delivery works.
SMS delivery works.
In-app notification creation works.
Notification read status works.
Mark all as read works.
Duplicate notification delivery is prevented.
Failed delivery is recorded.
Retry functionality works.
Unauthorized users cannot broadcast notifications.
Notification history is retained.
Unsubscribed users do not receive optional messages through that channel.
5. Module 8: Regional Admin
Objective
Allow BloodGroup to expand across Uttarakhand and other Indian states without giving every administrator access to the entire platform.

Regional Admin Hierarchy
Main Admin

State Admin.
District Admin.
Regional Volunteers.
Admin Responsibilities
Main Admin

Complete platform access.
Create regional admins.
Assign states and districts.
Manage partners.
Approve organizations.
Manage notifications.
View nationwide analytics.
State Admin

Manage assigned state.
View state donors.
View state requests.
Manage assigned districts.
Monitor regional campaigns.
View state analytics.
District Admin

Manage assigned district.
View district donor information according to permissions.
Coordinate local blood requests.
Manage local campaigns.
Monitor district activity.
Regional Admin Features
Regional dashboard.
Assigned district management.
Regional donor statistics.
Regional request tracking.
Partner management within assigned scope.
Regional campaign management.
Regional notification creation, subject to approval permissions.
Activity history.
Security Requirements
Every regional administrator must have an explicit role.
Every regional administrator must have an assigned geographical scope.
Backend authorization must validate every request.
Frontend route restrictions alone are insufficient.
Regional admins must not access other regions.
Main Admin retains full authority.
Sensitive donor information requires separate permissions.
Testing Plan
Main Admin can create State Admin.
Main Admin can create District Admin.
State Admin can access assigned state.
District Admin can access assigned district.
Cross-state access is blocked.
Cross-district access is blocked.
Unauthorized API requests are rejected.
Regional notifications respect geographic scope.
Regional analytics are accurate.
Admin permissions update correctly.
Suspended regional accounts lose access.
All privileged actions are audited.
6. NEW MAJOR FEATURE: Admin Blood Requirement Form
Objective
Allow the BloodGroup admin team to publish a blood requirement directly from the admin dashboard.

When the admin submits the form, relevant registered donors receive notifications through their selected channels.

The notification should contain the blood requirement information and the organization's contact number so interested donors can contact the coordinator.

This feature will be one of the most important workflows in BloodGroup.

6.1 Admin Dashboard Form
Suggested route:

/admin/blood-requests/create

Create a dedicated form titled:

Create Blood Requirement

Form Fields
Hospital Information

Hospital Name.
Hospital Location.
Hospital Full Address.
District.
State.
Hospital Contact Number (optional).
Patient / Requirement Information

Patient Name.
Blood Group Required.
Units Required.
Reason for Blood Requirement.
Urgency.
Required Date.
Required Time (optional).
Organization Contact Information

Organization Name.
Organization Contact Person.
Organization Mobile Number.
Organization Email (optional).
Notification Settings

Target Audience.
Target State.
Target District.
Target Blood Group.
Delivery Channels.
Notification Expiry Date.
Important Privacy Rule
The patient name, medical details and other identifiable patient information should not be broadcast to every user.

Collect only the information necessary to coordinate the request.

Public and donor notifications should contain a minimal, approved version of the request. The admin should retain any additional sensitive information under restricted access.

6.2 Example Admin Form

text
CREATE BLOOD REQUIREMENT

Hospital Name:
[________________________]

Hospital Location:
[________________________]

Full Address:
[________________________]

District:
[Select District]

State:
[Select State]

Patient Name:
[________________________]

Required Blood Group:
[Select Blood Group]

Required Units:
[________]

Reason:
[________________________]

Urgency:
[Normal / Urgent / Emergency]

Required Date:
[Select Date]

ORGANIZATION CONTACT

Organization Name:
[________________________]

Contact Person:
[________________________]

Organization Mobile Number:
[________________________]

Organization Email:
[________________________]

NOTIFICATION TARGETING

Target Audience:
[Relevant Registered Donors]

Target State:
[Select State]

Target District:
[Select District]

Target Blood Group:
[Select Blood Group]

Notification Channels:
[In-App] [SMS] [Email]

Notification Expiry:
[Select Date]

[PREVIEW NOTIFICATION]

[SUBMIT AND PUBLISH]
6.3 Notification Received by Users
After successful publishing, eligible users should receive a notification.

Example Notification
Emergency Blood Requirement

BloodGroup has received a blood requirement.

Hospital: Example Hospital
Location: Dehradun, Uttarakhand
Blood Group: O+
Units Required: 2
Reason: Medical requirement
Urgency: Emergency

Contact the coordinating organization:

Organization: BloodGroup Partner Organization
Contact: +91-XXXXXXXXXX

If you are willing and medically eligible to donate, please contact the organization.

[View Details]

The phone number displayed must be the organization contact number explicitly authorized for public communication, not a private donor or patient number.

6.4 Notification Targeting Logic
The system should identify recipients based on:

Blood group.
State.
District.
Active notification consent.
Donor contact availability.
Donor's notification preferences.
Important: Blood-group matching alone does not establish transfusion compatibility. Clinical compatibility must be determined by the licensed blood centre.

Recommended Targeting Rules
Prioritize the requested district.
Expand to nearby districts if the hospital requests it.
Expand to the wider state if required.
Send to the requested donor blood group.
Respect donor communication preferences.
Exclude opted-out or inactive accounts as appropriate.
Notification Delivery
For every published blood requirement:

Create an in-app notification.
Queue email messages for eligible users.
Queue SMS messages for eligible users.
Store delivery status.
Prevent duplicate messages.
Record failures.
Allow authorized admins to retry failed deliveries.
Do not send all emergency messages to the entire national donor database by default.

6.5 Admin Blood Request Management
Create a separate section:

/admin/blood-requests

Admin can:

View all requests.
Create new requests.
Edit active requests.
Publish requests.
Pause notifications.
Cancel requests.
Mark requests fulfilled.
Extend expiry.
View recipient counts.
View delivery statistics.
View organization contact details.
View request activity history.
Blood Request Status
Draft.
Pending Approval.
Published.
Active.
Fulfilled.
Cancelled.
Expired.
Testing Plan
Admin can open the form.
Hospital name is required.
Location is required.
Address validation works.
Patient name is handled securely.
Blood group validation works.
Required units must be positive.
Reason is validated.
Organization name is required.
Organization mobile number is validated.
Invalid email is rejected.
Targeting rules work.
Only relevant donors are selected.
Notification preview is accurate.
Publishing creates a blood request record.
In-app notifications are created.
SMS delivery is recorded.
Email delivery is recorded.
Duplicate notifications are prevented.
Request expiry works.
Cancelled requests stop future delivery.
Fulfilled requests update correctly.
Public notification hides private patient data.
Only authorized admins can publish requests.
Organization contact details are correctly displayed.
Request history is saved.
7. NEW FEATURE: General Notification Publishing System
Objective
Allow administrators to publish general announcements, blood donation camps, awareness programs and important platform updates.

Unlike the blood requirement form, this system is designed for reusable announcements.

Suggested route:

/admin/notifications/create

7.1 Admin Notification Form
Form Fields
Notification Title.
Notification Category.
Notification Description.
Banner Image (optional).
Location (optional).
Event Date (optional).
Event Time (optional).
Registration Link (optional).
Contact Organization.
Contact Number.
Target Audience.
Target State.
Target District.
Delivery Channels.
Publish Date.
Expiry Date.
Notification Categories
Blood Donation Camp.
Blood Requirement Announcement.
Awareness Campaign.
NGO Announcement.
Hospital Announcement.
General Platform Update.
Important Information.
Blood requirements should preferably use the dedicated blood requirement workflow so that request status, expiry and recipient tracking are consistent.

7.2 Example Blood Donation Camp Announcement
Blood Donation Camp – Dehradun

BloodGroup and its partner organization are organizing a voluntary blood donation camp.

Location: Dehradun
Date: 25 January
Time: 10 AM – 4 PM
Organizer: Partner NGO
Contact: +91-XXXXXXXXXX

Interested users can view the details and contact the organizer.

[View Campaign]

7.3 User Notification Page
Suggested route:

/notifications

Page Layout
Tabs:

All.
Unread.
Blood Requirements.
Blood Donation Camps.
Announcements.
Each notification card should show:

Notification title.
Category.
Short description.
Date.
Time.
Location, if relevant.
Read/unread status.
View details action.
Notification Actions
Mark as read.
Mark all as read.
Open notification.
Filter notifications.
Dismiss notifications.
Manage notification preferences.
7.4 Notification Delivery Workflow

text
Admin creates notification
          |
          v
Validate notification
          |
          v
Select audience
          |
          v
Preview and approve
          |
          v
Publish notification
          |
          v
Create delivery jobs
          |
          v
   +------+------+
   |      |      |
   v      v      v
 In-App  Email   SMS
   |      |      |
   +------+------+
          |
          v
Record delivery results
          |
          v
Admin views report
Testing Plan
Admin can create announcements.
Admin can edit drafts.
Admin can preview notifications.
Admin can publish immediately.
Admin can schedule notifications.
Scheduled notifications send correctly.
Expired notifications are not sent.
District-based targeting works.
State-based targeting works.
All-user targeting respects consent.
In-app notifications appear.
Email delivery works.
SMS delivery works.
User can read notifications.
Read/unread status works.
Notification preference settings work.
Failed delivery is recorded.
Retry mechanism works.
Duplicate broadcasts are prevented.
Campaign cancellation is reflected in notifications.
Admin activity is audited.
8. Suggested Database Architecture
The new modules should extend the existing database rather than replace existing donor and user tables.

Use the existing authentication and user relationships wherever possible.

The following is a proposed logical schema. Adapt field names and relationships to the existing project.

Main Tables
organizations
id
name
organization_type
registration_number
contact_person
email
phone
state
district
city
address
verification_status
status
created_at
updated_at
organization_users
id
organization_id
user_id
role
status
created_at
organization_documents
id
organization_id
document_type
storage_path
verification_status
reviewed_by
reviewed_at
created_at
donor_verifications
id
donor_id
verification_level
verification_status
reviewed_by
review_notes
created_at
updated_at
campaigns
id
organization_id
title
description
campaign_type
banner_path
location
address
state
district
start_date
end_date
status
created_by
created_at
updated_at
campaign_registrations
id
campaign_id
user_id
registration_status
created_at
blood_requests
id
request_type
hospital_name
hospital_location
hospital_address
patient_name_private
blood_group
units_required
reason_private
urgency
required_date
organization_id
contact_person
public_contact_number
state
district
status
expires_at
created_by
created_at
updated_at
notifications
id
title
description
category
notification_type
related_request_id
related_campaign_id
target_configuration
status
scheduled_at
published_at
expires_at
created_by
created_at
user_notifications
id
notification_id
user_id
read_at
dismissed_at
created_at
notification_preferences
id
user_id
in_app_enabled
email_enabled
sms_enabled
emergency_alert_consent
campaign_alert_consent
announcement_consent
updated_at
notification_delivery_logs
id
notification_id
user_id
channel
provider_message_id
delivery_status
failure_reason
sent_at
delivered_at
created_at
regional_admins
id
user_id
assigned_state
assigned_districts
role
status
created_by
created_at
audit_logs
id
actor_user_id
action
entity_type
entity_id
metadata
created_at
partner_analytics
Prefer generating analytics from authoritative source tables or using carefully maintained aggregate tables rather than manually storing duplicate statistics.

Database Design Requirements
Use foreign keys.
Use indexes for frequently searched fields.
Use timestamps consistently.
Use appropriate status constraints.
Prevent duplicate campaign registrations.
Prevent duplicate notification delivery.
Protect private patient information.
Restrict document storage.
Use soft deletion only where appropriate.
Maintain audit records for privileged actions.
Do not create duplicate donor, user or authentication tables if equivalent structures already exist.

9. API Development Plan
Suggested API groups:

Hospital APIs
GET /api/hospitals
POST /api/hospitals/register
GET /api/hospitals/me
PUT /api/hospitals/me
GET /api/hospitals/requests
POST /api/hospitals/requests
PUT /api/hospitals/requests/:id
GET /api/hospitals/analytics
NGO APIs
POST /api/ngos/register
GET /api/ngos/me
PUT /api/ngos/me
GET /api/ngos/volunteers
POST /api/ngos/volunteers
GET /api/ngos/campaigns
POST /api/ngos/campaigns
Partner APIs
GET /api/admin/partners
POST /api/admin/partners
PUT /api/admin/partners/:id
POST /api/admin/partners/:id/approve
POST /api/admin/partners/:id/suspend
Verification APIs
GET /api/admin/verifications
POST /api/admin/verifications/:id/approve
POST /api/admin/verifications/:id/reject
Campaign APIs
GET /api/campaigns
GET /api/campaigns/:id
POST /api/campaigns
PUT /api/campaigns/:id
POST /api/campaigns/:id/register
Blood Requirement APIs
GET /api/admin/blood-requests
POST /api/admin/blood-requests
PUT /api/admin/blood-requests/:id
POST /api/admin/blood-requests/:id/publish
POST /api/admin/blood-requests/:id/cancel
POST /api/admin/blood-requests/:id/fulfill
Notification APIs
GET /api/notifications
GET /api/notifications/:id
POST /api/admin/notifications
PUT /api/admin/notifications/:id
POST /api/admin/notifications/:id/publish
POST /api/admin/notifications/:id/schedule
POST /api/admin/notifications/:id/cancel
POST /api/notifications/:id/read
POST /api/notifications/read-all
GET /api/notifications/preferences
PUT /api/notifications/preferences
Regional Admin APIs
GET /api/admin/regions
POST /api/admin/regions
PUT /api/admin/regions/:id
GET /api/admin/regions/:id/analytics
All endpoints must enforce server-side authentication, role authorization and organization or geographic scope.

The API paths are proposed examples, not assumptions about the existing backend framework.

10. Notification System Technical Architecture
A notification system should not send thousands of SMS or emails directly during a single form submission.

Use background jobs.

Recommended Architecture
Admin Dashboard | v Notification API | v Database Transaction | v Notification Campaign | v Background Job Queue | +---- In-App Worker | +---- Email Worker | +---- SMS Worker | v Delivery Logs

Important Requirements
Use a reliable queue.
Retry temporary provider failures.
Avoid duplicate sends.
Support rate limiting.
Store provider delivery identifiers.
Monitor failed jobs.
Support scheduled publishing.
Support cancellation before sending.
Process recipients in batches.
Never expose provider API keys in frontend code.
Use idempotency keys or equivalent database constraints so that retrying a job cannot send the same message repeatedly.

Potential Providers
Email:

Resend.
Amazon SES.
SendGrid.
SMS:

MSG91.
Textlocal.
An appropriate DLT-compliant Indian SMS provider.
WhatsApp:

Official WhatsApp Business Platform through an approved provider.
Select providers after reviewing pricing, DLT requirements, template approvals, delivery reporting and privacy agreements.

11. Security and Privacy Plan
Because BloodGroup processes donor and patient-related information, security must be treated as a core feature.

Access Control
Main Admin: Full access.
State Admin: Assigned state.
District Admin: Assigned districts.
Hospital: Own organization.
NGO: Own organization.
Donor: Own profile and permitted notifications.
Public User: Publicly approved information only.
Privacy Requirements
Hide patient names from mass notifications.
Do not publish private patient medical information.
Never expose donor phone numbers in public donor search APIs.
Use organization contact details for public blood requirement notifications.
Allow users to manage communication preferences.
Protect verification documents.
Maintain an audit trail for sensitive data access.
Provide a data retention and deletion policy.
Security Testing
Authentication tests.
Role authorization tests.
Organization isolation tests.
Regional isolation tests.
IDOR tests.
API rate limiting.
Input validation.
File upload validation.
Sensitive information exposure tests.
Notification abuse prevention.
Admin audit logs.
Backup and restoration tests.
12. Complete Automated Testing Strategy
Use Playwright for browser testing and the existing backend's supported test framework for API and database testing.

Test Categories
A. Frontend Tests
All routes load.
Navigation works.
Forms validate.
Loading states appear.
Empty states appear.
Error messages appear.
Mobile layouts work.
Accessibility checks pass.
B. Backend Tests
API authentication.
Role authorization.
Database CRUD operations.
Validation errors.
Duplicate prevention.
Pagination.
Request status transitions.
Notification job processing.
C. Integration Tests
Hospital registration to approval.
NGO registration to approval.
Donor verification workflow.
Blood request publication.
Notification recipient selection.
Email delivery integration.
SMS delivery integration.
Campaign publishing.
Regional admin permissions.
Analytics data consistency.
D. Regression Tests
After every release:

Existing donor registration still works.
Existing donor search still works.
Existing admin login still works.
Existing database records remain intact.
Existing contact form works.
Existing public pages load.
Existing privacy rules remain enforced.
E. Performance Tests
Suggested Lighthouse targets:


Metric	Target
Performance	90+
Accessibility	95+
Best Practices	95+
SEO	90+
LCP	Under 2.5 sec
INP	Under 200 ms
CLS	Under 0.1
Test public pages separately and test authenticated dashboards using representative accounts.

13. Development Priority
Do not implement all modules simultaneously.

Phase 1 – Foundation
Priority: Critical

Database schema review.
Partner Management.
Hospital Portal.
NGO Portal.
Role-based permissions.
Organization verification.
Phase 2 – Blood Coordination
Priority: Critical

Admin Blood Requirement Form.
Blood Request Management improvements.
Targeted donor notifications.
User Notification Page.
Email integration.
SMS integration.
Delivery logs.
Phase 3 – Engagement
Priority: High

Donor Verification.
Campaign Manager.
General Notification Publishing.
Notification Preferences.
Campaign registration.
Phase 4 – Scale
Priority: High

Impact Analytics.
Regional Admin.
State and district management.
Regional reporting.
Regional notification permissions.
Phase 5 – Production Validation
Priority: Critical

Security testing.
Automated regression tests.
Performance testing.
Notification load testing.
Backup and restore testing.
Production monitoring.
14. Suggested Project Timeline
Estimated timeline for a small development team, assuming the existing application and backend can be extended without major architectural changes.


Phase	Estimated duration
Foundation and partner management	1–2 weeks
Hospital and NGO portals	1–2 weeks
Blood request broadcasting	1 week
Notification center	1–2 weeks
Donor verification	1 week
Campaign manager	1 week
Analytics	1 week
Regional admin	1–2 weeks
QA and production validation	1–2 weeks
Estimated total: 10–14 weeks.

Some work can be done in parallel.

15. Definition of Done
A module should not be considered complete simply because its UI is visible.

Every module must meet the following requirements:

UI implemented.
Backend APIs implemented.
Database integration completed.
Authentication enforced.
Role permissions tested.
Input validation completed.
Loading and error states implemented.
Mobile responsiveness verified.
Automated tests passing.
Security checks completed.
Documentation updated.
Production deployment verified.
16. Final Product Vision
BloodGroup should evolve into a trusted blood donor coordination platform with four major user groups:

Donors

Register.
Manage availability.
Receive relevant requests.
Follow campaigns.
Manage notification preferences.
Hospitals

Submit blood requirements.
Track request progress.
Coordinate with donors through authorized channels.
NGOs

Manage volunteers.
Organize campaigns.
Recruit donors.
Track community impact.
Administrators

Manage organizations.
Verify donors.
Publish blood requirements.
Broadcast announcements.
Manage regional operations.
Monitor platform performance.
The ultimate goal is to build a platform that makes voluntary blood donor coordination more accessible, organized, transparent and privacy-conscious across Uttarakhand and eventually India.

17. Important Implementation Instructions
Before starting development:

Inspect the existing BloodGroup source code.
Identify the current framework and database.
Review existing authentication and user roles.
Review existing donor and blood request schemas.
Reuse existing tables and components wherever possible.
Do not break existing donor registration or search.
Do not create duplicate authentication systems.
Implement database changes through migrations.
Add server-side authorization for every new module.
Build automated tests alongside each feature.
Use dummy data for testing.
Deploy incrementally.
Important: This document is the implementation specification. Actual production completion requires successful development, testing and validation of each module.

Recommended implementation order
I would build the features in this order rather than starting all eight at once:

Order

Module

Priority

1

Partner Management

Critical

2

Hospital Portal

Critical

3

Admin Blood Requirement Form

Critical

4

Notification Center + SMS/Email

Critical

5

NGO Portal

High

6

Donor Verification

High

7

Campaign Manager

High

8

Regional Admin

High

9

Impact Analytics

Medium

One particularly important architectural recommendation: Build the Notification Center first as a reusable notification engine after the initial partner foundation. Both the blood requirement form and campaign announcements should use the same engine. This avoids developing two separate SMS/email notification systems.

## Phase 3 Implementation Status

Last updated: 2026-12-15

### Foundation: Partner Management and Hospital Portal

- [x] Add hospital and NGO organization applications with validated profile fields.
- [x] Prevent duplicate applications by organization email and registration number.
- [x] Hash organization passwords and keep application credentials out of API responses.
- [x] Keep new organizations pending until main-admin approval.
- [x] Add admin partner directory and approve/reject/suspend/reactivate actions.
- [x] Record privileged partner decisions in audit logs.
- [x] Add organization-specific login sessions with hashed tokens and HttpOnly cookies.
- [x] Deny portal access to pending, rejected, suspended, or wrong-type organization accounts.
- [x] Add an organization profile endpoint that returns only the signed-in organization.
- [x] Add the organization dashboard and public partner application/sign-in routes.
- [x] Add hospital-owned blood-request creation and listing with organization-scope checks.
- [x] Add public “Need Blood” request form with requester, hospital, location, blood group, units, urgency, and required date.
- [x] Keep patient name, full address, and request reason private; require explicit contact-sharing and privacy consent.
- [x] Add admin approve/deny actions for public blood requests.
- [x] On approval, publish a privacy-safe public notice and queue in-app emergency alerts for matching, opted-in donors.
- [x] Keep SMS/email disabled; no provider messages are sent while `NOTIFICATIONS_ENABLED` is false.
- [x] Verify public request submission, admin approval/denial, public notice visibility, and exclusion of patient name/address/reason from the notice.
- [x] Let hospitals cancel their own pending or published requests; reject cross-organization IDs and invalid state transitions.
- [x] Keep patient names and private reasons out of hospital request list responses.
- [x] Add admin blood-request review actions for publish, cancel, and fulfill.
- [x] Add NGO volunteer creation, listing, and active/inactive management scoped to the signed-in NGO.
- [x] Require volunteer consent before an NGO can add volunteer information.
- [x] Add NGO campaign submissions with date/location/contact validation and organization scoping.
- [x] Require admin review before NGO campaigns appear in the public, district-filtered campaign list.
- [x] Add admin publish/reject/cancel controls for campaign submissions and audit privileged actions.
- [ ] Add automated tests for duplicate applications, approval gates, organization isolation, and request privacy.
- [ ] Add organization profile edits, document upload/verification, and authorized organization users.
- [ ] Add campaign participant registration, NGO reports, campaign analytics, and awareness notifications.

### Remaining Phase 3 Modules

- [x] Add admin verification statuses, review actions, notes, audit events, and verification history.
- [x] Show an Admin Verified badge only after admin verification, with a non-medical-eligibility disclaimer.
- [x] Add campaign interest registration with consent, duplicate prevention, district filtering, and owning-NGO registration counts/cancellation.
- [x] Add a public notification feed for public announcements with category filtering and browser-local read status.
- [x] Add admin notification draft, preview, publish, and cancel workflow.
- [x] Queue in-app, email, and SMS notification jobs by district/blood group and opted-in topic/channel; external delivery remains disabled.
- [x] Collect optional notification topic and delivery-channel preferences during donor registration.
- [x] Add main/regional admin analytics aggregates for donors, verification, requests, partners, campaigns, and notification jobs without returning donor PII.
- [x] Add main-admin regional account creation and suspension/reactivation for Uttarakhand state/district scopes.
- [x] Enforce server-side regional scope across donor, partner, request, campaign, verification, analytics, and notification APIs.
- [x] Limit regional notification publication to assigned districts and hide main-admin-only controls from regional dashboard navigation.
- [ ] Add donor mobile OTP and partner verification levels/documents.
- [ ] Add donor sign-in so targeted inbox and notification preferences can be securely managed across devices; public announcement read state is currently browser-local.
- [ ] Add background delivery workers, scheduled publishing, provider retries, delivery callbacks, and reporting; no SMS/email is sent while `NOTIFICATIONS_ENABLED` is false.
- [ ] Add NGO campaign registration exports and hospital/NGO organization-scoped analytics.
- [ ] Add full campaign editing, scheduling, registration capacity, cancellation updates, and registration dedupe tests.
- [ ] Add automated tests for organization isolation, regional scope, verification, notification targeting, and campaign registration.
- [ ] Complete end-to-end security, mobile, performance, backup/restore, and production deployment validation.
- [ ] End-to-end security, regression, mobile, performance, and production deployment validation.
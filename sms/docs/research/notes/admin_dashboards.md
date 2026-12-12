# School admin dashboard layouts: patterns and must-have widgets (2024–2026 products)

Scope note: the target system has students, teachers, admins, departments, levels, courses with capacity, academic sessions and semesters, enrolments, invoices and payments. It has no attendance or grades data yet. Public documentation for admin dashboards is uneven. openSIS, OpenEduCat, Classe365 and Fedena publish concrete widget lists. PowerSchool documents its Start Page. For Teachmint, SAFSMS/FlexiSAF and MyClassCampus only marketing or review-site summaries turned up. For Infinite Campus, Classter, Edsby, SchoolMint, Edves, Alma SIS and Gibbon (admin side), I found no public widget-level documentation. See Gaps.

## 1. What KPIs and widgets appear on admin dashboards of live school ERPs/SIS?

### Takeaway
Across the products with public docs, the same set keeps coming back: headcount cards (students, staff, parents), a fee or billing block (collected, overdue, due soon, by fee type or method), demographic splits (gender), a calendar or events list, a notice or messages block, an alerts block (pending applications or requests, missing data), quick-add shortcuts, and a "latest transactions" feed. Most of these products build the dashboard from toggleable "dashlets" or blocks that the admin can turn on or off and, in some products, reorder. PowerSchool is the outlier: its Start Page is search-first, not widget-first.

### Cited Findings
**openSIS (most detailed public spec)**
- Summary cards: Students, Staff and Parents counts — [openSIS: Viewing dashboard summary cards and charts](https://help.opensis.com/portal/en/kb/articles/viewing-dashboard-summary-cards-and-charts)
- Charts and widgets: Students by Gender, Students by Ethnicity/Race (with a toggle), attendance widgets (current week, overall %, missing-attendance count, students with more than 10% absence), Lowest GPA students list, Billing Insight (Total Collection YTD, Total Collection by Fee Type), current-month calendar with events and meetings, Behavior Referrals list with status — [openSIS summary cards and charts](https://help.opensis.com/portal/en/kb/articles/viewing-dashboard-summary-cards-and-charts)
- Widgets have an expand icon in the upper-right corner that opens a larger view. Some widgets link straight to their module so the admin can act from the dashboard — [same source](https://help.opensis.com/portal/en/kb/articles/viewing-dashboard-summary-cards-and-charts)
- Dashboard alerts: missing attendance, new applications, course requests, unread messages — [openSIS: Understanding the administrator dashboard](https://help.opensis.com/portal/en/kb/articles/understanding-the-administrator-dashboard)
- Quick Add shortcuts: Send Message, Add Referral, Add Fees, Add Activity, Add Absence, Add Subscription — [same source](https://help.opensis.com/portal/en/kb/articles/understanding-the-administrator-dashboard)
- Named dashlets: Notice, Alerts, Quick Add, Messages, Calendar, Events & Meetings, Billing Insight, Students by Gender, Students by Ethnicity, Attendance This Week, Lowest GPA Students, Students with High Absence. Admins toggle them under Settings → School → Dashboard Dashlets. Visibility follows role permissions, and some dashlets update live — [same source](https://help.opensis.com/portal/en/kb/articles/understanding-the-administrator-dashboard)
- Separate Billing & Fees dashboard. KPI cards: "Collected Since" (since the start of the selected year), "Overdue", "Due in Next N days" (dropdown: 30/60/90). Charts: Monthly Collection History and Projections (Collected / Overdue / Due per month, with year arrows), Total Collection by Fee Type, Overdue Amounts aged into under 30 / 30 / 60 / 90+ days, Total Collection by Payment Method — [openSIS: Understand the billing and fees dashboard](https://help.opensis.com/portal/en/kb/articles/understand-the-billing-and-fees-dashboard)

**Classe365 (secondary product, but it publishes its block order)**
- Admin dashboard blocks, in order: 1) Academics & LMS overview (account summary), 2) Reports Overview (charts with a "past 7 days / custom range" filter), 3) Notice Board, 4) Events & Class Schedules (this month), 5) Latest Payment Transactions, 6) Latest Form Submissions, 7) Birthdays, 8) Directory & Skill-based Search. Customization: an "Edit Dashboard" button, a "View/Hide Blocks" control, and drag-and-drop reordering — [Classe365: Admin Dashboard](https://docs.classe365.com/en/articles/13255821-admin-dashboard)

**Fedena**
- The Institution Dashboard is built from "dashlets". Each one is a snapshot from its module for a chosen date. Admins add or remove dashlets according to user privileges — [Fedena search summary / feature tour](https://fedena.com/feature-tour/customizable-dashboard)
- Named dashlets: finance transactions, student/employee attendance, birthdays, gallery photos, latest news/updates, and leave applications (reporting managers approve or reject in place). The vendor says the data updates "automatically in real time" — [Fedena: Customizable dashboard](https://fedena.com/feature-tour/customizable-dashboard)
- A Capterra reviewer criticizes Fedena navigation as "links and links and links", which is an argument for a dashboard with direct actions — [Fedena reviews via search](https://www.capterra.co.uk/software/126199/fedena-pro)

**OpenEduCat**
- The KPI dashboard docs list an Admin role focused on institution performance. Student metrics: total students, new admissions, average grade, assignment completion. Financial metrics: fee collection, outstanding fees, collection rate, revenue growth — [OpenEduCat docs: KPI dashboard](https://newdocs.openeducat.org/dashboard/kpi-dashboard/)
- Custom widgets: number card, line, bar, pie, table. Rearranged by drag in edit mode. Custom KPIs set name, model, measure, filter domain, target and period — [same source](https://newdocs.openeducat.org/dashboard/kpi-dashboard/)
- Marketing page: pre-built dashboards for enrollment, academics, finance and operations; enrollment with trend indicators; fee collection status and projections; faculty-student ratio; room utilization; threshold alerts for KPI breaches; role views (executive, academic, financial, registrar, faculty, department head) — [OpenEduCat: Dashboard feature](https://newdocs.openeducat.org/features/advanced/dashboard/). The vendor's "50+ pre-built KPIs" and ROI figures are unverified marketing claims — [OpenEduCat KPI page](https://openeducat.org/feature-kpi-dashboard/)

**PowerSchool SIS (Start Page)**
- The Start Page has four areas: header (logo, staff name, help, sign out), navigation toolbar (School menu, Term menu, breadcrumb path, nav buttons), main page (Students/Staff/Parents search tabs with filters by letter, grade level, gender or job role; Select By Hand; View Field List; Stored Searches and Stored Selections; What's New), and the main menu (feature links grouped by task) — [TEAM Schools KB: PowerSchool Admin Start Page](https://teamschools.zendesk.com/hc/en-us/articles/115011564267-PowerSchool-Admin-Starting-with-the-Start-Page)
- Versions 23.5+ of the admin help describe the Enhanced UI. The home page preference can be the Start Page or a custom URL — [PowerSchool SIS Administrator Help](https://docs.powerschool.com/PSHSA/latest); [StrongMind: PowerSchool Enhanced UI](https://schoolsupport.strongmind.com/hc/en-us/articles/26211060870420-PowerSchool-Enhanced-User-Interface)

**Teachmint**
- Fee module: configuration, collection (collection, transactions, cheque/DD management) and reports with a "graphical and colored" student fee and fee-amount overview — [Teachmint blog: fee management guide](https://blog.teachmint.com/comprehensive-guide-to-school-fees-management-system)
- Real-time defaulter reports, overall fee collection, fee-due reports, and a class-wise overview of total and due amounts — [Teachmint: fee management software](https://www.teachmint.com:443/features/fee-management-software) (via search summary)
- Attendance overview with total/present/absent columns and an admin pie chart for a given day — [Teachmint blog: attendance management](https://blog.teachmint.com/importance-of-having-an-effective-student-attendance-management-system) (via search summary)

**SAFSMS (FlexiSAF, Nigeria)**
- Software Advice describes a "real-time dashboard" showing staff and student data, finances, attendance, events and meetings — [Software Advice: SAFSMS](https://www.softwareadvice.com/school-management/safsms-profile/) (the page returned 403 on direct fetch; this is the search-snippet text)
- G2 lists dashboard, analytics and attendance as features — [G2: SAF School Management Software](https://www.g2.com/products/saf-school-management-software)

**MyClassCampus**
- Listed as a mobile-first ERP (attributed to Teachmint Technologies on a review site) with an "Activity Dashboard" feature. No widget details were found — [SoftwareReview: MyClassCampus](https://softwarereview.com/myclasscampus)

**Generic fee-dashboard patterns from other Indian/African school ERPs (secondary evidence)**
- Financial widgets "Total Earnings, Total Expenses, Fees Collected, Fine Collection, Outstanding Fees", a pending-fees card that clicks through to the defaulter list, collected vs outstanding by class as a stacked bar, and breakdowns by payment mode and fee head/class — aggregated from search results (e.g., [CampX payment dashboard](https://docs.campx.in/docs/dashboards/payment_dashboard), [NextERP fee dues overview](https://helpcenter.nexterp.in/helpcenter/?p=520), [Educore analytics dashboard](https://educore-guide.pages.dev/reports/analytics-dashboard)). These come from search snippets, not individually verified.

### Inferences
- A workable widget set for this system's data model, drawn from the products above:
  - KPI cards: total students, total teachers, total courses/classes (or active enrolments), fees collected this session, outstanding balance, overdue amount.
  - Fee block, modeled on openSIS: monthly collected vs outstanding/due bars or line, overdue ageing buckets (under 30 / 30–60 / 60–90 / 90+ days), collection by payment method, latest payments feed.
  - Enrolment block: students by department or level (bar), students by gender (donut, if gender is stored), course capacity utilisation (enrolled/capacity, flagging full or near-full courses). The capacity widget is my extrapolation from the "full classes" idea. No product above documents one publicly.
  - Alerts block, modeled on openSIS alerts: unpaid or overdue invoices, full courses, pending enrolments or approvals, students without an enrolment in the current semester.
  - Quick actions, modeled on openSIS Quick Add: Add student, Add teacher, Create invoice, Record payment, Enrol student, Create course.
  - Calendar/events plus a session/semester indicator: current academic session and semester, with days remaining.
  - Recent activity feed: latest payments (Classe365), latest enrolments, latest registrations.
- Attendance and grade widgets (very common in openSIS, Teachmint and Fedena) should be left out or saved as reserved slots until that data exists. Empty placeholder charts look broken.
- The convention is a toggleable block system (openSIS, Fedena, Classe365, OpenEduCat). For a v1 redesign, a fixed, well-ordered layout is enough. Customization can come later.

### Gaps
- No public widget lists found for Infinite Campus (admin), Classter, Edsby, SchoolMint, Edves, Alma SIS or Gibbon's admin home. Gibbon's docs only say the teacher home page gives "quick access to other data", and a forum thread shows a staff/admin dashboard was only a requested feature ([ask.gibbonedu.org](https://ask.gibbonedu.org/t/dashboard/816)).
- No G2/Capterra screenshot captions were retrievable. Review sites blocked direct fetching (403).
- Teachmint and SAFSMS details are marketing or review-site summaries, not product docs.

## 2. Typical order and priority of dashboard sections

### Takeaway
Where order is documented, it runs: overview/summary first, then charts/reports, then communication (notice board, events), then transactional feeds (latest payments, form submissions), then low-priority social items (birthdays). Alerts and quick actions sit near the top in openSIS's lists. PowerSchool puts search first.

### Cited Findings
- Classe365 order: overview → reports charts → notice board → events/schedules → latest payment transactions → latest form submissions → birthdays → directory search — [Classe365](https://docs.classe365.com/en/articles/13255821-admin-dashboard)
- openSIS overview order: counts → attendance alerts → missing attendance → messages → applications and course requests → GPA/attendance insights → billing summaries → behavior → events/meetings → calendar → quick action shortcuts — [openSIS](https://help.opensis.com/portal/en/kb/articles/understanding-the-administrator-dashboard). The doc does not say this is the on-screen position order.
- PowerSchool: header and term/school selectors on top, then search as the main content, with menu navigation on the side — [TEAM Schools KB](https://teamschools.zendesk.com/hc/en-us/articles/115011564267-PowerSchool-Admin-Starting-with-the-Start-Page)
- Fedena: approval items (leave applications) live on the dashboard so managers act in place — [Fedena](https://fedena.com/feature-tour/customizable-dashboard)

### Inferences
- Suggested priority for this system:
  1. Header strip: greeting, current session/semester switcher, global search (students, teachers, invoices), modeled on PowerSchool's school/term menus and search-first approach.
  2. KPI row of 4–6 cards.
  3. "Needs attention" alerts next to quick actions.
  4. Fee chart (monthly collected vs outstanding) next to enrolment by department/level.
  5. Course capacity table and latest payments/recent activity feed.
  6. Calendar/upcoming dates (session and semester start/end, invoice due dates) and notice board.
- Put actionable items (alerts, approvals) above passive charts. Fedena and openSIS both expose actionable items directly.

### Gaps
- No source gives pixel-level layouts (grid columns, card sizes). Screenshots were not machine-readable.

## 3. Common charts and interactions

### Takeaway
Documented charts: monthly collection history (collected/overdue/due), collection by fee type, collection by payment method, overdue ageing, students by gender, students by ethnicity, and attendance trends and pie charts. Interactions: academic year or period selectors, a "due in next N days" dropdown, year navigation arrows, 7-day or custom date range, expand-to-detail, click-through to module lists, cross-filtering and drill-down (OpenEduCat).

### Cited Findings
- openSIS billing: monthly bars of Collected/Overdue/Due with year arrows, plus fee-type, payment-method and ageing charts and a 30/60/90-day dropdown — [openSIS billing dashboard](https://help.opensis.com/portal/en/kb/articles/understand-the-billing-and-fees-dashboard)
- openSIS: demographic chart toggle (ethnicity/race), lowest-GPA list filtered by academic year and marking period, attendance widgets filtered by the selected academic period, an expand icon, and module links — [openSIS summary cards](https://help.opensis.com/portal/en/kb/articles/viewing-dashboard-summary-cards-and-charts)
- Classe365: report charts with a "past 7 days / custom date range" filter — [Classe365](https://docs.classe365.com/en/articles/13255821-admin-dashboard)
- OpenEduCat: number card, line, bar, pie and table widgets in docs. Marketing adds heat map, scatter, gauge and funnel, plus time-period selectors, custom date ranges, cross-filtering, drill-down, department/campus filters and saved views — [OpenEduCat docs](https://newdocs.openeducat.org/dashboard/kpi-dashboard/); [OpenEduCat dashboard feature](https://newdocs.openeducat.org/features/advanced/dashboard/)
- Teachmint: an admin pie chart for a day's attendance — [Teachmint blog](https://blog.teachmint.com/importance-of-having-an-effective-student-attendance-management-system) (via search summary)
- Collected vs outstanding by class shown as a stacked bar in at least one ERP — search-result snippet (fee dashboards, e.g., [CampX](https://docs.campx.in/docs/dashboards/payment_dashboard)); not individually verified
- Fedena: dashlets show data for a chosen date — [Fedena search summary](https://fedena.com/feature-tour/customizable-dashboard)

### Inferences
- Map charts to this data:
  - Monthly payments vs invoiced/outstanding: grouped or stacked bars by month within the selected session.
  - Students by department/level: horizontal bar, since there may be many categories.
  - Gender split: donut, only if the field exists.
  - Course capacity: progress bars or a sorted table rather than a chart.
  - Invoice ageing: 4-bucket bar.
- A global session/semester selector should drive every widget, matching PowerSchool's term menu and openSIS's academic-period filters. Every KPI card and alert should click through to a pre-filtered list, as openSIS's module links and the pending-fees card that opens the defaulter list do.

### Gaps
- No source specifies chart types for openSIS gender or ethnicity widgets. The donut-for-gender convention is common, but no source here confirmed it.

## 4. How dashboards create a sense of liveliness

### Takeaway
Vendors stress "real-time" data (Fedena, SAFSMS, OpenEduCat, openSIS live dashlets), activity and transaction feeds (Classe365 latest payments and submissions, Fedena finance transactions and news), birthdays and gallery photos (Fedena, Classe365), "What's New" (PowerSchool), and trend or change indicators (OpenEduCat). I found no source documenting animated charts or greetings in these products.

### Cited Findings
- Fedena: information "updates automatically in real time". Birthdays, gallery photos and news dashlets — [Fedena](https://fedena.com/feature-tour/customizable-dashboard)
- SAFSMS: "real-time dashboard" of staff/student data, finances, attendance, events — [Software Advice (search snippet)](https://www.softwareadvice.com/school-management/safsms-profile/)
- OpenEduCat: refresh intervals configurable from seconds to hours, real-time streaming for critical metrics with change indicators, trend and anomaly warnings — [OpenEduCat dashboard feature](https://newdocs.openeducat.org/features/advanced/dashboard/)
- openSIS: "some dashlets show live data that updates automatically" — [openSIS](https://help.opensis.com/portal/en/kb/articles/understanding-the-administrator-dashboard)
- Classe365: Latest Payment Transactions, Latest Form Submissions and Birthdays blocks — [Classe365](https://docs.classe365.com/en/articles/13255821-admin-dashboard)
- PowerSchool: "What's New" panel on the Start Page — [TEAM Schools KB](https://teamschools.zendesk.com/hc/en-us/articles/115011564267-PowerSchool-Admin-Starting-with-the-Start-Page)

### Inferences
- Cheap ways to add liveliness with the existing data:
  - A time-of-day greeting with the admin's name and today's date plus the current semester and week.
  - Delta badges on KPI cards (e.g., "+12 enrolments this week", "₦X collected today").
  - A recent activity feed of payments, enrolments, new students and invoices issued, with relative timestamps.
  - Polling or refetch on window focus instead of true websockets.
  - Modest count-up or chart entrance animation, honoring prefers-reduced-motion.

### Gaps
- No primary source on greeting or animation conventions in these products. Dribbble trend evidence was not gathered within the time budget.

## 5. Mobile and responsive patterns

### Takeaway
Most vendors cover mobile with separate native apps (Fedena, SAFSMS, MyClassCampus "mobile-first") or "responsive design" claims (OpenEduCat). None documents how the admin dashboard reflows on small screens.

### Cited Findings
- OpenEduCat: "responsive design for tablets and smartphones". The FAQ mentions a mobile app — [OpenEduCat dashboard feature](https://newdocs.openeducat.org/features/advanced/dashboard/)
- MyClassCampus: "mobile-first" ERP with Android/iOS apps — [SoftwareReview](https://softwarereview.com/myclasscampus)
- SAFSMS: mobile app listed on the Apple App Store ("SAFSIMS") — [App Store](https://apps.apple.com/ng/app/safsims/id6451407477)
- Fedena: links to iOS/Android apps, with no dashboard-specific mobile details — [Fedena](https://fedena.com/feature-tour/customizable-dashboard)

### Inferences
- Standard reflow: KPI cards go from a 4–6 column grid to a 2-column grid to a horizontally scrollable row or 2x3 grid on phones. Charts stack full width. Alerts and quick actions move to the top on mobile, since they are the most actionable. The sidebar collapses to a drawer or bottom nav. Feeds get a cap ("show 5, view all").

### Gaps
- No vendor documentation on breakpoints or mobile admin dashboard layout was found.

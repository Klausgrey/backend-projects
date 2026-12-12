# Put the deadline first, the fees beside it

Live student portals open on **what is due and what is happening today**, put course cards second, and push grades, feedback and announcements into a secondary column. Full fee statements, transcripts and profile pages live on separate pages. Admin dashboards in school ERPs reuse the same small set of blocks: headcount KPI cards, a fee-collection block (collected, overdue, due soon, ageing), alerts, quick-add shortcuts, a calendar and a "latest transactions" feed. These blocks are usually toggleable "dashlets". Public entry pages for an individual institution look nothing like vendor sales pages. They are utilitarian: a logo, one prominent sign-in, grouped quick links, dated notices and help. Fees are where products disagree. US LMS and SIS products keep fees off the home page entirely. African ERPs and Nigerian university portals put the outstanding balance up front, because **course registration is blocked until fees are paid**. For a single school's system with sessions, semesters, capacity-limited courses, enrolments and invoices, the evidence points to a hybrid. The student dashboard leads with a semester status strip (fees, registration, approval) and then the LMS "what's due" pattern. The admin dashboard leads with actionable alerts and fee KPIs, not passive charts. The landing page is a sign-in-first portal, not a marketing page. The main uncertainty is that no vendor publishes pixel-level layouts, so ordering here comes from help-page listings, not from screen measurements.

## Every major LMS home page is built from four parts

The products converge strongly. Canvas's classic dashboard shows course cards in the main column. A right sidebar runs **To Do, Coming Up (about 7 days), Recent Feedback (last 4 weeks) and a View Grades button** ([Instructure](https://community.canvaslms.com/docs/DOC-8345); [UBC](https://students.canvas.ubc.ca/personalizing-your-canvas-dashboard/)). Google Classroom's homepage lists **Due soon (up to 5 items in the next 7 days) before Classes**. A module with no content hides itself automatically, and collapsed modules stay collapsed ([Google](https://support.google.com/edu/classroom/answer/17231999?hl=en)). Blackboard Ultra's Activity page is ordered **Important (overdue, with a count badge on the nav item), then Upcoming (top 5 in 7 days), then Today (next 24 hours, including institution-wide notices), then Recent** ([Anthology](https://help.anthology.com/blackboard/student/en/getting-started/activity-page.html)). Moodle 4.x's default dashboard is the Timeline and Calendar blocks, and the course list sits on a separate My courses page ([MoodleDocs](https://docs.moodle.org/405/en/My_courses)).

The newest design makes the direction clear. Canvas's opt-in widget dashboard, launched 25 May 2026, **moves course cards to their own Courses tab**. The main tab becomes a set of widgets: Coursework (Due, Missing and Submitted counts), To-do, Course grades with a "Show all grades" privacy toggle, Recent grades and feedback, Announcements filterable by read state, and People. Students can add, reorder and delete widgets ([Rutgers](https://canvas.rutgers.edu/2026/05/25/canvas-student-dashboard-changes/)). The navigation tiles are being demoted, and the work and outcome widgets are taking the home page.

SIS portals arrange things differently. They expose the same data, but each item usually gets its own tool. Infinite Campus's **Today** view combines the day's schedule with assignments due today or tomorrow. Schedule, Calendar, Grades, Attendance, Documents and **Fees** are separate menu items ([Infinite Campus](https://kb.infinitecampus.com/help/tools-in-campus-student)). PowerSchool is the exception: it lands directly on a **Grades and Attendance** table showing each course's term grades and absence and tardy counts ([MD district guide](https://md02215556.schoolwires.net/cms/lib/MD02215556/Centricity/Domain/258/PowerSchool%20Student%20Portal%20Overview.pdf)). Frappe Education's portal is organised as timetable, grades, fee history and payment, attendance with leave applications, and profile ([Frappe](https://docs.frappe.io/education/student-portal)).

The recurring micro-patterns are consistent across products:

- Time-bucketed due lists (Overdue, Today, This week, Later). Classroom's To-do page groups work as Assigned, Missing and Done ([Google](https://support.google.com/edu/classroom/answer/6020284)).
- Items the student can dismiss.
- Filter chips.
- Count badges.
- Course cards whose colour and nickname the student can change ([UBC](https://students.canvas.ubc.ca/personalizing-your-canvas-dashboard/)), with unread-activity icons ([UNLV](https://help.unlv.edu/TDClient/33/IT-Support-Portal/KB/Article/776/Dashboard-Overview)).
- Empty sections that hide themselves.

I found no official documentation of greeting headers or progress rings, so treat them as optional decoration, not convention.

## Fees split the field, and registration gating settles it

Products fall into two camps on fees. **Infinite Campus keeps Fees as a separate tool**, filtered by school year, with payment and recurring payments, and districts can hide it altogether ([Infinite Campus Fees](https://kb.infinitecampus.com/help/4bd6a4c)). LMSs have no fees at all. On the other side, **Schoolerp Ghana puts the current term's outstanding balance directly on the student dashboard**, next to recent academic activity and quick links ([Schoolerp Ghana](https://docs.schoolerpghana.com/en/main/manage/studentportal.html)). Nigerian university portals go further. Caleb University gives each student an **itemised invoice** (school fees, library, ICT, exams, lab, development levy, NHIA) showing paid against due, alongside a computed CGPA ([Caleb](https://portal.caleb.university/)).

The deciding factor for this system is a workflow, not a layout preference. At UI, students can register for courses only after paying all mandatory fees and levies ([UI 2025/2026 guideline](https://ui.edu.ng/sites/default/files/guideline%20for%20the%202025_2026%20academic%20session_0.pdf)). Unilorin follows the same rule, and students then pick courses from their department's list for their level and print a form for the Level Adviser to approve ([Unilorin procedure](https://unilorin.edu.ng/wp-content/uploads/2025/01/STUDENTS-REGISTRATION-PROCEDURE.pdf)). Portals also add recovery actions for failed payments: refresh status, regenerate fees, and view pay advice ([UI payment guide](https://ui.edu.ng/sites/default/files/PAYMENT%20NEW.pdf)). When fees block enrolment, hiding the balance on a separate page leaves the student unable to see why "Register courses" does not work. The right answer is both. Show a **compact fee status on the dashboard** that links to a **dedicated Fees page** with invoices, line items, payment history and receipts.

### Recommended student dashboard

| Position | Widget | Content, mapped to this data model | Precedent |
|---|---|---|---|
| Header | Greeting and context | Name, matric/ID, level, department, current session and semester | Nigerian portal term context |
| 1 (full width) | **Semester status strip** | Fees: paid / ₦X balance due [date]. Registration: not started / X of Y units / submitted. Approval: pending / approved | Fees-gate-registration rule (UI, Unilorin) |
| 2 (main) | Today / next class | Today's timetable slots, or "next class" if none remain | Infinite Campus Today |
| 2 (side) | **Quick actions** | Register courses (disabled with the reason shown until fees are paid), Pay fees, View results, Print course form | Schoolerp quick links |
| 3 (main) | Due and upcoming | Grouped as Overdue / This week / Later. Hidden when empty | Blackboard, Classroom |
| 3 (side) | Announcements | Latest 3–5, unread first, "View all" | Canvas Announcements widget |
| 4 | My courses this semester | Cards with code, title, units, teacher, department | Canvas cards, Moodle My courses |
| 5 | Results snapshot | Last semester GPA, CGPA, with a hide/reveal toggle | Canvas "Show all grades" |
| 6 | Calendar | Session and semester dates, registration and fee deadlines, exams | Moodle Calendar |
| Separate pages | Fees, Results/Transcript, Timetable, Profile, Documents | Itemised invoices and receipts; full history | Infinite Campus, Caleb |

Attendance and assignments appear in the products studied, but this system does not store them yet. Leave those slots out rather than rendering empty widgets, in line with Classroom's practice of hiding empty modules. On mobile, stack the sections in the order above and use a bottom tab bar (Home, Courses, Results, Fees, More). This mirrors the "More" menu in the Infinite Campus app ([Infinite Campus](https://kb.infinitecampus.com/help/tools-in-campus-student)). No vendor documents its responsive web reflow, so this part is inference.

## Admin dashboards lead with counts, fees and things to fix

openSIS publishes the most complete specification, and it works as a reference design. Summary cards show **Students, Staff and Parents counts**. Charts cover students by gender and ethnicity, attendance, lowest-GPA students, a current-month calendar and **Billing Insight (total collection year to date and by fee type)**. Widgets have an expand icon and link through to their module ([openSIS summary cards](https://help.opensis.com/portal/en/kb/articles/viewing-dashboard-summary-cards-and-charts)). An alerts dashlet surfaces missing attendance, new applications, course requests and unread messages. A Quick Add panel offers Send Message, Add Fees and similar shortcuts. All dashlets can be toggled in settings and are filtered by role permissions ([openSIS admin dashboard](https://help.opensis.com/portal/en/kb/articles/understanding-the-administrator-dashboard)).

openSIS's separate Billing & Fees dashboard is the strongest model for this system's invoices and payments. Its KPI cards are **"Collected Since" [start of year], "Overdue", and "Due in Next N days" (30, 60 or 90)**. Its charts are monthly Collected/Overdue/Due bars with year arrows, collection by fee type, **overdue amounts aged into under 30, 30, 60 and 90+ days**, and collection by payment method ([openSIS billing](https://help.opensis.com/portal/en/kb/articles/understand-the-billing-and-fees-dashboard)). OpenEduCat's KPI documentation names the same financial set: fee collection, outstanding fees, collection rate and revenue growth. It adds total students and new admissions, built from number-card, line, bar, pie and table widgets that can be rearranged by dragging ([OpenEduCat](https://newdocs.openeducat.org/dashboard/kpi-dashboard/)).

Where products document block order, it runs from summary to action to communication to feeds. Classe365's order is: overview, reports charts (past 7 days or a custom range), notice board, events and schedules, **latest payment transactions**, latest form submissions, birthdays, and directory search. It also supports hiding blocks and drag-to-reorder ([Classe365](https://docs.classe365.com/en/articles/13255821-admin-dashboard)). Fedena puts **approval items such as leave applications directly on the dashboard so managers act in place** ([Fedena](https://fedena.com/feature-tour/customizable-dashboard)). That matters, because a Capterra reviewer complains that Fedena's navigation is "links and links and links" ([Capterra](https://www.capterra.co.uk/software/126199/fedena-pro)). PowerSchool takes a different route: its Start Page is search-first, with School and Term menus in the toolbar and Students/Staff/Parents search as the main content ([TEAM Schools KB](https://teamschools.zendesk.com/hc/en-us/articles/115011564267-PowerSchool-Admin-Starting-with-the-Start-Page)).

### Recommended admin dashboard

| Row | Widgets | Notes |
|---|---|---|
| Header | Greeting, today's date, **session/semester switcher that drives every widget**, global search (students, teachers, invoices) | PowerSchool term menu and search-first approach; openSIS academic-period filters |
| 1: KPI cards (4–6) | Total students, teachers, active enrolments this semester, **fees collected this session, outstanding balance, overdue amount** | Each card links to a pre-filtered list. Optional delta badges ("+12 enrolments this week") |
| 2: Act | **Needs attention** (overdue invoices, full or near-full courses, students not enrolled this semester, pending approvals) next to **Quick actions** (Add student, Add teacher, Create course, Enrol student, Create invoice, Record payment) | openSIS Alerts and Quick Add; Fedena in-place approvals |
| 3: Analyse | Monthly collected vs outstanding (stacked or grouped bars) next to students by department/level (horizontal bars) | openSIS billing chart. Horizontal bars handle many categories |
| 4: Monitor | **Course capacity table** (enrolled/capacity bars, sorted by fullness) next to invoice ageing (4 buckets) | The capacity widget is extrapolation: no product documents one publicly |
| 5: Feed | Recent activity: payments, enrolments, new students, invoices issued, with relative timestamps | Classe365 latest payment transactions |
| 6: Plan | Calendar of session and semester start/end, registration window, invoice due dates; notice board | openSIS calendar; Classe365 notice board |

Two cautions follow from the evidence. First, attendance and grade widgets are very common (openSIS, Teachmint, Fedena), but this system has no such data, and placeholder charts look broken. Leave them out until the data exists. Second, the customisable dashlet system is the industry convention, but it is not required for a first version. A fixed, well-ordered layout gets most of the value. Vendors create a sense of "liveliness" through real-time claims (Fedena; openSIS "live" dashlets), transaction feeds and change indicators (OpenEduCat). Refetching on window focus plus delta badges achieves this without websockets.

## Single-school entry pages are sign-in desks, not sales pages

Vendor sites share a sales skeleton: login in the utility bar, a one-sentence hero with demo-first CTAs, a logo or stats strip, module cards, role routing, testimonials, FAQ and a closing CTA. Classter's hero promises "one record for every student, from first enquiry to final transcript" with "Book a demo" and "Take the tour" ([Classter](https://www.classter.com/)). Fedena follows its hero with a stats bar claiming **40,000+ schools in 200+ countries** ([Fedena](https://fedena.com/)). Two details from these sites carry over to a school portal. **Google Classroom shows sign-in in five places, including the hero itself** ([Google for Education](https://edu.google.com/workspace-for-education/classroom/)). Role routing (Alma's roles section, Google's audience tabs, Classter's role filters) also maps directly onto Student, Teacher and Staff entry points ([Alma](https://www.getalma.com/)).

Real institutional portals drop the sales layer. UC Davis's myucdavis has grouped menus (Academics, Finances and Jobs, Student Life, Resources), shows "Sign in" twice, **has no role picker** (members see more after signing in), carries an announcement, and offers "Contact an Expert" and "Help / Tour" ([myucdavis](https://my.ucdavis.edu/)). Toronto's ACORN has a skip link, links to sibling systems, Academics/Finances/Life menus, a primary "Login to ACORN" with an MFA note, and a **dated notice**: payments made 23 December 2026 will not post until after 6 January 2027. Its footer has contacts, accessibility and privacy links ([ACORN](https://www.acorn.utoronto.ca/)). Schoology's login confirms that one form for all roles is normal. It offers SSO and regular tabs, a school selector, forgot password and QR sign-in ([Schoology](https://app.schoology.com/login)).

The recommended landing page for this system follows that institutional pattern:

1. A skip link and header with the school crest, Academic calendar and Help links, and a persistent "Sign in" button.
2. A hero naming the school and its purpose (results, fees, courses), with the sign-in form or a large sign-in button in the hero itself.
3. Three role cards (Student, Teacher, Staff/Bursary), each listing two or three tasks it unlocks, all leading to the same form.
4. Task-verb quick links: Register courses, Check results, Pay school fees, Timetable, Academic calendar.
5. A static, dated notices and key-dates list.
6. A help block naming the ICT, bursary and registry contacts and their hours.
7. A minimal footer.

Pricing, logo walls, testimonials, demo CTAs and count-up counters are sales devices and add nothing here. Pick either "Sign in" or "Log in" and use it everywhere: the live sites mix "Login" and "Sign in", and consistency matters more than the choice.

Motion should never delay the form. Classter gives its animated product demos **"Pause the animation" and "Replay the draft" controls** ([Classter](https://www.classter.com/)). Accessibility guidance favours subtle animation ([Primer](https://primer.style/accessibility/design-guidance/motion-and-animation)) and recommends **replacing slides and parallax with fades under reduced motion rather than removing every transition** ([Smashing Magazine](https://www.smashingmagazine.com/2021/10/respecting-users-motion-preferences/)). A static notices list avoids the pause-control requirement that an auto-advancing carousel would trigger.

## Conclusion

All three surfaces point to the same design principle: **put the blocking state above the informative state**. For students in a fee-gated registration system, the most important thing on screen is not a course card or a GPA. It is whether they are cleared to register and what to do if they are not. For admins, it is which invoices are overdue and which courses are full, ahead of any chart. For visitors, it is the sign-in form and the next deadline. The LMS world (Canvas, Classroom, Blackboard) has spent years refining "what's due" lists. The African ERP and Nigerian portal world has the fee-and-registration status model that LMSs lack. This system needs both, joined by a single session/semester context that every widget respects.

Two evidence gaps remain. I found no screen-level layout for a Nigerian university dashboard such as UNILAG, UI or Covenant, so the status-strip design is synthesised from their documented procedures, not copied from a live screen. The course-capacity widget also has no documented precedent. Both are worth validating with real students and bursary staff before the layout is fixed.

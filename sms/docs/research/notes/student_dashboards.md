# Student portal dashboard layouts (live products, 2024-2026)

Research date: 2026-12-12. Most sources are official help pages (Instructure, Google, Anthology/Blackboard, Moodle, Schoology, Infinite Campus) plus university and district IT guides. Nigerian portal and ERP coverage relies more on secondary sources, and those are flagged.

## What widgets/sections appear on the student home/dashboard in each product?

### Takeaway
Every major LMS home page is built from the same four parts: (1) a cross-course "what's due" list (To Do, Due soon, Timeline, Upcoming, Important), (2) course tiles or cards for getting into each course, (3) recent grades and feedback, and (4) announcements or an activity feed. SIS and ERP portals (Infinite Campus, PowerSchool, Nigerian university portals) also have Today/Schedule, Grades/Results, Attendance and Fees, but each of those usually gets its own tool or page. They are seldom all on one page.

### Cited Findings

**Canvas (Instructure), classic dashboard**
- There are three dashboard views: Card View (the default), List View and Recent Activity, chosen from a dashboard options menu — [Ohio University guide](https://help.ohio.edu/TDClient/30/Portal/KB/Article/820/Organizing-your-Canvas-Dashboard)
- Card View shows a card for each favourited course. A card can show up to four icons for the main kinds of course activity (for example announcements, assignments, discussions) — [UNLV Dashboard Overview](https://help.unlv.edu/TDClient/33/IT-Support-Portal/KB/Article/776/Dashboard-Overview); [Instructure student dashboard guide](https://community.instructure.com/en/kb/articles/662812-how-do-i-use-the-dashboard-as-a-student)
- Students can change a card's colour and give the course a nickname — [UBC Personalizing your Canvas dashboard](https://students.canvas.ubc.ca/personalizing-your-canvas-dashboard/); [Wharton guide](https://support.wharton.upenn.edu/help/how-to-customize-your-canvas-dashboard)
- The right sidebar in Card and Recent Activity views holds, from top to bottom: **To Do** (assignments still to complete, each dismissible with an X), **Coming Up** (assignments and events in roughly the next 7 days), **Recent Feedback** (graded work with instructor feedback from the last 4 weeks), and a **View Grades** button — [Instructure To Do/sidebar doc](https://community.canvaslms.com/docs/DOC-8345); [UBC](https://students.canvas.ubc.ca/personalizing-your-canvas-dashboard/); [Newcastle University](https://www.ncl.ac.uk/learning-and-teaching/digital-technologies/canvas/navigation/dashboard/)
- Sources disagree on Coming Up. UBC and Newcastle say it covers 7 days. Another guide says it shows "up to 20 items ordered by date" — [UBC](https://students.canvas.ubc.ca/personalizing-your-canvas-dashboard/); [Tasmania DoE CanvasHelp PDF](https://publicdocumentcentre.education.tas.gov.au/library/Shared%20Documents/CanvasHelp-Using-the-Dashboard-Student.pdf)

**Canvas, new widget dashboard (opt-in from 25 May 2026)**
- The new student dashboard has two tabs: **Dashboard**, which holds the widgets, and **Courses**, which holds only the course cards. Students opt in with "Switch to new dashboard view" and can go back to the classic view. It is limited to users who have only a student role — [Rutgers Canvas, 25 May 2026](https://canvas.rutgers.edu/2026/05/25/canvas-student-dashboard-changes/)
- Widgets:
  - **Coursework**: counts of Due, Missing and Submitted work, filterable by course or status, with assignments opening directly.
  - **To-Do list**
  - **Course grades**: per-course grade, a "Show all grades" toggle to hide or reveal grades, and a View Gradebook link.
  - **Recent grades and feedback**
  - **Announcements**: filterable by Read, Unread or All.
  - **People**: filter by course or role and message someone.
  - **Feedback**
  
  Customise mode supports Add, drag to reorder, Delete and Save — [Rutgers](https://canvas.rutgers.edu/2026/05/25/canvas-student-dashboard-changes/)
- The default widget order was not documented in that source.

**Google Classroom (current homepage help article)**
- The student homepage modules, in the order the help page lists them:
  1. **Due soon**: up to 5 assignments due in the next 7 days across all classes, each clicking straight to the work.
  2. **Learn with Gemini**: shown only to eligible users.
  3. **Class learning tools**: AI tools the teacher assigned, shown only to eligible users.
  4. **Classes**: active class cards. Hidden classes appear when the module is expanded.
  
  Each module can be collapsed, and Classroom remembers that choice — [Google: Navigate your Classroom Homepage](https://support.google.com/edu/classroom/answer/17231999?hl=en)
- **Empty state:** a module with no content "automatically hides from your homepage" — [Google](https://support.google.com/edu/classroom/answer/17231999?hl=en)
- A separate **To-do** page groups work as Assigned, Missing and Done, filterable by class. Assigned work is split into no due date, this week, next week and later — [Google support 6020284](https://support.google.com/edu/classroom/answer/6020284); [Alice Keeler, 2021 (older)](https://alicekeeler.com/2021/03/22/students-find-missing-work-in-google-classroom/)
- Older guides say class cards show work due within a week (title and due date, up to 3 items). That layout may predate the current homepage — [search summary of district guides; older](https://support.iusd.org/hc/en-us/articles/53985908012051-Google-Classroom-Student-Navigation)

**Blackboard Learn Ultra (Anthology), Activity page / Activity Stream**
- The institution decides whether the Activity page is the first page students see after logging in — [Anthology student help: Activity page](https://help.anthology.com/blackboard/student/en/getting-started/activity-page.html)
- Sections, in order:
  - **Important**: overdue assignments, tests and graded discussions. The count shows as a badge on the Activity nav item, and items can be dismissed.
  - **Upcoming**: the top 5 events in the next 7 days, with "Show More". The section is hidden when nothing is scheduled.
  - **Today**: anything happening or due in the next 24 hours, including institution-wide emergency notices and announcements.
  - **Recent**: Today items from the past 7 days.
  
  Source: [Anthology](https://help.anthology.com/blackboard/student/en/getting-started/activity-page.html)
- The filter menu offers Show All, Assignments and Tests, and Grades and Feedback. The stream also shows new content, posted grades, grade changes and course events — [Anthology](https://help.anthology.com/blackboard/student/en/getting-started/activity-page.html)
- Base navigation (left rail) includes Activity, Courses, Calendar, Messages, Grades and Tools, plus the institution page — [Trinity College Dublin student guide](https://www.tcd.ie/itservices/vle/student-guides/getting-started/blackboard-base-navigation/); [Anthology Getting Started](https://help.anthology.com/blackboard/student/en/getting-started.html)

**Moodle 4.x**
- The default Dashboard (4.0 and later) has the **Timeline** block (activities with deadlines across enrolled courses) and the **Calendar**. **Recently accessed items** is available from the block drawer — [MoodleDocs 4.5 Dashboard](https://docs.moodle.org/405/en/Dashboard); [MoodleDocs 4.0 Dashboard](https://docs.moodle.org/400/en/Dashboard)
- **My courses** is a separate page in the main navigation that shows the **Course overview** block (all enrolled courses). Users can choose whether Dashboard or My courses is their home page under Preferences > Home page — [MoodleDocs 4.5 My courses](https://docs.moodle.org/405/en/My_courses)
- Sites upgraded from older versions keep their old dashboard blocks, so real-world Moodle dashboards vary — [MoodleDocs My Moodle](https://docs.moodle.org/404/en/My_Moodle)
- University guides recommend putting Recently accessed courses above Course overview. Users can drag blocks around in Edit mode — [UNSW Moodle dashboard](https://www.unsw.edu.au/teaching/technology-and-media/educational-technology/edtech-resources/moodle-dashboard)

**Schoology (PowerSchool)**
- The home page has two views. **Recent Activity**, a feed from courses and groups filterable by Most Recent, Updates or Polls, is the default. Students can switch to **Course Dashboard**, a grid of course tiles that can be dragged to reorder — [Schoology: Home Page (Students)](https://support.schoology.com/hc/en-us/articles/201001203-Home-Page-Students-); [Schoology Course Dashboard](https://support.schoology.com/hc/en-us/articles/115004435948-Course-Dashboard)
- The right column shows **Upcoming** (events, assignments, tests or quizzes and discussions that have due dates) along with overdue items. Some versions label it "Reminders & Upcoming" — [Fort Bend ISD guide](https://www.fortbendisd.com/cms/lib/TX01917858/Centricity/domain/74/1.%20teaching%20and%20learning/schoology%20webpage/Navigating%20Within%20Schoology.pdf); [Cleveland Metro guide](https://www.clevelandmetroschools.org/cms/lib/OH01915844/Centricity/Domain/6624//Tech/Student_Guide_for_Navigating_Schoology.pdf)

**PowerSchool Student/Parent portal (SIS)**
- Logging in lands on **Grades and Attendance**: a table of each course with term grades and absence/tardy counts. Nearby navigation includes Grade History, Attendance History, email notification settings, teacher comments, School Bulletin and Forms. Labels and placement differ by district and version — [Boston Prep student portal guide SY25](https://www.bostonprep.org/uploads/files/powerschool-student-portal-guide-sy25.pdf); [MD district PowerSchool Student Portal Overview](https://md02215556.schoolwires.net/cms/lib/MD02215556/Centricity/Domain/258/PowerSchool%20Student%20Portal%20Overview.pdf); [Cal Schools KB](https://ccskb.calschools.org/books/parent-and-student-portals/export/html)

**Infinite Campus, Campus Student**
- **Today** shows the student's schedule for the current day and lists assignments due today or tomorrow — [Infinite Campus KB (search result summary)](https://kb.infinitecampus.com/help/tools-in-campus-student)
- **Schedule** lists each term's classes with period times, teacher and room — [Infinite Campus KB](https://kb.infinitecampus.com/help/tools-in-campus-student)
- **Fees** is a **separate tool**. It lists fees by school year (for example lab, field trip and athletics), lets students pay, and offers recurring payments under My Accounts. Whether it appears at all depends on district settings — [Infinite Campus: Fees (Student)](https://kb.infinitecampus.com/help/4bd6a4c)
- The other tools are Calendar, Assignments, Grades, Grade Book Updates, Attendance, Academic Plan, Documents and Message Center. Navigation is a left menu on the web and a "More" menu in the app — [Infinite Campus Tools in Campus Student](https://kb.infinitecampus.com/help/tools-in-campus-student). I could not read the full tool list on that page because it is very long, so this list is partly from search summaries.

**School ERPs**
- **Frappe/ERPNext Education** student portal: timetable, grades, fee history and payment, attendance (with leave application), and profile — [Frappe Education Student Portal](https://docs.frappe.io/education/student-portal)
- **Schoolerp Ghana** student portal dashboard: outstanding fees balance for the current term, recent academic activity, and quick links. This is an example of fees shown **on** the dashboard — [Schoolerp Ghana docs](https://docs.schoolerpghana.com/en/main/manage/studentportal.html)
- **Fedena**: the feature tour lists timetable, attendance, examinations and parent notifications, but gives no description of the student dashboard layout — [Fedena Feature Tour](https://msb-io.github.io/Fedena/Feature-Tour.html)

**Nigerian university portals**
- The typical portal functions are school fee payment, semester course registration, hostel accommodation requests, verified semester results, CGPA breakdown and transcript requests — [myportal.uam.edu.ng (Univ. of Agriculture Makurdi)](https://myportal.uam.edu.ng/)
- Caleb University's portal gives each student an itemised invoice listing school fees, library, ICT, exams, lab, development levy and NHIA, showing what has been paid and what is still due. It also keeps the full academic record and computes CGPA — [Caleb University portal](https://portal.caleb.university/)
- **Fees gate registration.** At Unilorin the portal allows course registration only after school fees are paid. At UI, students can register only after all mandatory fees and levies are paid — [Unilorin Students Registration Procedure 2025](https://unilorin.edu.ng/wp-content/uploads/2025/01/STUDENTS-REGISTRATION-PROCEDURE.pdf) (search summary; PDF text not extractable); [UI 2025/2026 session guideline](https://ui.edu.ng/sites/default/files/guideline%20for%20the%202025_2026%20academic%20session_0.pdf)
- Students choose courses from the department's list for their level, then print a preliminary course registration form for the Level Adviser to approve — [Unilorin procedure (search summary)](https://unilorin.edu.ng/wp-content/uploads/2025/01/STUDENTS-REGISTRATION-PROCEDURE.pdf)
- For failed payments, the portals offer refresh payment status, regenerate fees and view pay advice — [MySchoolGist on UNILAG, secondary](https://myschoolgist.com/news/important-update-for-unilag-students-2025/); [UI payment PDF](https://ui.edu.ng/sites/default/files/PAYMENT%20NEW.pdf)
- A hostel application needs a registration number, which comes after paying the registration fee — [KUST Wudil](https://kustwudil.edu.ng/node/205)

### Inferences
- For this SMS, the closest models are an LMS "what's due" pattern (from Canvas, Classroom or Blackboard) combined with a Nigerian portal's term-status pattern: fees status, then registration status, then results.
- The student's current semester **status** (fees paid?, courses registered?, adviser approved?) is a natural top-of-page item for this domain, because registration is gated on fees in real Nigerian portals.

### Gaps
- I could not extract the text of the RSU eCampus Aspire student manual or the Unilorin procedure PDFs, so I have no screen-level dashboard layout for a specific Nigerian portal. UNILAG, UI and Covenant dashboard screenshots or official guides were not found.
- Teachmint and Classter student dashboards were not covered by any source I found.
- PowerSchool has no current official doc; only district guides were available.

## What is the typical order/priority (above the fold vs secondary vs separate pages)?

### Takeaway
At the top: due or overdue work and today's items. Next: course cards or tiles. Then grades, feedback and announcements in a secondary column. Fees, profile, documents, full grade history and the academic plan go on separate nav pages. SIS products such as PowerSchool are the exception: they open straight onto grades and attendance.

### Cited Findings
- Blackboard puts **Important** (overdue) first, then Upcoming (7 days), then Today (24 hours), then Recent — [Anthology](https://help.anthology.com/blackboard/student/en/getting-started/activity-page.html)
- Google Classroom lists **Due soon** before **Classes** on the homepage — [Google](https://support.google.com/edu/classroom/answer/17231999?hl=en)
- Canvas classic puts course cards in the main column and To Do, Coming Up and Recent Feedback in the right sidebar. Grades are behind a button — [Instructure](https://community.canvaslms.com/docs/DOC-8345)
- The new Canvas dashboard moves course cards to their own **Courses** tab. The main Dashboard tab becomes work, grades and announcements widgets — [Rutgers](https://canvas.rutgers.edu/2026/05/25/canvas-student-dashboard-changes/)
- Moodle 4.x likewise splits the deadline-centred Dashboard (Timeline, Calendar) from the course-list page (My courses / Course overview) — [MoodleDocs My courses](https://docs.moodle.org/405/en/My_courses)
- Infinite Campus **Today** puts today's schedule together with assignments due today or tomorrow — [Infinite Campus KB](https://kb.infinitecampus.com/help/tools-in-campus-student)
- PowerSchool's landing page is Grades and Attendance — [MD district guide](https://md02215556.schoolwires.net/cms/lib/MD02215556/Centricity/Domain/258/PowerSchool%20Student%20Portal%20Overview.pdf)

### Inferences
- A suggested order for this SMS, synthesised from the above:
  1. Greeting plus the semester status strip (fees, registration, adviser approval).
  2. Today's classes or next class, plus due work.
  3. Announcements.
  4. Registered courses for the semester as cards, showing teacher and department.
  5. Latest results or GPA and CGPA, plus attendance %.
  6. Calendar.
  
  Full fee statements, payment history, profile, documents and transcripts go on separate pages.

### Gaps
- None of the vendors publish a pixel-level "above the fold" spec. The order comes from help-page listings.

## Are fees/payments shown on the main student dashboard or on a separate page?

### Takeaway
It varies by product type. US K-12 SIS and LMS products keep fees off the home page (Infinite Campus has a separate Fees tool, and the LMSs have no fees at all). Some ERPs and African portals show an outstanding balance on the dashboard and keep invoices and payment on a dedicated page.

### Cited Findings
- **Separate:** Infinite Campus Fees is its own tool with a school-year filter, payment and recurring payments under My Accounts, and districts can hide it — [Infinite Campus Fees (Student)](https://kb.infinitecampus.com/help/4bd6a4c)
- **Separate:** Frappe Education lists fee history and payment as a portal section — [Frappe](https://docs.frappe.io/education/student-portal)
- **On the dashboard:** Schoolerp Ghana shows the outstanding fees balance for the current term on the student dashboard — [Schoolerp Ghana](https://docs.schoolerpghana.com/en/main/manage/studentportal.html)
- **Itemised invoice page:** Caleb University shows itemised components and the paid versus due amount — [Caleb portal](https://portal.caleb.university/)
- Nigerian portals make fee payment a prerequisite step before course registration — [UI guideline](https://ui.edu.ng/sites/default/files/guideline%20for%20the%202025_2026%20academic%20session_0.pdf)

### Inferences
- A good fit for this SMS: put a compact "Fees: paid / balance ₦X due [date]" card or status chip on the dashboard, linking to a separate Fees page with invoices, payment history and receipts. Because registration depends on fees, the status has to be visible on the dashboard.

### Gaps
- I found no source showing how UNILAG, UI or Covenant lay out fees on their actual dashboard home.

## Common UI patterns (cards, colour, progress, timelines, feeds, empty states, quick actions, greeting)

### Takeaway
The recurring patterns are colour-coded course cards with user-set colour and nickname, a time-bucketed due list (Overdue/Important, Today, This week, Later), a count badge on the nav item, dismissible items, filter chips, collapsible modules, a hide-or-reveal toggle for grades, and empty sections that hide themselves.

### Cited Findings
- Course card colour and nickname customisation in Canvas — [UBC](https://students.canvas.ubc.ca/personalizing-your-canvas-dashboard/)
- Activity icons with unread counts on Canvas cards — [UNLV](https://help.unlv.edu/TDClient/33/IT-Support-Portal/KB/Article/776/Dashboard-Overview)
- Drag-to-reorder course tiles in Schoology and widgets in new Canvas — [Schoology Course Dashboard](https://support.schoology.com/hc/en-us/articles/115004435948-Course-Dashboard); [Rutgers](https://canvas.rutgers.edu/2026/05/25/canvas-student-dashboard-changes/)
- Time-bucketed lists: Blackboard Important / Upcoming / Today / Recent, and Classroom To-do grouped by missing / this week / next week / later — [Anthology](https://help.anthology.com/blackboard/student/en/getting-started/activity-page.html); [Google 6020284](https://support.google.com/edu/classroom/answer/6020284)
- A count badge for overdue items on the nav — [Anthology](https://help.anthology.com/blackboard/student/en/getting-started/activity-page.html)
- Due, Missing and Submitted count tiles (Canvas Coursework widget) — [Rutgers](https://canvas.rutgers.edu/2026/05/25/canvas-student-dashboard-changes/)
- A "Show all grades" privacy toggle for grades on the dashboard — [Rutgers](https://canvas.rutgers.edu/2026/05/25/canvas-student-dashboard-changes/)
- Dismiss buttons on To Do and Important items — [Instructure](https://community.canvaslms.com/docs/DOC-8345); [Anthology](https://help.anthology.com/blackboard/student/en/getting-started/activity-page.html)
- Empty modules hide themselves (Classroom, and Blackboard Upcoming) — [Google](https://support.google.com/edu/classroom/answer/17231999?hl=en); [Anthology](https://help.anthology.com/blackboard/student/en/getting-started/activity-page.html)
- Collapsible modules whose state persists — [Google](https://support.google.com/edu/classroom/answer/17231999?hl=en)
- Quick links or actions on the ERP dashboard — [Schoolerp Ghana](https://docs.schoolerpghana.com/en/main/manage/studentportal.html)

### Inferences
- Quick actions suited to this SMS: Register courses (disabled until fees are paid, with the reason shown), Pay fees, View results, Print course form.

### Gaps
- I found no official source that documents a greeting header ("Good morning, Ada") or progress rings in these products. Moodle's Course overview progress bars are commonly seen, but I did not verify them in the docs I read.

## Mobile layout patterns

### Takeaway
Little official documentation exists. The products send mobile users to native apps that offer the same features plus push notifications. The web layouts with a sidebar (Canvas, Schoology) are guides that tend to collapse the sidebar into a single column, but I could not confirm that from vendor docs.

### Cited Findings
- The Blackboard app lets students open courses, submit work, check grades and see announcements. Push notifications need the app — [Anthology Getting Started](https://help.anthology.com/blackboard/student/en/getting-started.html); [Anthology Activity page](https://help.anthology.com/blackboard/student/en/getting-started/activity-page.html)
- The Infinite Campus app puts extra tools under a "More" menu — [Infinite Campus Tools in Campus Student](https://kb.infinitecampus.com/help/tools-in-campus-student) (partly from search summary)

### Inferences
- For a responsive web SMS: stack the sections as status strip, today/next class, due work, announcements, courses, results. Use a bottom tab bar (Home, Courses, Results, Fees, More), following the app "More" pattern.

### Gaps
- I found no official screenshots or specs for Canvas Student, Classroom or Moodle app home layouts within the tool budget.

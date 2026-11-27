/*
  Gopi Kosuri — portfolio content
  ------------------------------------------------------------
  Edit this file to update the site. No other file needs to change
  for new projects, metrics, skills, jobs or contact details.

  Source of truth used for this version: Gopi's live LinkedIn profile
  (read Nov 26, 2026). Resume PDF was not supplied; see "resumeUrl".
*/
window.PORTFOLIO = {
  person: {
    name: "Gopi Varaprasad Kosuri",
    shortName: "Gopi Varaprasad Kosuri",
    monogram: "GK",
    titles: "QA Engineer | Software Test Engineer | QA Analyst",
    availability: "Available for QA opportunities",
    headline: ["Testing beyond the happy path.", "Building confidence in quality."],
    intro:
      "QA Engineer testing live commerce workflows across web and mobile, including payments, POS, refunds, auctions and Android NFC. I validate work against requirements, investigate defects down to the failed request, and follow complete user journeys across connected modules.",
    location: "San Francisco Bay Area, California",
    flexibility: "Open to roles across California and the United States",
    email: "gopivaraprasad1510@gmail.com",
    linkedin: "https://www.linkedin.com/in/gopi-kosuri-qa",
    github: "", // add a verified GitHub URL to show the icon
    // Put your resume PDF at /resume/Gopi_Kosuri_Resume.pdf on your host,
    // then set: resumeUrl: "resume/Gopi_Kosuri_Resume.pdf"
    resumeUrl: "resume/Gopi_Kosuri_Resume.pdf"
  },

  focusAreas: [
    "Manual and functional testing",
    "End-to-end workflow validation",
    "Payment and POS testing",
    "Web and mobile testing",
    "Defect investigation and release readiness"
  ],

  metrics: [
    { value: "700+", label: "Jira tickets validated and retested", note: "WRTH" },
    { value: "200+", label: "Defects documented", note: "WRTH" },
    { value: "90", label: "High-severity findings", note: "WRTH" },
    { value: "35", label: "Accessibility findings", note: "BrowserStack proof of concept" }
  ],
  metricsSecondary: [
    "Android NFC flows validated on 5 devices",
    "NFC process demonstrated to about 30 to 40 attendees"
  ],
  metricsNote: "Figures come from Gopi's own work records and are not independently audited.",

  caseStudies: [
    {
      id: "payments-pos",
      title: "Payment and POS quality assurance",
      category: "Professional · WRTH",
      summary: "Validating Stripe-connected payments, POS transactions and refunds in a live commerce platform, where one silent failure costs a vendor real money.",
      tags: ["Payments", "POS", "Stripe", "Negative testing"],
      overview: "WRTH runs commerce workflows for events and vendors. Payment, POS and refund flows were tested as part of day-to-day ticket validation and full end-to-end runs.",
      classification: "Professional work at WRTH. Details are kept high level to protect company information.",
      objective: "Confirm that money moves correctly through every path a buyer and vendor can take, and that failures are visible, recoverable and reported.",
      responsibilities: ["Validate payment and POS tickets against PRDs and acceptance criteria", "Run end-to-end checks from purchase through refund and settlement", "Investigate failures and document reproducible defects", "Retest fixes and run regression on connected flows"],
      scope: ["Stripe-connected payment flows", "POS transactions", "Full and partial refunds", "Fee calculations", "Settlement visibility for vendors"],
      methodology: ["Happy-path and negative testing", "Boundary checks on amounts and quantities", "End-to-end runs that cross modules", "Fix verification followed by targeted regression"],
      tools: ["Jira", "Chrome DevTools", "Jam.dev"],
      risks: ["A payment that appears successful to the buyer but never reaches the vendor", "Refunds that change totals inconsistently", "Fixes in one flow breaking another"],
      scenarios: ["Complete a purchase, then confirm the order, receipt and vendor record all agree", "Decline or interrupt a payment and confirm nothing is half-saved", "Issue a refund and confirm totals and fees update everywhere they appear"],
      findings: ["Critical workflow blockers in payment processing", "Data mismatches between screens", "Error handling gaps on failed transactions"],
      outcomes: ["Payment and POS blockers documented and escalated to engineering", "Counts are included in WRTH totals (200+ defects, 90 high-severity) and are not published separately"],
      skills: ["Payment testing", "End-to-end testing", "Defect investigation", "Regression testing"],
      lessons: ["Check the money in every place it is shown, not just the confirmation screen.", "A fix in checkout is a reason to retest refunds."]
    },
    {
      id: "nfc",
      title: "Android NFC testing",
      category: "Professional · WRTH",
      summary: "Validating NFC read, write, rewrite and verification flows across five Android devices, then turning the process into a guide others could follow.",
      tags: ["Android", "NFC", "Mobile", "Documentation"],
      overview: "NFC tags connect physical items to their digital records. The flows were tested on real Android hardware and documented for non-technical users.",
      classification: "Professional work at WRTH.",
      objective: "Confirm tags can be read, written, rewritten and verified reliably across different Android devices.",
      responsibilities: ["Test NFC read, write, rewrite and verification flows", "Compare behavior across devices", "Write an illustrated operations guide", "Demonstrate the process to attendees"],
      scope: ["NFC read operations", "NFC write operations", "Tag rewriting", "URL validation", "Buyer-side verification", "Device compatibility"],
      methodology: ["Device-by-device execution of the same flows", "Exploratory testing of interrupted reads and writes", "Evidence capture for each device"],
      tools: ["Android devices (5)", "Jira", "Jam.dev"],
      risks: ["Behavior that works on one device and fails on another", "A rewritten tag pointing to the wrong record", "Users unsure how to hold or scan the tag"],
      scenarios: ["Write a tag, read it back on a different device and confirm the link opens the right record", "Rewrite an existing tag and confirm the old link no longer resolves", "Move the phone away mid-write and confirm the app reports it clearly"],
      findings: ["Device compatibility differences", "Usability issues in the scan and write steps"],
      outcomes: ["Flows validated on 5 Android devices", "Illustrated operations guide written", "Process demonstrated to about 30 to 40 attendees"],
      skills: ["Mobile testing", "Hardware testing", "Technical documentation", "Exploratory testing"],
      lessons: ["Real devices surface problems emulators hide.", "Good documentation is part of quality, not an extra."]
    },
    {
      id: "event-vendor",
      title: "Event and vendor end-to-end testing",
      category: "Professional · WRTH",
      summary: "Following Event Organizer and Vendor journeys from onboarding to settlement, because the bugs that matter live in the handoffs between modules.",
      tags: ["End-to-end", "Workflows", "Regression", "Inventory"],
      overview: "Organizers and vendors move through many connected modules. Testing each screen alone misses the problems that appear when data passes from one step to the next.",
      classification: "Professional work at WRTH.",
      objective: "Confirm a full organizer and vendor journey works in order, out of order, and after fixes elsewhere in the product.",
      responsibilities: ["Run full journeys across modules", "Validate tickets against requirements", "Report requirement gaps", "Retest and run regression after fixes"],
      scope: ["User onboarding", "Event creation", "Vendor workflows", "Inventory submission and approval", "Payments and POS", "Refunds"],
      methodology: ["End-to-end runs with realistic data", "Happy-path and negative testing", "Cross-module dependency checks", "Regression after each fix"],
      tools: ["Jira", "Chrome DevTools", "Jam.dev"],
      risks: ["Data from one step not carried to the next", "Steps done out of order leaving records in a bad state", "Flows blocked by defects upstream"],
      scenarios: ["Submit inventory, approve it, sell it at POS and confirm the vendor sees the sale", "Edit an event after vendors join and confirm their records update", "Attempt a step before its prerequisite and confirm the app prevents it"],
      findings: ["Cross-module data issues", "Requirement gaps in PRDs", "Workflow blockers in core journeys"],
      outcomes: ["Part of 700+ Jira tickets validated and retested at WRTH", "Blocked steps were reported as blocked, not marked as passed"],
      skills: ["End-to-end testing", "Requirements analysis", "Regression testing", "Risk-based testing"],
      lessons: ["Test the handoff, not only the screen.", "A blocked step is a finding, not a skip."]
    },
    {
      id: "accessibility",
      title: "BrowserStack and accessibility testing",
      category: "Professional · WRTH",
      summary: "A BrowserStack proof of concept on the auction experience that produced 35 documented accessibility findings.",
      tags: ["Accessibility", "BrowserStack", "Cross-browser", "Usability"],
      overview: "A proof of concept to see how BrowserStack could support testing across browsers and devices, with an accessibility review of the auction experience.",
      classification: "Professional work at WRTH. This was an accessibility review, not a full WCAG compliance audit.",
      objective: "Find accessibility and usability barriers in the auction experience and show how BrowserStack fits the QA process.",
      responsibilities: ["Run the proof of concept in BrowserStack", "Review the auction experience for accessibility issues", "Document each finding with evidence"],
      scope: ["Cross-browser checks", "Device checks within the proof of concept", "Accessibility evaluation", "Usability observations"],
      methodology: ["Guided review of key auction screens", "Keyboard and visual checks", "Evidence for each finding"],
      tools: ["BrowserStack", "Chrome DevTools"],
      risks: ["Users who rely on keyboards or screen readers being unable to bid", "Layouts that break on some browsers"],
      scenarios: ["Reach and use every bidding control with the keyboard only", "Check that text and controls stay readable at different sizes", "Compare key screens across browsers"],
      findings: ["Accessibility barriers", "Usability issues"],
      outcomes: ["35 accessibility findings documented", "No claim of full WCAG compliance is made"],
      skills: ["Accessibility testing", "Cross-browser testing", "BrowserStack"],
      lessons: ["Accessibility issues are functional issues for the people they block."]
    },
    {
      id: "auction",
      title: "Auction platform testing",
      category: "Professional · WRTH",
      summary: "Functional and requirements testing of organizer and bidder workflows across the auction lifecycle.",
      tags: ["Auctions", "Functional", "Requirements", "UX"],
      overview: "Auctions involve two sides, organizers and bidders, acting on the same item at the same time. Testing covered both sides and the rules between them.",
      classification: "Professional work at WRTH. Areas not fully tested are listed as unverified.",
      objective: "Confirm the auction behaves correctly for organizers and bidders and that the product matches its requirements.",
      responsibilities: ["Test organizer and bidder workflows", "Review requirements and flag gaps", "Document defects and product gaps"],
      scope: ["Auction lifecycle", "Organizer workflows", "Bidder workflows", "User experience"],
      methodology: ["Functional testing against requirements", "Exploratory testing of edge cases", "Requirement gap analysis"],
      tools: ["Jira", "BrowserStack", "Chrome DevTools"],
      risks: ["Bids accepted or rejected against the rules", "Organizer and bidder views disagreeing", "Unclear states confusing users"],
      scenarios: ["Place a bid at the exact minimum increment and just below it", "Change an auction setting while bidding is open", "Compare what organizer and bidder see after each action"],
      findings: ["Defects in auction workflows", "Product and requirement gaps", "Accessibility findings (see the accessibility case study)"],
      outcomes: ["Defects and gaps documented and reported", "Counts are included in WRTH totals and not published separately", "Unverified: high-load and concurrent bidding behavior"],
      skills: ["Functional testing", "Requirements analysis", "Exploratory testing"],
      lessons: ["Two-sided products need both sides checked after every action."]
    },
    {
      id: "jmeter",
      title: "Apache JMeter performance testing",
      category: "Independent project",
      summary: "Load tests on the public ReqRes demo application, ramping from 50 to 250 concurrent users and reading the results.",
      tags: ["JMeter", "Performance", "Load testing", "Reporting"],
      overview: "An independent project to practise performance testing on a public demo site. This is not enterprise production experience.",
      classification: "Independent project, Sep 2025.",
      objective: "Measure how the demo application responds as load grows and report where it slows down.",
      responsibilities: ["Design the test plan", "Configure users, ramp-up and think time", "Run the tests and analyze the reports"],
      scope: ["Home page", "Dashboard page", "Templates page"],
      methodology: ["Stepped load from 50 to 250 concurrent users", "30 to 35 second ramp-up", "1 to 3 second think time", "Assertions, timers and multi-step flows"],
      tools: ["Apache JMeter"],
      risks: ["Response times rising sharply under load", "Errors appearing only at higher user counts"],
      scenarios: ["Run 50 users and record a baseline", "Increase to 250 users and compare P95 and error rate", "Repeat multi-step flows with think time"],
      findings: ["Latency spikes under higher load"],
      outcomes: ["System stayed stable but showed latency spikes at higher load", "Analyzed average response time, P95, throughput and error rate"],
      skills: ["Performance testing", "Load testing", "Results analysis"],
      lessons: ["Averages hide spikes; P95 tells you what slow users feel."]
    },
    {
      id: "operating-plan",
      title: "QA Operating Plan and release readiness",
      category: "Professional · WRTH",
      summary: "Writing the team's QA Operating Plan: who tests what, how severe a bug is, when a release is ready, and how quality is reported.",
      tags: ["Test planning", "Release gates", "Severity", "Process"],
      overview: "As the QA team grew, it needed shared rules. The QA Operating Plan set them down in one place.",
      classification: "Professional work at WRTH.",
      objective: "Give QA, product and engineering one shared way to plan testing, classify defects and decide release readiness.",
      responsibilities: ["Write the QA Operating Plan", "Define test ownership", "Define severity classification", "Define release gates, test data management and reporting"],
      scope: ["Test ownership", "Defect severity classification", "Release gates", "Test data management", "Quality reporting"],
      methodology: ["Documenting current practice", "Defining clear criteria for each decision", "Aligning with product and engineering"],
      tools: ["Jira", "Shared documentation"],
      risks: ["Bugs rated differently by different people", "Releases going out without agreed checks", "Unclear ownership of test areas"],
      scenarios: ["Decide whether a defect blocks release using the severity rules", "Check a release candidate against the gates", "Assign ownership for a new feature area"],
      findings: ["Process gaps addressed by the plan"],
      outcomes: ["QA Operating Plan written and shared with the team", "No business outcomes are claimed beyond the plan itself"],
      skills: ["Test planning", "Release readiness", "QA process", "Cross-functional collaboration"],
      lessons: ["Clear severity rules save more time than any tool."]
    }
  ],

  experience: [
    {
      role: "QA Engineer",
      org: "WRTH",
      type: "Remote",
      dates: "May 2026 to present",
      summary: "End-to-end QA validation across WRTH's web and mobile commerce platforms: event management, vendor operations, POS, payments, auctions and Android NFC.",
      points: [
        "Validated 700+ Jira tickets against PRDs and acceptance criteria through functional testing, regression and fix verification.",
        "Documented 200+ defects, including 90 high-severity findings and critical blockers in payments, POS and core user journeys.",
        "Traced failed network requests, HTTP status codes and browser errors with Chrome DevTools, with Jam.dev recordings for faster reproduction.",
        "Validated Android NFC flows on 5 devices and wrote an illustrated operations guide.",
        "Documented 35 accessibility findings during a BrowserStack proof of concept.",
        "Wrote the team's QA Operating Plan."
      ],
      tags: ["Functional", "Regression", "Exploratory", "End-to-end", "Jira", "Chrome DevTools", "BrowserStack"]
    },
    {
      role: "QA Tester",
      org: "PunchlistCRM (via Oak Harbor Tech)",
      type: "Unpaid project",
      dates: "Apr 2026 to Jun 2026",
      summary: "Hands-on QA of a field service CRM for HVAC and trade businesses, tested from the view of a contractor running a small crew.",
      points: [
        "Documented 60+ workflow, validation and usability issues with screenshots and screen recordings.",
        "Tested scheduling, dispatching, customers, invoicing, payments, leads and the mobile app end to end."
      ],
      tags: ["UAT", "Mobile", "SaaS"]
    },
    {
      role: "Beta Tester",
      org: "Annie Full Stack",
      type: "Unpaid volunteer · Remote",
      dates: "Jul 2025 to Sep 2025",
      summary: "Pre-release testing for beta versions 1.0 and 2.0.",
      points: [
        "Designed 15+ test scenarios and executed 100+ manual test cases, including negative and edge cases.",
        "Reported 20+ defects, including broken CTAs, localization issues and 30 to 40 second load delays."
      ],
      tags: ["Manual", "Functional", "Regression", "Exploratory"]
    },
    {
      role: "Junior Engineer",
      org: "Rockeira Engineering",
      type: "Civil engineering · Hyderabad, India",
      dates: "Sep 2022 to Jul 2023",
      summary: "Site quality checks, contractor coordination, safety compliance and daily progress reporting on a six-lane highway widening project. Not software QA experience; it is where my habits of inspection and documentation started.",
      points: [],
      tags: ["Quality checks", "Documentation", "Compliance"]
    }
  ],

  about: [
    "I came to software quality from civil engineering, where checking work against a standard was the job. I finished an MS in Computer Science in 2025 and now test live commerce software at WRTH.",
    "My work is web and mobile workflows that involve money and physical items: payments, POS, refunds, auctions, inventory and NFC. I read the requirement first, test the full journey, and when something fails I open Chrome DevTools to find where it failed before I write the report.",
    "I don't stop at the test case. I check what happens when users act out of order, enter empty or invalid data, hit boundaries, or come back after a fix somewhere else. I work closely with product and engineering, and I write things down so the next person doesn't have to guess."
  ],

  skills: [
    { group: "Testing methods", level: "Professional", items: ["Manual testing", "Functional testing", "Regression testing", "Smoke testing", "Exploratory testing", "End-to-end testing", "User acceptance testing", "Negative testing", "Cross-browser testing", "Mobile app testing", "Accessibility testing"] },
    { group: "Test management", level: "Professional", items: ["Test planning", "Test case design", "Test scenarios", "Test execution", "Defect reporting", "Defect life cycle", "Requirements analysis", "Acceptance criteria validation", "Release readiness"] },
    { group: "Tools", level: "Professional", items: ["Jira", "Zephyr", "BrowserStack", "Chrome DevTools", "Jam.dev"] },
    { group: "Domains", level: "Professional", items: ["E-commerce", "Payments", "POS", "Event management", "Auctions", "Inventory", "Android NFC", "Web apps", "Mobile apps"] },
    { group: "Process", level: "Professional", items: ["Agile", "Scrum", "STLC"] },
    { group: "Independent practice", level: "Independent", items: ["Apache JMeter (performance and load testing)", "SQL (basic queries)", "Postman (foundational, learning projects)"] }
  ],

  approach: [
    { step: "Requirements analysis", text: "Read the PRD and acceptance criteria first. Note what is unclear before testing starts, because gaps found here are the cheapest to fix." },
    { step: "Test planning", text: "Decide what to test, what not to test, and which risks matter most for this release." },
    { step: "Test design", text: "Write cases for the happy path, negative paths, boundaries and steps taken out of order." },
    { step: "Test execution", text: "Run the cases with realistic data and record evidence as I go." },
    { step: "Defect investigation", text: "Find where it breaks: console errors, failed requests, status codes. Then write steps anyone can reproduce." },
    { step: "Retesting", text: "Confirm the fix works the way the user will actually use it, not only the exact original steps." },
    { step: "Regression", text: "Check the flows connected to the fix, because a fix in one module can break another." },
    { step: "Release readiness", text: "Compare the build against agreed gates and severity rules, and say clearly what is known and what is not." }
  ],
  philosophy: "A test case can pass and the feature can still be broken.",
  questions: [
    "What happens when users perform actions out of order?",
    "What happens with empty, invalid or unexpected data?",
    "What happens to the next step in the workflow?",
    "What existing functionality could break after a fix?",
    "What risks could affect the real user experience?"
  ],

  demo: {
    app: "Harbor Tickets (fictional event ticketing app)",
    testCases: [
      { id: "TC-101", module: "Checkout", scenario: "Apply a valid promo code at checkout", pre: "Signed-in buyer with 2 tickets in cart; promo SAVE10 active", steps: ["Open cart", "Enter SAVE10", "Select Apply"], expected: "10% discount shown on subtotal and total; promo listed on order summary", actual: "As expected", status: "Passed", retest: "Not required" },
      { id: "TC-102", module: "Checkout", scenario: "Declined card keeps cart and shows a clear error", pre: "Buyer with 1 ticket in cart; test card set to decline", steps: ["Proceed to payment", "Enter declining test card", "Submit payment"], expected: "Error message shown; cart and seat hold kept; no order created", actual: "Generic error shown and cart emptied; order record created with status Pending", status: "Failed", retest: "Pending fix", defect: "DEF-201" },
      { id: "TC-103", module: "Refunds", scenario: "Partial refund updates totals everywhere", pre: "Completed order for 3 tickets", steps: ["Open order as organizer", "Refund 1 ticket", "Check order, buyer receipt and payout report"], expected: "Order total, receipt and payout report all reduce by one ticket price", actual: "Order and receipt updated; payout report still shows original amount", status: "Failed", retest: "Pending fix", defect: "DEF-202" },
      { id: "TC-104", module: "Login", scenario: "Account locks after 5 failed sign-in attempts", pre: "Existing account; not locked", steps: ["Enter wrong password 5 times", "Enter correct password"], expected: "Lock message after 5th attempt; correct password refused until unlock", actual: "As expected", status: "Passed", retest: "Not required" },
      { id: "TC-105", module: "Inventory", scenario: "Submitting an item with an empty price is blocked", pre: "Vendor signed in; draft item created", steps: ["Leave price empty", "Select Submit for approval"], expected: "Inline error on price; item stays in Draft", actual: "As expected", status: "Passed", retest: "Not required" },
      { id: "TC-106", module: "POS", scenario: "Offline sale syncs when the connection returns", pre: "POS device with offline mode enabled", steps: ["Turn off network", "Complete a cash sale", "Restore network"], expected: "Sale appears in vendor dashboard within 1 minute of reconnecting", actual: "Not run: test POS device unavailable in staging", status: "Blocked", retest: "Waiting on environment" },
      { id: "TC-107", module: "Events", scenario: "Changing an event date notifies ticket holders", pre: "Event with 10 tickets sold", steps: ["Organizer edits event date", "Save changes", "Check buyer notifications"], expected: "All 10 buyers receive an update with the new date", actual: "Passed on retest after notification fix", status: "Passed", retest: "Passed on retest" },
      { id: "TC-108", module: "Search", scenario: "Search handles special characters safely", pre: "Events exist with names containing '&'", steps: ["Search for: rock & roll", "Search for: <test>"], expected: "Matching events returned; input shown as plain text", actual: "Search for '&' returns no results; '<test>' shown correctly", status: "Failed", retest: "Pending fix", defect: "DEF-203" }
    ],
    defects: [
      { id: "DEF-201", summary: "Declined payment empties cart and creates a Pending order", env: "Staging · Chrome 131 · Windows 11", steps: ["Add 1 ticket to cart", "Pay with the declining test card", "Return to cart; open Orders as admin"], expected: "Cart kept; no order created; clear decline message", actual: "Cart empty; order created with status Pending; message reads 'Something went wrong'", severity: "High", priority: "P1", status: "Open" },
      { id: "DEF-202", summary: "Payout report not updated after partial refund", env: "Staging · Chrome 131 · macOS 15", steps: ["Complete an order for 3 tickets", "Refund 1 ticket as organizer", "Open the vendor payout report"], expected: "Payout reduced by one ticket price", actual: "Payout shows the original 3-ticket amount", severity: "High", priority: "P2", status: "In progress" },
      { id: "DEF-203", summary: "Search returns no results for queries containing '&'", env: "Staging · Safari 18 · iOS 18", steps: ["Open search", "Enter: rock & roll", "Submit"], expected: "Event 'Rock & Roll Night' returned", actual: "No results", severity: "Medium", priority: "P3", status: "Open" }
    ]
  },

  education: {
    degrees: [
      { name: "MS, Computer Science", school: "Jessup University", dates: "Jan 2024 to Dec 2025", note: "GPA 3.7" },
      { name: "B.Tech, Civil Engineering", school: "Jawaharlal Nehru Technological University Hyderabad", dates: "Jun 2018 to Sep 2022", note: "" }
    ],
    courses: [
      { name: "Apache JMeter Performance Testing", issuer: "Udemy", date: "Aug 2025", kind: "Course completion certificate" },
      { name: "Learn Manual Software Testing + Agile with Jira Tool", issuer: "Udemy", date: "Apr 2025", kind: "Course completion certificate" }
    ],
    certifications: [],
    exploring: ["ISTQB Certified Tester Foundation Level (not yet earned)"]
  },

  contact: {
    heading: "Let's build better software.",
    text: "Open to QA Engineer, Software Test Engineer, QA Analyst and Manual QA roles across the San Francisco Bay Area, California and the United States.",
    employment: "Paid full-time or contract",
    workplace: "On-site, hybrid or remote"
  }
};

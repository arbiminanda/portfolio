// Main projects. Add a new project as a new object in this array.
const PROJECTS = [
  {
    id: "smartfarm",
    accent: "#1F6B4E",
    title: "SmartFarm",
    category: "IoT · Web · Backend",
    period: "2023 – 2024",
    role: "Fullstack Engineer & Tech Lead",
    summary: "An IoT system for real-time monitoring and control of plant growth chambers, from sensors on the hardware to a web dashboard.",
    problem: "Growth chambers for plant cultivation need their temperature, humidity, and light monitored and adjusted remotely, while operators on site can also run them directly.",
    contributions: [
      "Built the Express.js backend with MySQL for historical condition data, setpoints, per-chamber access rights, and Excel exports by date range.",
      "Developed the React web dashboard for live monitoring, historical charts, setpoint control, camera photos, and an admin panel.",
      "Developed the onsite gateway in Python on Raspberry Pi and Beelink, including a touchscreen interface for operators.",
      "Implemented JWT authentication for users and deviceKey authentication for devices, plus automated email notifications.",
      "Integrated the API with the mobile app and a Flask-based detection service.",
      "Led the research team: divided tasks, reviewed work, and connected user needs with implementation.",
      "Managed the cloud and deployment: domain and shared hosting setup, web app deployment (manual upload to cPanel, with Vercel as an auto-deploy backup), backend deployment by git pull on the server, and environment and database configuration."
    ],
    stack: ["Express.js", "Node.js", "MySQL", "React.js", "Cloud server", "cPanel hosting", "Vercel", "Git deployment", "Server-Sent Events", "JWT", "Python", "Raspberry Pi", "Arduino", "Flask", "k6"],
    challenges: [
      {
        title: "Real-time connection kept dropping",
        problem: "When a chamber ran for a long time, the SSE connection often dropped and live data stopped updating.",
        solution: "Added error handling and reconnect logic on both the backend and the gateway. The LCD no longer shuts off when the connection is lost."
      },
      {
        title: "Live values changed too often",
        problem: "Values updated constantly, which made them hard for users to read.",
        solution: "Display averaged values updated every 10 seconds. Raw data is still stored on the Raspberry Pi."
      },
      {
        title: "Data lost when the gateway restarted",
        problem: "The gateway restarts on a schedule, and each restart left live data and setpoints empty.",
        solution: "Fixed how the last known values are read and saved, so the display and control stay consistent after a restart."
      },
      {
        title: "One codebase for different hardware",
        problem: "Chambers differ in screen resolution, camera count, and gateway type.",
        solution: "Adapted the gateway code to support a 1024x600 screen and chambers with five cameras, running on both Raspberry Pi and Beelink."
      },
      {
        title: "Critical conditions went unnoticed",
        problem: "Admins needed to know when a chamber went offline, the humidifier ran out of water, or a sensor failed, without watching the dashboard all day.",
        solution: "Automated email alerts for chambers offline for more than 30 minutes, empty water tanks, sensor faults, and device access requests."
      },
      {
        title: "Pages returned 404 in production",
        problem: "After the React web app was deployed to the server, opening a direct URL such as /register, or refreshing any page, returned 404 Not Found.",
        solution: "Fixed the server routing so every path is served through the app's entry page, and kept the deployment steps in the technical documentation so each release follows the same process."
      }
    ],
    hardware: {
      summary: "The physical device was designed as one integrated system. A microcontroller controls the sensors and actuators, a Raspberry Pi gateway passes data to the server, and a touchscreen serves as the on-site control panel.",
      items: [
        "An Arduino Mega 2560 reads temperature, humidity, and light sensors.",
        "Actuators such as the heater, humidifier, fan, and grow LEDs are driven through relays and MOSFET drivers.",
        "UART communication between the microcontroller and the Raspberry Pi, with a level converter between the two voltage levels.",
        "A custom interface PCB that connects the microcontroller to sensors and actuators through connectors.",
        "An LCD touchscreen as the on-site interface for adjusting temperature, humidity, and light settings and viewing photos.",
        "The physical design of a multi-tier growing rack, an evaporator section, and a control panel with 24V, 12V, and 5V power supplies."
      ]
    },
    hardwareGallery: [
      { src: "assets/hardware-architecture.png", caption: "System architecture: applications, cloud server, gateway, node, sensors, and actuators." },
      { src: "assets/hardware-pcb.png", caption: "Custom interface PCB that connects the microcontroller to sensors and actuators." },
      { src: "assets/hardware-physical.png", caption: "Physical design of the growing racks, evaporator section, and control panel." },
      { src: "assets/hardware-onsite-display.png", caption: "Onsite display flow: home, temperature, humidity, light control, and photos." }
    ],
    stats: [
      { value: "73", label: "tasks handled" },
      { value: "39", label: "backend tasks" },
      { value: "21", label: "gateway tasks" },
      { value: "12", label: "frontend tasks" }
    ],
    gallery: [
      { src: "assets/smartfarm-monitor.png", caption: "Monitor page for watching many chambers at once, with status colors per device." },
      { src: "assets/smartfarm-dashboard.png", caption: "Operator dashboard with live values, setpoints, and cameras." },
      { src: "assets/smartfarm-device-access.png", caption: "Device & Access page for admins: chamber list, access requests, and device registration." },
      { src: "assets/smartfarm-erd.png", caption: "Database structure: users, devices, access, condition data, and logs." }
    ],
    links: [
      { label: "Open web app", url: "https://smartfarm-web-3-0.vercel.app/" }
    ]
  },
  {
    id: "ganesalens",
    accent: "#0E7A73",
    title: "GanesaLens",
    category: "Mobile App · Backend",
    period: "2023 – 2024",
    role: "Backend Engineer",
    summary: "An Android app that helps farmers identify crop conditions, check weather forecasts, and discuss with experts and the community.",
    problem: "Farmers need a practical way to detect crop conditions from a photo, check the weather forecast for their area, and ask questions of experts or fellow farmers.",
    contributions: [
      "Designed and built the backend API (Node.js and MySQL) that serves every feature of the Android app.",
      "Integrated BMKG weather forecast data by coordinates and by city or regency name.",
      "Built the upload flow for detection photos and the detection history.",
      "Developed private chat with experts, community threads, comments, and voting.",
      "Integrated Google sign-in, login with email, username, or phone number, and the password reset flow.",
      "Built push notifications with Firebase Cloud Messaging and email notifications for new messages and comments.",
      "Wrote the API technical documentation and the payload rules agreed with the mobile team.",
      "Managed backend hosting and deployment: environment setup on cPanel, Node.js version management, git-integrated deployment, and the MySQL database setup for local development and production."
    ],
    stack: ["Node.js", "Express.js", "MySQL", "cPanel hosting", "Git deployment", "JWT", "Google Sign-In", "Firebase Cloud Messaging", "Nodemailer", "BMKG API", "Android"],
    challenges: [
      {
        title: "Push notification tokens per device",
        problem: "One user can log in on several devices, so notification tokens piled up and notifications could reach the wrong device.",
        solution: "Moved tokens into a user_devices table, updated the last login time at each login, removed duplicate tokens, and added a job that clears devices inactive for more than one week."
      },
      {
        title: "Weather data from an official source",
        problem: "BMKG publishes forecasts per region in a structure that had to be mapped to the app's display.",
        solution: "Built an endpoint for the cleaned and sorted list of cities and regencies, and a forecast endpoint by coordinates or region name, complete with weather icons."
      },
      {
        title: "Inconsistent API formats",
        problem: "Response and payload formats differed between endpoints, which made the mobile team's work harder.",
        solution: "Agreed on payload rules (query parameters for GET, JSON for POST without files, multipart for uploads) and refactored the response structure."
      },
      {
        title: "Requests were hard to trace while debugging",
        problem: "Without adequate logs, it was difficult to see what happened when the app reported an error.",
        solution: "Stored every request in the database, including form data and file details, while masking sensitive values such as the Google id_token."
      },
      {
        title: "Environment mismatch on the shared server",
        problem: "The backend had to run on a shared hosting server, with a Node.js version and environment variables that matched local development.",
        solution: "Documented the environment setup on cPanel and the steps to change the Node.js version, and connected the server directory to the git remote so deployments are repeatable."
      }
    ],
    hardware: null,
    stats: [
      { value: "52", label: "tasks handled" },
      { value: "51", label: "backend tasks" }
    ],
    gallery: [
      { src: "assets/ganesalens-weather.png", caption: "Weather page: daily forecasts for the selected area, with temperature, humidity, and conditions." },
      { src: "assets/ganesalens-login.png", caption: "Login screen with email, username, or phone number." },
      { src: "assets/ganesalens-detection.png", caption: "Take a photo or pick one from the gallery to run a crop condition detection." },
      { src: "assets/ganesalens-gallery.png", caption: "Detection history, with results and dates." },
      { src: "assets/ganesalens-community.png", caption: "Community forum with threads, comments, and votes." },
      { src: "assets/ganesalens-erd.png", caption: "Database structure for users, files, threads, and chats." }
    ],
    links: []
  },
  {
    id: "pmgm",
    accent: "#2B4C7E",
    title: "PMGM Performance Monitoring Dashboard",
    category: "Human Capital · Dashboard · Automation",
    period: "2024 – 2025",
    role: "Performance Management Officer (OJT final project)",
    summary: "A monitoring dashboard for the employee performance management process (PMGM) at PLN Icon Plus. It gives Champion PMGM and employees one view of progress and guidance, replacing manual monitoring.",
    problem: "Performance management runs through SAP SF PMGM, with Champion PMGM supporting employees in each division. In the second semester of 2024, 373 issue reports came in. Nearly half came from confusion about PMGM steps and empty KPI data, and gathering monitoring data by hand took the admin more than 30 minutes each time.",
    contributions: [
      "Defined the monitoring parameters for each stage of the cycle: planning (KPI milestones, feedback requests, approvals), monitoring (KPI realization and submission), and evaluation (360 feedback and rater status).",
      "Mapped the data sources from SAP SF PMGM reports and prepared them in Google Sheets with formulas.",
      "Built the dashboard in Looker Studio with a home summary, stage menus, a guide and FAQ page, and a list of Champion PMGM.",
      "Wrote a Python script that refreshes the dashboard data, cutting the refresh from more than 30 minutes to under 30 seconds.",
      "Ran the dashboard in parallel during development from November 2024, then introduced it to Champion PMGM, who reported that it helped them monitor progress and find guidance."
    ],
    stack: ["Looker Studio", "Google Sheets", "Google Sheets API", "Python", "SAP SF PMGM", "Data analysis"],
    challenges: [
      {
        title: "Monitoring data was slow and manual",
        problem: "Each monitoring update took more than 30 minutes and was only available once per workday.",
        solution: "A Python script refreshes the data in under 30 seconds, so the dashboard can now be updated every hour on workdays."
      },
      {
        title: "Too many issue reports",
        problem: "Employees reported issues mainly because they did not know the PMGM steps or had empty KPI data.",
        solution: "The dashboard shows each employee's progress per stage, highlights missing items, and includes a guide and FAQ so employees can resolve issues on their own."
      },
      {
        title: "Proving impact during development",
        problem: "The dashboard had to show a real improvement, not only a good design.",
        solution: "It ran in parallel with the process and was compared against the issue volume and monitoring accuracy from before launch."
      }
    ],
    hardware: null,
    stats: [
      { value: "<30s", label: "data refresh, down from 30+ minutes" },
      { value: "27.4%", label: "fewer issue reports" },
      { value: "37.7%", label: "higher monitoring accuracy" },
      { value: "73%", label: "lower admin workload" }
    ],
    gallery: [
      { src: "assets/hc-dashboard-home.png", caption: "Home: PMGM progress summary per stage, with completion charts and a breakdown by division." },
      { src: "assets/hc-dashboard-plan.png", caption: "Performance planning stage: KPI milestones, feedback requests, and approval status." },
      { src: "assets/hc-dashboard-monitor.png", caption: "Performance monitoring stage: KPI realization and submission status." },
      { src: "assets/hc-dashboard-eval.png", caption: "Performance evaluation stage: 360 feedback and rater status." },
      { src: "assets/hc-dashboard-faq.png", caption: "Guide and FAQ menu with SOP and frequently asked questions for employees." },
      { src: "assets/hc-dashboard-script.png", caption: "Python script that refreshes the dashboard data, with a log of each data download run." },
      { src: "assets/hc-dashboard-pengaduan.png", caption: "Issue report dashboard: reports by division and their status." }
    ],
    links: []
  },
  {
    id: "tms",
    accent: "#6B3FA0",
    title: "Talent Management System (Design)",
    category: "Human Capital · System Design · Algorithms",
    period: "2026",
    role: "System Designer (design only; implementation by the PLN Icon Plus IT team)",
    summary: "A complete design specification for a Talent Management System at PLN Icon Plus: modules, functional requirements, talent profile and succession algorithms, data model, API, UI, and test cases, written so the IT team can implement it in a waterfall process.",
    problem: "Talent identification, succession readiness, expiry of potential assessments, and vacancy monitoring were spread across reports and spreadsheets, and there were no shared, auditable rules for determining a talent profile.",
    contributions: [
      "Defined nine modules and a role-based access matrix covering HC admins, the assessment unit (UPAC), employees, and management.",
      "Specified 24 functional requirements with priorities, traceable to the modules and screens.",
      "Designed the nine-box talent profile logic: performance and potential levels, nine profiles with ranks, and thresholds stored as parameters rather than hard-coded values.",
      "Designed the succession algorithm: eligibility criteria, a weighted candidate score, and succession availability (for example 15/20 = 75%).",
      "Specified assessment expiry monitoring, vacancy duration calculation, and the long-list filter logic.",
      "Produced the data model (17 tables), the nightly batch pipeline and import validation, the API contract (22 endpoints), and UI behavior for seven screens.",
      "Wrote 23 test vectors and UAT scenarios, plus a six-phase waterfall plan with approval gates."
    ],
    stack: ["System design", "Process modeling", "Talent profile algorithms", "Data modeling", "REST API design", "UAT planning", "Waterfall"],
    challenges: [
      {
        title: "Rules that can be implemented and tested",
        problem: "A talent system is only useful if its rules are exact. Thresholds, weights, and tie-breakers had to be defined so that two developers would produce the same result.",
        solution: "Each formula is written with its parameters, a worked example, and test vectors. The nine-box table is stored as reference data, so changing policy does not require changing code."
      },
      {
        title: "Making the design deliverable to a separate IT team",
        problem: "The IT team needed to build the system without the designer present, which meant every screen, edge case, and open question had to be documented.",
        solution: "The specification covers requirements, algorithms, data, API, UI states, security, and an explicit list of assumptions and open questions to be confirmed by HC management."
      }
    ],
    hardware: null,
    stats: [
      { value: "24", label: "functional requirements" },
      { value: "9", label: "talent profile rules" },
      { value: "17", label: "data tables" },
      { value: "23", label: "test vectors" }
    ],
    gallery: [
      { src: "assets/tms-menu.png", caption: "Employee menu: personnel data, potential assessment history, positions, 360 multi-rater, job master data, training, certification, and performance goal values." },
      { src: "assets/tms-dashboard.png", caption: "HC dashboard: talent pool, assessment monitoring, vacancy monitoring, blacklist, succession chart, and data management, with notifications." },
      { src: "assets/tms-longlist.png", caption: "Talent pool (long list) filters: target grade, talent profile, development blacklist status, profession tree, training and certification categories, and rotation or promotion intent." },
      { src: "assets/tms-asesmen.png", caption: "Potential assessment list with status, validity, and remaining validity filters." },
      { src: "assets/tms-vacancy.png", caption: "Vacancy list with required headcount, grade, profession tree, duration vacant, and a search-successor action." },
      { src: "assets/tms-succession.png", caption: "Succession chart: target position, succession availability (15/20 = 75%), and ranked candidates with scores." },
      { src: "assets/tms-talent-matrix.png", caption: "Nine-box reference: the performance and potential pair determines the talent profile and its rank." }
    ],
    links: []
  },
  {
    id: "alp",
    accent: "#00529C",
    title: "Action Learning Project: Stroberi Kasir (BRI)",
    category: "Action Learning · Digital Financial Inclusion",
    period: "Oct – Dec 2026",
    role: "Team Lead, Kelompok 20 (10 members)",
    summary: "An action learning project with Bank Rakyat Indonesia (BRI) to detect declining micro-business health earlier, using the Stroberi Kasir bookkeeping app as a source of daily sales data for BRI's credit monitoring.",
    problem: "BRI's micro-loan problems usually surface around month 18 after disbursement, because a debtor's business decline is only noticed once repayments are already late. Most micro debtors keep no financial records, so their sales cannot be tracked.",
    contributions: [
      "Led a 10-member cross-company team through eight weeks of business immersion with a BRI Unit and BRILink agents, and coordinated mentor and coach sessions.",
      "Ran the problem analysis with a fishbone diagram and 5 Whys, then a weighted idea-prioritization that selected the Stroberi Kasir solution (weighted score 4.30 of 5).",
      "Analyzed 843 Google Play reviews of Stroberi Kasir to shape user interview questions, and compared its features with competing bookkeeping apps.",
      "Designed and ran a micro-pilot with two UMKM businesses (7 Nov – 2 Dec 2026), with a quick guide, daily WhatsApp reminders, and before-and-after reviews.",
      "Built an early warning system (EWS) dashboard prototype that flags each debtor as green, grey, yellow, or red, and an impact simulation estimating monitoring time per debtor falling from 14.11 to 2.90 minutes (a simulation, not yet field-measured).",
      "Prepared the final report and presentation deck, including risks, KPIs, and recommendations for the next phase."
    ],
    stack: ["Action learning", "Business analysis", "Fishbone & 5 Whys", "Customer journey mapping", "Prototyping", "Data analysis", "Stakeholder management"],
    challenges: [
      {
        title: "Choosing the right problem to solve",
        problem: "There were many possible causes of late-detected debtor problems, both upstream (credit approval) and downstream (monitoring after disbursement).",
        solution: "Used a fishbone diagram, 5 Whys, and weighted scoring. The team focused on downstream monitoring first, because it could build on an existing app and ecosystem instead of a new system."
      },
      {
        title: "Behavior change, not just a new tool",
        problem: "UMKM owners stop recording sales when the benefit is not immediate, so the data needed for early warning never forms.",
        solution: "Simplified the logging flow, added a quick guide and WhatsApp reminders, and proposed incentives such as consistency points and weekly profit summaries."
      },
      {
        title: "A pilot too small to prove impact",
        problem: "The pilot covered only two UMKM businesses, so results could only indicate direction, not prove impact.",
        solution: "Stated the limits clearly in the deck and proposed the next validation step: expanding the pilot to 5 to 10 BRI units with time-motion measurements."
      }
    ],
    hardware: null,
    stats: [
      { value: "10", label: "team members" },
      { value: "843", label: "app reviews analyzed" },
      { value: "2", label: "UMKM in the micro-pilot" },
      { value: "8", label: "weeks of business immersion" }
    ],
    gallery: [],
    links: [
      { label: "Open the presentation", url: "https://arbiminanda.github.io/alp-presentation" }
    ]
  }
];

// Smaller projects shown as a compact list below the main projects.
const MINI_PROJECTS = [
  {
    title: "Meta Learning",
    category: "Website · GitHub Pages",
    period: "",
    role: "Website developer",
    summary: "A website for Meta Belajar, a private tutoring center in Bandung. The homepage presents tutoring programs (online and in person), key advantages, service coverage areas, and registration details.",
    stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    url: "https://arbiminanda.github.io/meta-learning/"
  },
  {
    title: "Timekeeper",
    category: "Web app · GitHub Pages",
    period: "",
    role: "Developer",
    summary: "A time keeper app for events. Build a run-of-show, set a duration for each session, run per-session countdowns with overtime, and track the remaining time for the whole event from one screen.",
    stack: [],
    url: "https://arbiminanda.github.io/timekeeper"
  },
  {
    title: "Cardiovascular Diseases Classification using Singular Value Decomposition",
    category: "Data science · Python",
    period: "",
    role: "Author",
    summary: "A classification study of cardiovascular disease (CVD) using principal component analysis computed through singular value decomposition (SVD). On a public dataset of 300 patients (150 with CVD, 150 normal) with 11 attributes, the first three principal component coordinates separate CVD patients from normal patients, although the two classes are not fully separated.",
    stack: ["Python", "NumPy", "Matplotlib", "Google Colab", "SVD", "PCA"],
    url: null,
    gallery: [
      { src: "assets/cvd-scatter.png", caption: "Patients plotted in the space of the first three principal components: CVD patients (red crosses) and normal patients (blue circles)." },
      { src: "assets/cvd-singular-values.png", caption: "Singular values of the dataset on a log scale: a few large values capture most of the structure." },
      { src: "assets/cvd-energy.png", caption: "Cumulative energy of the singular values, showing how many components are needed to explain the data." }
    ]
  },
  {
    title: "Fence Calculator (Light Steel Reng)",
    category: "Web calculator · GitHub Pages",
    period: "",
    role: "Developer",
    summary: "A web calculator for light-steel fences (baja ringan). Enter the fence dimensions and it estimates the number of reng battens, C-channel posts, dinabol anchors, and roofing bolts, plus the material cost, with an optional anti-climb slanted lip.",
    stack: ["Web calculator", "GitHub Pages"],
    url: "https://arbiminanda.github.io/fence-calculator"
  }
];

// Conference papers, shown in the Conference experience section.
const CONFERENCE_PAPERS = [
  {
    title: "Design and Simulation of Smart Greenhouse for Agrivoltaics Microclimates Optimization",
    venue: "ISESD 2021 · IEEE",
    authors: "Muhammad Arbi Minanda, Irman Idris, Dadang Sumardi",
    role: "First author",
    summary: "An IoT-based smart greenhouse that uses agrivoltaics (solar panels mounted over the growing area) as its standalone power source, while still letting enough sunlight reach the plants.",
    highlights: [
      "Designed the greenhouse, its microclimate optimization mechanism, and the agrivoltaics configuration, with PV panels oriented north to south at a 30° tilt in a chessboard pattern.",
      "Simulated fluid dynamics and temperature, showing that ventilation, a horizontal air flow (HAF) fan, and an exhaust fan together keep temperature and humidity in an optimum range.",
      "Quantified the design trade-off: 24 panels on the roof produce 51% shade in the greenhouse, balancing energy generation against plant light.",
      "Structured the system into four subsystems (sensor, microclimate optimization, photovoltaics, and gateway), with results viewable on a smartphone."
    ],
    gallery: [
      { src: "assets/conf-gh-fig1.png", caption: "Fig. 1. Three-dimensional design of the greenhouse, with PV modules on the roof and the growing area inside (8 m × 5 m, 3 m high)." },
      { src: "assets/conf-gh-fig8-9.png", caption: "Figs. 8 and 9. Fluid dynamics simulation results for two combinations of ventilation, HAF fan, and exhaust fan, showing the air-flow distribution inside the greenhouse." },
      { src: "assets/conf-gh-fig10.png", caption: "Fig. 10. Functional design of the photovoltaics subsystem: PV modules feed a DC-coupled path and an AC-coupled path with inverters and batteries." }
    ]
  },
  {
    title: "Design and Implementation of Plant Growth Chamber System with Broad Spectrum and High Intensity Lighting: Chili Cultivations Case Study",
    venue: "ISESD 2022 · IEEE",
    authors: "Muhammad Arbi Minanda, Irman Idris",
    role: "First author",
    summary: "A plant growth chamber that was upgraded with broad-spectrum, high-intensity LED lighting after a field comparison showed that chili grown under sunlight outperformed chili grown in the chamber.",
    highlights: [
      "Started from a field comparison: chili seeds grown in a screenhouse at Ewindo Purwakarta did better than those grown in the ITB chamber, pointing to a lighting gap.",
      "Upgraded the chamber with horticultural LEDs covering blue to red wavelengths for photosynthesis.",
      "Showed the chamber holds temperature between 5 and 50 °C (lights off) and 10 and 50 °C (lights on), humidity between 40 and 90% RH, and light intensity up to 15,000 lux.",
      "Described a remote monitoring architecture (onsite display, gateway, cloud server, and web or mobile applications) that matches the SmartFarm system in this portfolio."
    ],
    gallery: [
      { src: "assets/conf-ch-fig7.png", caption: "Fig. 7. Design of the air handling unit (AHU): condenser, compressor, evaporator room, fan, heater, and humidifier, with air flow through the plant trays." },
      { src: "assets/conf-ch-fig14.png", caption: "Fig. 14. Analysis of test results on a psychrometric chart, tracking the cooling module as it dehumidifies the chamber toward the 40% RH lower limit." },
      { src: "assets/conf-ch-fig23.png", caption: "Fig. 23. Remote user input received by the hardware: a setting sent from the remote application reaches the control subsystem through the gateway (MQTT, then UART)." }
    ]
  },
  {
    title: "ReRAM for Embedded Application: A Review",
    venue: "ISESD 2021 · IEEE",
    authors: "Muhammad Arbi Minanda, Muhammad Fakhrudin, Mochammad Rizky Abadi Sutoyo, Muhamad Amin Sulthoni",
    role: "First author",
    summary: "A literature review that compares resistive RAM (ReRAM) benchmarks for embedded applications, where memory must be low-cost, low-power, and durable in both retention and endurance.",
    highlights: [
      "Reviewed several studies with different ReRAM device structures, comparing their advantages and disadvantages from each study's point of view.",
      "Compared benchmark data, including the operation voltage, programming time, on/off ratio, retention, endurance, and technology node, across MTP, OTP, and anti-fuse memories and the RW-OTP reference.",
      "Highlighted why embedded ReRAM integrated into CMOS is attractive: it removes the external memory chip, which lowers latency and power and reduces the security risk of an external memory bus.",
      "Identified the fabrication challenges that remain: back-end-of-line (BEOL) process compatibility, contamination management, and the design flexibility of the RSE layer."
    ],
    gallery: [
      { src: "assets/conf-rr-fig1.png", caption: "Fig. 1. Configuration of ReRAM arrays and the formation of a conductive filament with oxygen vacancies in the Ta2O5 layer." },
      { src: "assets/conf-rr-fig2.png", caption: "Fig. 2. Challenges in embedded ReRAM fabrication: BEOL process compatibility, contamination control, and RSE design flexibility." },
      { src: "assets/conf-rr-fig6.png", caption: "Fig. 6. ReRAM structure and formation process for RW-OTP: the layered TiN, HfON, and Pt stack and the step-by-step fabrication sequence." }
    ]
  }
];

// Testing tools I have used. The links array can be empty.
const TESTING_TOOLS = [
  {
    name: "Selenium and Cucumber (Java)",
    summary: "Web UI test automation with Selenium WebDriver and Java. I started with login tests for success and failure, with assertions, then extended them into data-driven tests from a CSV file and from Cucumber Scenario Outlines, with HTML reports.",
    stack: ["Java", "Selenium WebDriver", "JUnit", "Cucumber", "WebDriverManager", "opencsv", "Maven"],
    gallery: [
      { src: "assets/testing-selenium-login.png", caption: "Successful login test: after login, the username on the dashboard is checked with an assertion." },
      { src: "assets/testing-selenium-cucumber-report.png", caption: "Cucumber report for a Scenario Outline: each data row runs as its own test." },
      { src: "assets/testing-selenium-cucumber-jvm.png", caption: "HTML Cucumber report from one of my automation projects, with a results summary." }
    ],
    links: [
      { label: "DDT repo (CSV and Cucumber)", url: "https://github.com/arbiminanda19/ddt-selenium-appium-csv-cucumber" },
      { label: "Cucumber demo repo", url: "https://github.com/arbiminanda/dot-nest-automation" }
    ]
  },
  {
    name: "Appium (Java)",
    summary: "Android app test automation with Appium and Java. I set up capabilities for an Android 12 emulator, launch the app from an APK file, find locators with Appium Inspector, and apply the same data-driven approach used on the web.",
    stack: ["Java", "Appium", "Appium Inspector", "Android Emulator", "JUnit", "Cucumber"],
    gallery: [
      { src: "assets/testing-appium-emulator.png", caption: "The app launches on an Android 12 emulator from an APK file, through Appium." },
      { src: "assets/testing-appium-inspector.png", caption: "Appium Inspector for finding element locators with XPath." },
      { src: "assets/testing-appium-csv.png", caption: "Mobile data-driven test: one script runs for each row of CSV data." }
    ],
    links: [
      { label: "DDT repo (CSV and Cucumber)", url: "https://github.com/arbiminanda19/ddt-selenium-appium-csv-cucumber" }
    ]
  },
  {
    name: "Katalon Studio",
    summary: "Web, API, and mobile test automation with Katalon Studio. Covers record and playback, object repository, test suites, DDT, BDD with Cucumber, API testing with JSON validation, and mobile testing with Appium. I also wrote training material on these topics.",
    stack: ["Katalon Studio", "Groovy", "Cucumber", "Appium", "Git"],
    gallery: [
      { src: "assets/testing-katalon-log.png", caption: "Katalon test suite results: the execution log for each test case." },
      { src: "assets/testing-katalon-report.png", caption: "HTML report generated by Katalon after a test suite run." },
      { src: "assets/testing-katalon-mobile.png", caption: "Running a mobile test on an Android emulator from Katalon Studio." }
    ],
    links: [
      { label: "Web demo repo (Katalon)", url: "https://github.com/arbiminanda/sauce-demo-web-test-katalon" },
      { label: "API and localStorage repo (Katalon)", url: "https://github.com/arbiminanda19/katalon-api-web-localstorage" }
    ]
  },
  {
    name: "Robot Framework (Python)",
    summary: "Test automation with Robot Framework and Selenium, plus Python scripts that process the results. One flow I built runs a report-download test, then updates a dashboard in Google Sheets automatically.",
    stack: ["Python", "Robot Framework", "Selenium", "gspread", "Google Sheets API"],
    gallery: [
      { src: "assets/testing-robot-run.png", caption: "Robot Framework run: six tests passed, and a Python script updated four sheets in Google Sheets." }
    ],
    links: []
  },
  {
    name: "Cypress (JavaScript)",
    summary: "End-to-end web test automation with Cypress and JavaScript. I set up the project from scratch: E2E configuration, custom commands, action and assertion helpers, Mochawesome reports, and automatic screenshots on failed tests. I then added BDD with Cucumber and data-driven tests from CSV.",
    stack: ["JavaScript", "Cypress", "Node.js", "Mochawesome", "cypress-cucumber-preprocessor", "cypress-xpath", "CSV"],
    gallery: [
      { src: "assets/testing-cypress-run.png", caption: "Cypress Test Runner running a test in the browser, with test steps on the left and the app on the right." },
      { src: "assets/testing-cypress-bdd.png", caption: "BDD setup: cucumber and cypress-cucumber-preprocessor added to the project configuration." },
      { src: "assets/testing-cypress-ddt.png", caption: "Data-driven test: the login test reads data from test_data.csv and runs once for each row." }
    ],
    links: [
      { label: "Full repo (Cypress, API, BDD, DDT)", url: "https://github.com/arbiminanda19/cypress-web-api-bdd-ddt" },
      { label: "Web repo (Cypress)", url: "https://github.com/arbiminanda19/cypress-web-orm" }
    ]
  }
];

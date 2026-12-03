/* Single source of truth for the whole site. Edit this file to change content. */
window.SITE = {
  profile: {
    name: "Reinald Luis F. Amposta",
    first: "Reinald",
    roles: ["Software Developer", "ESL Teacher", "Virtual Assistant"],
    tagline: "I build systems that work where people actually use them.",
    location: "Balanga City, Bataan, Philippines",
    email: "reinamposta@gmail.com",
    phone: "+63 920 862 9044",
    linkedin: "https://www.linkedin.com/in/reinald-luis-f-amposta-1584922b4",
    github: "https://github.com/ReinaldLuisAmposta",
    sololearn: "https://www.sololearn.com/en/profile/37956901",
    photo: "assets/photo.png",
    resume: ""   /* e.g. "assets/Reinald-Amposta-Resume.pdf" – shows a Resume button when set */
  },
  about: [
    "My journey started with work, not a classroom. In 2020 I took my first job as a cashier at a sari-sari store, where I learned early to handle money carefully, keep shelves stocked and follow safety rules.",
    "In 2023 I began my BS in Computer Science at Bataan Peninsula State University, and I kept working through most of it: more than three years at a fast food restaurant, handling store funds and following strict procedures. Doing both taught me discipline and how to stay accurate when it is busy.",
    "I keep adding to what I can do. I earned certifications in digital literacy, networking, cybersecurity, cloud and Excel, took on remote virtual assistant work, and taught English to students of different ages and levels.",
    "Today I am a fourth-year student building toward a career as a developer. I want to keep growing, take on harder problems and learn from people who know more than I do."
  ],
  journey: [
    { when: "2020", title: "First job", text: "Cashier at a sari-sari store. Learned responsibility, stock handling and safety procedures." },
    { when: "2021", title: "Senior high school", text: "Started senior high at Bataan National High School." },
    { when: "2023", title: "Degree and work together", text: "Began BS Computer Science at BPSU and started at a fast food restaurant, where I worked until 2026." },
    { when: "2024 – 2025", title: "Building foundations", text: "IC3 Digital Literacy Levels 1 and 2, then IT Specialist: Networking." },
    { when: "2026", title: "Widening my skills", text: "IT Specialist: Cybersecurity, remote virtual assistant work, and teaching English." },
    { when: "Oct 2026", title: "Cloud and data", text: "AWS Academy Cloud Foundations and Microsoft Office Specialist: Excel." },
    { when: "Now", title: "Fourth year", text: "Preparing to work as a developer, and looking for the next place to grow." }
  ],
  highlights: [
    { big: "3", label: "Working systems designed and built, 2025 to 2026" },
    { big: "6", label: "Certifications in cloud, networking, cybersecurity, Excel and digital literacy" },
    { big: "3+", label: "Years working in a cashier and kitchen role while studying" }
  ],
  experience: [
    {
      role: "ESL Teacher", org: "English Teaching", dates: "May 2026 – Sep 2026", place: "",
      points: [
        "Conducted one-on-one and group English lessons for students of various ages and proficiency levels.",
        "Taught grammar, pronunciation, vocabulary, reading comprehension and conversational English."
      ],
      tags: ["Teaching", "Communication", "TEFL"]
    },
    {
      role: "Virtual Assistant", org: "Remote Administrative Support", dates: "Feb 2026 – May 2026", place: "Remote",
      points: [
        "Managed emails, schedules and administrative tasks.",
        "Assisted with online research and data entry."
      ],
      tags: ["Organization", "Research", "Data entry"]
    },
    {
      role: "Cashier / Kitchen Staff", org: "Fast Food Restaurant", dates: "Jan 2023 – Feb 2026", place: "",
      points: [
        "Handled assigned store funds accurately and responsibly.",
        "Followed standard procedures for food preparation and cleanliness."
      ],
      tags: ["Customer service", "Accuracy", "Teamwork"]
    },
    {
      role: "Cashier", org: "Sari-Sari Store", dates: "Mar 2020 – Aug 2022", place: "",
      points: [
        "Stocked and maintained store supplies and equipment.",
        "Followed store safety and personal safety requirements and procedures."
      ],
      tags: ["Inventory", "Safety procedures"]
    }
  ],
  skills: [
    { group: "Languages", items: ["Kotlin", "C#", "JavaScript", "HTML", "CSS"] },
    { group: "Frontend", items: ["HTML", "CSS", "JavaScript", "Bootstrap", "Razor Pages"] },
    { group: "Backend and runtime", items: ["Node.js", "Express.js", "ASP.NET"] },
    { group: "Databases and cloud", items: ["SQLite", "SQLite3", "Firebase", "AWS Cloud Foundations"] },
    { group: "Algorithms and methods", items: ["K-Nearest Neighbor", "Content-based recommendation", "Geofencing", "Modified waterfall", "ISO 25010 evaluation", "QA and testing"] },
    { group: "APIs and tools", items: ["Google Maps API", "Firebase sync", "SMS fallback", "Microsoft Excel"] },
    { group: "Networking and security", items: ["IT Specialist: Networking", "IT Specialist: Cybersecurity"] },
    { group: "Professional", items: ["Customer service", "Communication", "ESL teaching", "Data entry and research", "Organization and problem-solving"] }
  ],
  projects: [
    {
      slug: "sabaygala",
      cover: "assets/sabaygala.jpg",
      coverAlt: "SabayGala admin dashboard, Live Monitor: a list of active hikers, a map of Bataan with hiker markers, and an SOS alerts panel",
      category: "Android + Web · Graph algorithms",
      title: "SabayGala",
      subtitle: "Graph-based hiking safety system",
      date: "October 2026",
      role: "Co-developer",
      platform: "Android app and LGU web admin dashboard",
      summary: "An Android app for hikers and local government responders in Bataan. Hikers get the best trail route and a matched hiking partner. Responders see positions and alerts on a web dashboard.",
      tags: ["Kotlin", "Firebase", "Google Maps API", "KNN"],
      flow: [["Hiker app (Kotlin)", "Firebase", "LGU web dashboard"]],
      flowAlt: "No signal: SMS fallback to responders",
      features: [
        "Optimal trail routing across the trail graph.",
        "Hiking-partner matching with K-Nearest Neighbor.",
        "GPS tracking and geofence-based checkpoint verification.",
        "SOS alerts to responders.",
        "Firebase sync with an SMS fallback for areas with limited connectivity."
      ],
      how: [
        ["Model the trails", "Trails are a graph: points and checkpoints are nodes, trail segments are weighted edges."],
        ["Route the hiker", "A shortest-path search finds the lowest-cost route to the destination."],
        ["Verify checkpoints", "GPS position is checked against geofences to confirm a checkpoint was reached."],
        ["Alert and sync", "Positions and SOS alerts sync through Firebase to the dashboard. Without signal, an SMS goes out instead."]
      ],
      links: { source: "https://github.com/ReinaldLuisAmposta/SabayGala" }
    },
    {
      slug: "acadlearn",
      cover: "assets/acadlearn.jpg",
      coverAlt: "AcadLearn login screen over a photo of the university campus",
      category: "Web · Learning platform",
      title: "AcadLearn",
      subtitle: "Web-based learning system",
      date: "November 2025",
      role: "Designer and developer",
      platform: "Web application",
      summary: "A learning platform where students study lesson materials and take quizzes, and teachers see how the class is doing.",
      tags: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "SQLite3"],
      flow: [["Browser", "Express.js routes", "SQLite3"]],
      flowAlt: "",
      features: [
        "Lesson materials for students.",
        "Quizzes with instant feedback.",
        "Deadline notifications.",
        "Teacher reports with learning analytics.",
        "System documentation: activity diagrams, a data dictionary and a Gantt chart, following a modified waterfall model."
      ],
      how: [
        ["Plan", "Requirements and schedule, with a Gantt chart for the phases."],
        ["Design", "Activity diagrams for the user flows and a data dictionary for the database."],
        ["Build", "Express.js routes serve the pages and read and write to SQLite3."],
        ["Report", "Quiz results feed the analytics shown in teacher reports."]
      ],
      links: { source: "https://github.com/ReinaldLuisAmposta" }
    },
    {
      slug: "readme",
      cover: "assets/readme.jpg",
      coverAlt: "ReadMe e-library home page showing a search bar and a grid of book covers",
      category: "Web · Library system",
      title: "ReadMe",
      subtitle: "Smart e-library portal and management system",
      date: "May 2025",
      role: "Developer, Quality Assurance and Tester",
      platform: "Web application",
      summary: "A library portal where members read books online and get recommendations, and admins manage the collection and users.",
      tags: ["ASP.NET", "C#", "Razor Pages", "Bootstrap", "SQLite"],
      flow: [["Razor Pages + Bootstrap", "C# / ASP.NET", "SQLite"]],
      flowAlt: "",
      features: [
        "CRUD web app with authentication.",
        "Online e-reader.",
        "Content-based book recommendations.",
        "Admin dashboard for managing books and users.",
        "I served as Quality Assurance and Tester, verifying system functionality and reliability."
      ],
      how: [
        ["Sign in", "Authentication separates members from admins."],
        ["Read", "Members open books in the online e-reader."],
        ["Recommend", "Content-based recommendations suggest books related to what a member reads."],
        ["Manage", "Admins add, edit and remove books and users from the dashboard."]
      ],
      links: { source: "https://github.com/ReinaldLuisAmposta" }
    }
  ],
  education: [
    { school: "Bataan Peninsula State University", degree: "BS in Computer Science", dates: "2023 – 2027", note: "In progress. Fourth-year student." },
    { school: "Bataan National High School", degree: "Senior High School", dates: "2021 – 2023", note: "" },
    { school: "Bataan National High School", degree: "Junior High School", dates: "2017 – 2021", note: "" }
  ],
  certifications: [
    { name: "AWS Academy Graduate: Cloud Foundations", issuer: "AWS Academy", date: "Oct 2026", kind: "Training badge", img: "assets/cert-aws-cloud-foundations.jpg", verify: "https://www.credly.com/go/PxtmSpOw" },
    { name: "Microsoft Office Specialist: Excel Associate (Microsoft 365 Apps)", issuer: "Microsoft / Certiport", date: "Oct 2026", kind: "Certification", img: "assets/cert-mos-excel.jpg" },
    { name: "IT Specialist: Cybersecurity", issuer: "Certiport", date: "May 2026", kind: "Certification", img: "assets/cert-it-specialist-cybersecurity.jpg" },
    { name: "IT Specialist: Networking", issuer: "Certiport", date: "Oct 2025", kind: "Certification", img: "assets/cert-it-specialist-networking.jpg" },
    { name: "IC3 Digital Literacy GS6, Level 2", issuer: "Certiport", date: "Apr 2025", kind: "Certification", img: "assets/cert-ic3-gs6-level-2.jpg" },
    { name: "IC3 Digital Literacy GS6, Level 1", issuer: "Certiport", date: "Nov 2024", kind: "Certification", img: "assets/cert-ic3-gs6-level-1.jpg" }
  ]
};

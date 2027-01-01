/*
  All the text and media of the portfolio live in this one file.
  See README.md for how to add, hide or reorder folders and items.

  Rules for this file (same as the master profile):
  - Only facts that are true and can be shown. No invented numbers.
  - Team work says "team of N" and what Yassine did himself.
  - Certificates are described exactly as they are (participation = participation).
*/
window.PORTFOLIO = {
  person: {
    name: "Yassine Haj Hamida",
    role: "Engineering student, Industrial Instrumentation & Maintenance",
    school: "INSAT, Tunis",
    status: "Looking for a 2-month summer internship, 2027",
    intro: "I build things that mix hardware and software: a CO2 monitor with its own calibration and uncertainty tool, an OBD-II driving app, and the neon signs and website of my small business, Dhawily.",
    location: "La Goulette, Tunis, Tunisia",
    photo: "media/profile/create-a-natural-authentic-prof-723642-fx3.jpg",
    email: "hajhmidayassine@gmail.com",
    linkedin: "https://www.linkedin.com/in/yassinehajhmida/",
    github: "https://github.com/yassinehajhamida",
    cv: "cv/yassine-haj-hamida-cv-en.pdf",
    languages: "Arabic (native) · French (B1–B2) · English (B1–B2) · Spanish (A2)"
  },

  ui: {
    nav: { work: "Work", journey: "Journey", skills: "Skills", contact: "Contact", cv: "Download CV" },
    heroCv: "Download CV",
    heroContact: "Get in touch",
    foldersEyebrow: "Selected work",
    foldersTitle: "Browse my work",
    foldersLead: "Everything I've built, studied and earned, sorted by theme. Click a card for the details, photos, videos and the certificates behind it.",
    item: "item",
    items: "items",
    open: "Open",
    allFolders: "All work",
    sideTitle: "Outside engineering",
    viewProject: "View",
    myPart: "My part",
    media: "Photos & videos",
    proof: "Proof",
    openPdf: "Open the PDF",
    previous: "Previous",
    next: "Next",
    footer: "Designed and built by Yassine."
  },

  home: {
    stats: [
      { n: "72nd", l: "Baccalaureate, national rank" },
      { n: "Top 4", l: "JE INSAT Hackathon, 50+ teams" },
      { n: "1st", l: "GenAIxRobotics Challenge (team)" }
    ],
    floatCards: [
      { t: "Embedded & instrumentation", s: "Arduino · sensors · calibration" },
      { t: "Dhawily", s: "CNC · neon · web" }
    ],
    marquee: [
      "Instrumentation",
      "Embedded systems",
      "Calibration & metrology",
      "IoT",
      "Robotics",
      "Mobile apps",
      "CNC & digital manufacturing",
      "UI/UX & media"
    ],
    about: {
      eyebrow: "About",
      title: "Hardware, software, and the product around them.",
      lead: "I'm in my fourth year at INSAT, in the Industrial Instrumentation and Maintenance engineering cycle. I've been building things since I was a kid: a robotic arm at 13, robotics events, mobile apps, and now Dhawily, the small neon sign business I run with a friend. I like projects where a sensor, some code and a real user meet.",
      pillars: [
        {
          h: "What I build",
          p: "Embedded devices and measurement tools, mobile apps and dashboards, and the CNC production of real products."
        },
        {
          h: "How I work",
          p: "From the wiring to the interface and the video that presents it. In team projects I say exactly what my part was."
        },
        {
          h: "What I'm looking for",
          p: "A 2-month internship in summer 2027, in instrumentation, embedded systems, automation, robotics or Industry 4.0."
        }
      ]
    },
    journey: {
      eyebrow: "Journey",
      title: "From a robotic arm at 13 to engineering school",
      lead: "The main steps, in order.",
      steps: [
        {
          tag: "2015 – 2018",
          h: "FabLab Jeunes Science",
          p: "Electronics and Arduino training at the FabLab Jeunes Science, from age 11.",
          word: "FabLab",
          img: "media/certificates/jeunes-science-fablab-2.jpg",
          link: "#/studies/fablab"
        },
        {
          tag: "July 2017",
          h: "Youth science exchange in Germany",
          p: "At 13, a week in Weißwasser, Germany, with the second German-Tunisian youth science exchange (LJBW Dresden).",
          word: "Germany",
          img: "media/journey/509360412-3248875098608550-1656829877223269357-n.jpg",
          link: "#/awards/ljbw"
        },
        {
          tag: "2018",
          h: "My robotic arm on national TV",
          p: "After a robot-arm training at the FabLab, I built an Arduino robotic arm at 13 and presented it on national TV. Same year: TUNIROBOTS with team Black Bot.",
          word: "TV",
          img: "media/robotic-arm/tv-wide.jpg",
          link: "#/awards/tv"
        },
        {
          tag: "2023",
          h: "Baccalaureate and INSAT",
          p: "Baccalaureate in Technology with highest honours (17.93/20, 72nd nationally), then INSAT's preparatory cycle.",
          word: "Bac",
          icon: "cap",
          link: "#/studies/bac",
          img: "media/journey/957928182-1164986603071082-2289435250109915309-n.jpg"
        },
        {
          tag: "2023 – 2024",
          h: "First app",
          p: "Winou, a services marketplace built with Aziz Bounhas in FlutterFlow and Flutter.",
          word: "Winou",
          img: "media/winou/logo.jpg",
          link: "#/projects/winou"
        },
        {
          tag: "2024",
          h: "Dhawily",
          p: "Started a small custom neon sign business: CNC production, design and media, then the website.",
          word: "Dhawily",
          img: "media/dhawily/neon-logo-held.jpg",
          link: "#/experience/dhawily"
        },
        {
          tag: "2025 – 2026",
          h: "Engineering cycle, IMI",
          p: "Haniny at the JE INSAT Hackathon (top 4 of 50+), the Smart Air Quality Monitor and the Flood-Risk Dashboard.",
          word: "INSAT",
          img: "media/haniny/stage.jpg",
          link: "#/studies/insat"
        },
        {
          tag: "2026",
          h: "First internship",
          p: "SIMOP Tunisie: 3D modelling of the weeding tools of an agricultural robot in Fusion 360.",
          word: "SIMOP",
          icon: "briefcase",
          link: "#/experience/simop"
        },
        {
          tag: "2027",
          h: "Next: a summer internship",
          p: "Looking for a 2-month summer internship between IMI 4 and IMI 5.",
          word: "Now",
          img: "media/profile/portrait.jpg",
          now: true,
          link: "#/contact"
        }
      ]
    },
    skills: {
      eyebrow: "Toolkit",
      title: "Tools I use",
      lead: "Grouped by what I've actually used them for.",
      groups: [
        {
          h: "Embedded & instrumentation",
          icon: "chip",
          chips: [
            "Arduino (Nano, Uno)",
            "Sensirion SCD40",
            "OLED, I2C",
            "OBD-II",
            "GPS modules",
            "Soldering, breadboards",
            "Calibration, GUM uncertainty"
          ]
        },
        {
          h: "Programming",
          icon: "code",
          chips: ["C (Arduino)", "Dart / Flutter", "JavaScript", "React", "Next.js", "HTML / CSS"]
        },
        {
          h: "CAD & manufacturing",
          icon: "tool",
          chips: ["Fusion 360", "CNC cutting and engraving", "LED Neon Flex", "Illustrator for CNC files"]
        },
        {
          h: "Apps & dashboards",
          icon: "phone",
          chips: ["Flutter", "FlutterFlow", "React dashboards", "Next.js sites"]
        },
        {
          h: "Design & media",
          icon: "pen",
          chips: ["UI/UX", "Photoshop", "Illustrator", "After Effects", "Premiere Pro"]
        },
        {
          h: "Languages",
          icon: "globe",
          chips: ["Arabic (native)", "French B1–B2", "English B1–B2", "Spanish A2"]
        }
      ]
    },
    numbers: {
      eyebrow: "In numbers",
      title: "A few numbers",
      items: [
        { big: "17.93", small: "/20", l: "Baccalaureate average", s: "Ranked 72nd nationally" },
        { big: "Top 4", l: "JE INSAT Hackathon", s: "Out of 50+ teams, with Haniny" },
        { big: "1st", l: "GenAIxRobotics Challenge", s: "IEEE NRW, 1,000 DT prize (team)" }
      ]
    },
    contact: {
      title: "Let's talk.",
      lead: "I'm looking for a 2-month internship in summer 2027, in instrumentation, embedded systems, automation, robotics or Industry 4.0. I'm also open to remote work."
    }
  },

  folders: [
    {
      id: "projects",
      title: "Projects",
      note: "Hardware, software and apps",
      icon: "chip",
      tags: ["Embedded", "Instrumentation", "Apps", "Robotics"],
      items: [
        {
          id: "air-quality",
          title: "Smart Air Quality Monitor",
          kind: "Instrumentation · Embedded",
          date: "2025 – 2026",
          context: "INSAT personal project (PPP)",
          cover: "media/air-quality/device-oled.jpg",
          summary: "An Arduino Nano with a Sensirion SCD40 sensor and an OLED screen that measures CO2, temperature and humidity, with a calibration assistant that works out the measurement uncertainty.",
          role: "I built all of it: hardware, firmware and dashboard. Oussema Joudi helped write the report and present the pitch.",
          facts: [
            ["Board", "Arduino Nano"],
            ["Sensor", "Sensirion SCD40 (CO2, temperature, humidity)"],
            ["Display", "OLED, I2C"],
            ["Software", "Local web dashboard with a calibration mode"],
            ["Method", "GUM uncertainty budget, k = 2"]
          ],
          body: [
            "It started from a personal need: I have a dust allergy and wanted to keep an eye on the air in my room. The device shows its readings on the OLED screen and sends them to a dashboard on the computer.",
            "The part I spent the most time on is the calibration mode. A session records the initial and final conditions, builds P series of N measurements and computes the mean, the repeatability (sr) and the reproducibility (sR). It then applies the corrections (drift, resolution, certificate, temperature, humidity, interpolation between two calibration points) and builds the uncertainty budget: Type A and Type B components, combined uncertainty and expanded uncertainty with k = 2. Results export to CSV.",
            "It is a teaching prototype, not certified calibration software. The video below runs the calibration mode on simulated data."
          ],
          media: [
            {
              type: "image",
              src: "media/air-quality/device-oled.jpg",
              caption: "The device running: 21.0 °C, 65.3 %RH and 908 ppm CO2 on the OLED"
            },
            {
              type: "image",
              src: "media/air-quality/wiring-diagram.jpg",
              caption: "Wiring: Arduino Nano, SCD40 and OLED on the I2C bus"
            },
            {
              type: "video",
              src: "media/air-quality/calibration-demo.mp4",
              poster: "media/air-quality/calibration-demo-poster.jpg",
              caption: "Walkthrough of the calibration mode (simulated data, 2 min)"
            },
            {
              type: "image",
              src: "media/air-quality/calibration-live-readings.jpg",
              caption: "Live readings and session controls"
            },
            {
              type: "image",
              src: "media/air-quality/calibration-measurement-stats.jpg",
              caption: "Series statistics: mean G, sr and sR"
            },
            {
              type: "image",
              src: "media/air-quality/calibration-uncertainty-inputs.jpg",
              caption: "Correction inputs and the start of the uncertainty budget"
            },
            {
              type: "image",
              src: "media/air-quality/dashboard-session.jpg",
              caption: "Session view of the dashboard"
            },
            { type: "image", src: "media/air-quality/poster.jpg", caption: "Project poster" },
            { type: "image", src: "media/air-quality/ppp-report.jpg", caption: "Handing in the PPP report" }
          ],
          links: [],
          proofs: []
        },
        {
          id: "haniny",
          title: "Haniny",
          kind: "Mobile app · Hackathon",
          date: "November 2025",
          context: "JE INSAT Hackathon, team of 5",
          badge: "Top 4 of 50+ teams",
          cover: "media/haniny/ui-screens-mockup.jpg",
          summary: "A Flutter app that reads car data through an OBD-II adapter, scores how you drive and matches you with insurance offers that fit your score.",
          role: "I designed every screen of the app and its icon, connected the app to the OBD-II adapter, filmed and edited the promo video, and gave the presentation on the main stage.",
          facts: [
            ["Result", "Top 4 of 50+ teams, main-stage pitch"],
            ["Team", "5 people"],
            ["Stack", "Flutter, OBD-II adapter"],
            ["My part", "UI/UX, OBD-II connection, promo video, pitch"]
          ],
          body: [
            "The phone sits on the dashboard and the app reads vehicle data from the OBD-II adapter while you drive. It turns your driving into a score and recommends insurance offers that match it. It also warns you while you drive.",
            "The promo video shows a drowsiness warning from the phone camera, accident detection with an SOS flow to an emergency contact, the driving history with a score per trip, and the battery voltage read from the car.",
            "My mockups also include trip metrics and predictive maintenance notifications (tyres, oil change, brake pads, battery). The values in the mockups are sample data."
          ],
          media: [
            {
              type: "video",
              src: "media/haniny/promo.mp4",
              poster: "media/haniny/promo-title.jpg",
              caption: "Promo video I filmed and edited (60 s)"
            },
            {
              type: "image",
              src: "media/haniny/ui-screens-mockup.jpg",
              caption: "Three of the screens I designed"
            },
            {
              type: "image",
              src: "media/haniny/stage.jpg",
              caption: "Our team on the JE INSAT Hackathon stage"
            },
            {
              type: "image",
              src: "media/haniny/app-in-car-dashboard.jpg",
              caption: "The app running in the car"
            },
            { type: "image", src: "media/haniny/drowsiness-warning.jpg", caption: "Drowsiness warning" },
            { type: "image", src: "media/haniny/driving-history.jpg", caption: "Driving history and score" },
            { type: "image", src: "media/haniny/app-icon-3d.jpg", caption: "App icon" }
          ],
          links: [
            {
              label: "Dashboard code (GitHub)",
              url: "https://github.com/hajhmidayassine-cmd/haniny-dashboard"
            }
          ]
        },
        {
          id: "nrw-robot",
          title: "Voice-controlled robot",
          kind: "Robotics · Generative AI",
          date: "",
          context: "GenAIxRobotics Challenge, National Robotics Weekend (IEEE)",
          badge: "1st place · 1,000 DT",
          cover: "media/nrw-robot/robot-build.jpg",
          summary: "A robot that takes spoken commands, interprets them with generative AI and turns them into movements.",
          role: "Team project with my brother Oussema and Aziz Bounhas. I did the mechanical build and the wiring, and wrote all the code with Oussema.",
          facts: [
            ["Result", "1st place, 1,000 DT technical-challenge prize"],
            ["Event", "GenAIxRobotics Challenge, NRW (IEEE)"],
            ["My part", "Mechanical build, wiring, all the code (with Oussema)"]
          ],
          body: [
            "The challenge was to control a real robot by voice. Spoken commands go through a generative AI model, which turns them into actions the robot carries out live. Our team won the technical challenge."
          ],
          media: [
            {
              type: "image",
              src: "media/nrw-robot/first-place-podium.jpg",
              caption: "On stage with the team and the 1,000 DT first-place cheque"
            },
            {
              type: "video",
              src: "media/nrw-robot/robot-run.mp4",
              vertical: true,
              poster: "media/nrw-robot/robot-run-poster.jpg",
              caption: "The robot during the live run on the challenge field"
            },
            {
              type: "video",
              src: "media/nrw-robot/robot-run-2.mp4",
              vertical: true,
              poster: "media/nrw-robot/robot-run-2-poster.jpg",
              caption: "The robot on the field, then the team at the laptop"
            },
            {
              type: "video",
              src: "media/nrw-robot/first-place-announcement.mp4",
              vertical: true,
              poster: "media/nrw-robot/first-place-announcement-poster.jpg",
              caption: "First-place announcement on stage"
            },
            {
              type: "image",
              src: "media/nrw-robot/robot-build.jpg",
              caption: "The robot base during the build"
            },
            { type: "image", src: "media/nrw-robot/poster.jpg", caption: "Challenge announcement" }
          ],
          links: [
            { label: "Robot code (GitHub)", url: "https://github.com/yassinehajhamida/nrw-voice-robot" }
          ],
          proofs: []
        },
        {
          id: "flood",
          title: "Flood-Risk Dashboard",
          kind: "Web app · Data",
          date: "2025",
          context: "Individual project",
          cover: "media/flood/screen-1.jpg",
          summary: "A live dashboard that scores flood risk for each of Tunisia's 24 governorates from current weather data.",
          role: "My own project, built after the 2025 floods in Tunisia to warn people about the risk in their region.",
          facts: [["Coverage", "24 governorates"], ["Stack", "React, live weather data"], ["Status", "Deployed"]],
          body: [
            "It pulls live weather (rainfall over 1 to 48 hours, intensity, soil saturation) and combines it with each region's vulnerability into a flood-risk score. It also shows maintenance status (GMAO) and each region's flood history, from the 2003 Medjerda flood to recent storms."
          ],
          media: [
            { type: "image", src: "media/flood/screen-1.jpg", caption: "Region view" },
            { type: "image", src: "media/flood/screen-2.jpg", caption: "Score formula and contributions" },
            { type: "image", src: "media/flood/screen-3.jpg", caption: "Rainfall and saturation inputs" },
            { type: "image", src: "media/flood/overview.jpg", caption: "Overview of the governorates" }
          ],
          links: [
            { label: "Open the live dashboard", url: "https://haninygmao.vercel.app/" }
          ]
        },
        {
          id: "dhawily-website",
          title: "dhawily.tn",
          kind: "Web app · Next.js",
          date: "",
          context: "Built with Aziz Bounhas for Dhawily",
          cover: "media/dhawily-website/phone.jpg",
          summary: "The website of my neon sign business: customers design their sign, see the price live, and the site produces the CNC file used in production.",
          role: "I co-developed the site with Aziz Bounhas and designed the launch campaign.",
          facts: [
            ["Stack", "Next.js, SVG generation"],
            ["Languages", "French and English"],
            ["Team", "Yassine Haj Hamida, Aziz Bounhas"]
          ],
          body: [
            "The configurator has 4 steps: text, style (colour and font), size, and a preview in your room. The sign glows live with its dimensions and the price in TND. There are 12 neon colours, applied to the whole sign or piece by piece.",
            "The site also generates the CNC file used to make the sign, so there is no manual quoting or file preparation. It works on mobile."
          ],
          media: [
            { type: "image", src: "media/dhawily-website/home.jpg", caption: "Home page" },
            { type: "image", src: "media/dhawily-website/mobile-hand.jpg", caption: "Mobile version" },
            { type: "image", src: "media/dhawily-website/launch-post.jpg", caption: "Launch post I designed" }
          ],
          links: [
            { label: "Visit dhawily.tn", url: "https://dhawily.tn" },
            { label: "Code (Aziz's GitHub)", url: "https://github.com/BounhasAziz/Dhawily" }
          ],
          proofs: []
        },
        {
          id: "wassalni",
          title: "Wassalni",
          kind: "Mobile app · GPS",
          date: "",
          context: "Prototype",
          cover: "media/wassalni/logo.jpg",
          summary: "Real-time bus tracking for Tunis: GPS modules on the vehicles, and an app that gives the best route and stops.",
          role: "I designed the logo and worked on the prototype.",
          facts: [["Stack", "FlutterFlow, Flutter, GPS modules, maps"], ["Status", "Prototype"]],
          body: [
            "GPS modules installed on the vehicles send their position. The app combines the live positions with station data and maps to suggest the best route and stops."
          ],
          media: [
            {
              type: "video",
              src: "wassalni video.mp4",
              poster: "media/wassalni/logo-animation-poster.jpg",
              caption: "Logo animation"
            },
            { type: "image", src: "media/wassalni/00-tous-les-ecrans.png", caption: "App Frames" },
            { type: "image", src: "media/wassalni/app-icon.jpg", caption: "App icon on a home screen" }
          ],
          links: [
            { label: "Mobile app code (GitHub)", url: "https://github.com/yassinehajhamida/wassalni" }
          ],
          proofs: []
        },
        {
          id: "winou",
          title: "Winou",
          kind: "Mobile app · FlutterFlow",
          date: "Nov 2023 – Mar 2024",
          context: "With Aziz Bounhas",
          cover: "media/winou/app-store.jpg",
          summary: "A mobile marketplace to find, book and pay for service providers in Tunisia, from home repairs to tutoring.",
          role: "Built with Aziz Bounhas. I made the logo, the icon and the mockups.",
          facts: [["Stack", "FlutterFlow, Flutter"], ["Outcome", "Did not take off"]],
          body: [
            "The app did not find its market. It taught me a lot about building an app end to end, checking a market before building, and deciding when to stop."
          ],
          media: [
            { type: "image", src: "media/winou/app-store.jpg", caption: "Store listing mockup" },
            { type: "image", src: "media/winou/billboard.jpg", caption: "Billboard mockup" },
            { type: "image", src: "media/winou/logo.jpg", caption: "Logo" },
            { type: "image", src: "media/winou/icon.jpg", caption: "App icon" }
          ],
          links: [],
          proofs: []
        },
        {
          id: "robotic-arm",
          title: "Arduino robotic arm",
          kind: "Robotics · Embedded",
          date: "2018",
          context: "Built at 13, after a FabLab training",
          cover: "media/robotic-arm/tv-wide.jpg",
          summary: "A servo-driven robotic arm with a simple control interface, my first real build. It was featured on Tunisian national TV.",
          role: "The idea at the time was to develop it into an automatic cooker.",
          facts: [["Board", "Arduino Uno"], ["Actuators", "Servo motors"]],
          body: [],
          media: [
            {
              type: "image",
              src: "media/robotic-arm/tv-wide.jpg",
              caption: "Presenting the arm on national TV"
            },
            { type: "image", src: "media/robotic-arm/tv-close.jpg", caption: "On set" }
          ],
          links: [
            {
              label: "Watch the TV episode (from 40:00)",
              url: "https://www.youtube.com/watch?v=_rV9yjFacZ4&t=2400s"
            }
          ],
          proofs: [
            {
              label: "Robot ARM training certificate, FabLab Jeunes Science, March 2018",
              file: "docs/certificates/jeunes-science-fablab.pdf",
              image: "media/certificates/jeunes-science-fablab-3.jpg"
            }
          ]
        }
      ]
    },
    {
      id: "experience",
      title: "Experience",
      note: "Internship, business, clubs",
      icon: "briefcase",
      cover: "media/dhawily/neon-logo-held.jpg",
      tags: ["Internship", "Founder", "Media"],
      items: [
        {
          id: "simop",
          title: "SIMOP Tunisie",
          kind: "Internship · Technical department",
          date: "29 June – 29 July 2026",
          context: "Tunis",
          cover: "media/certificates/simop-internship-1.jpg",
          summary: "A one-month internship at an ISO 9001 certified IT maintenance centre, working on a research study for an agricultural robot.",
          role: "Intern in the technical department.",
          facts: [
            ["Subject", "Agricultural robot, weeding tools"],
            ["Tool", "Autodesk Fusion 360"],
            ["Handed in", "Written report and 3D models"]
          ],
          body: [
            "The study was outside the company's usual IT maintenance work. I started the structuring and 3D modelling of the robot's weeding tools in Fusion 360, and handed in a written report with the 3D models at the end of the internship."
          ],
          media: [],
          proofs: [
            {
              label: "Internship certificate",
              file: "docs/certificates/simop-internship.pdf",
              image: "media/certificates/simop-internship-1.jpg"
            }
          ],
          links: []
        },
        {
          id: "dhawily",
          title: "Dhawily",
          kind: "Founder · Custom LED neon signs",
          date: "November 2024 – now",
          context: "Small business, Tunis",
          cover: "media/dhawily/neon-logo-held.jpg",
          summary: "A small business that makes custom LED neon signs. I run it with one partner, Aziz Bounhas.",
          role: "Founder. I make the signs and handle all the design and media.",
          facts: [
            ["Production", "CNC cutting and engraving of acrylic, LED Neon Flex"],
            ["Design tool", "Adobe Illustrator"],
            ["Clients include", "Tunisie Telecom, Enactus ISGT, Stay Ondeen"],
            ["Merch", "About 100 hoodies sold to supporters"]
          ],
          body: [
            "I make the signs: I prepare the designs in Illustrator, cut and engrave the acrylic on the CNC machine and assemble the LED Neon Flex. I also do all the design and media: logo, visual identity, posts, product photos and videos.",
            "With Aziz I built dhawily.tn, where customers design their sign and the site generates the CNC file. I'm now working on a pipeline that turns a text prompt or an image into a CNC path that respects the Neon Flex limits (bend radius, segment continuity, channel width). It is not finished yet."
          ],
          media: [
            {
              type: "image",
              src: "media/dhawily/neon-logo-held.jpg",
              caption: "The Dhawily logo as a neon sign"
            },
            {
              type: "image",
              src: "media/dhawily/957928182-1164986603071082-2289435250109915309-n.jpg",
              caption: "Dhawily stand"
            },
            { type: "image", src: "media/dhawily/client-enactus.jpg", caption: "Sign for Enactus ISGT" },
            { type: "image", src: "media/dhawily/client-stay-ondeen.jpg", caption: "Sign for Stay Ondeen" },
            { type: "image", src: "media/dhawily/neon-room.jpg", caption: "Product photo" },
            { type: "image", src: "media/dhawily/hoodie.jpg", caption: "Hoodie I designed" }
          ],
          links: [
            { label: "dhawily.tn", url: "https://dhawily.tn" },
            { label: "Instagram", url: "https://www.instagram.com/dhawily.tunisie/" }
          ],
          proofs: []
        },
        {
          id: "interact",
          title: "Interact Big South Tunis",
          kind: "Club member · Media",
          date: "June 2020 – July 2021",
          context: "Volunteer",
          cover: "media/certificates/interact-big-south-1.jpg",
          summary: "Youth service club. I handled the club's media: posts, reels and event promotion.",
          role: "Member, in charge of media.",
          facts: [],
          body: [],
          media: [],
          proofs: [
            {
              label: "Membership certificate",
              file: "docs/certificates/interact-big-south.pdf",
              image: "media/certificates/interact-big-south-1.jpg"
            }
          ],
          links: []
        },
        {
          id: "aerobotix",
          title: "AeRobotix INSAT",
          kind: "Robotics club · Member",
          date: "",
          context: "INSAT",
          summary: "INSAT's robotics club. I took part in the ENSIT line follower competition and helped with the club's media.",
          role: "Member.",
          facts: [],
          body: [],
          media: [],
          links: [],
          proofs: []
        }
      ]
    },
    {
      id: "studies",
      title: "Studies",
      note: "INSAT and before",
      icon: "cap",
      tags: ["Engineering", "Baccalaureate", "Training"],
      items: [
        {
          id: "insat",
          title: "INSAT, Industrial Instrumentation & Maintenance",
          cover: "media/air-quality/ppp-report.jpg",
          kind: "Engineering degree",
          date: "2023 – 2028 (expected)",
          context: "Tunis",
          summary: "National Institute of Applied Sciences and Technology. I'm in IMI 4, the second year of the engineering cycle, in 2026–2027.",
          role: "",
          facts: [
            ["Preparatory cycle", "Mathematics, physics, computer science (2023 – 2025)"],
            ["Engineering cycle", "IMI, 2025 – 2028"],
            ["Personal project 2025–26", "Smart Air Quality Monitor"]
          ],
          body: [],
          media: [],
          links: [
            { label: "See the PPP project", url: "#/projects/air-quality" }
          ]
        },
        {
          id: "bac",
          title: "Baccalaureate, Technology",
          kind: "Highest honours (Mention Très Bien)",
          date: "2023",
          context: "Lycée Pilote de l'Ariana",
          summary: "Average of 17.93/20, ranked 72nd nationally.",
          role: "",
          facts: [["Average", "17.93 / 20"], ["Rank", "72nd nationally"]],
          body: [],
          media: []
        },
        {
          id: "fablab",
          title: "FabLab training",
          kind: "Electronics and Arduino",
          date: "2015 – 2018",
          context: "Association Jeunes Science de Tunisie",
          cover: "media/certificates/jeunes-science-fablab-2.jpg",
          summary: "Where I started: an electronics course in 2016 (breadboards, schematics, soldering) and a 3-day Robot ARM course in 2018 (Arduino Uno, building an arm).",
          role: "",
          facts: [
            ["Dec 2015", "Scientific days, Club Jeunes Science Banlieue Nord"],
            ["Oct 2016", "Initiation à l'Électronique, 17–20 Oct"],
            ["Mar 2018", "Robot ARM, 19–21 Mar"]
          ],
          body: [],
          media: [],
          proofs: [
            {
              label: "Three certificates (2015, 2016, 2018)",
              file: "docs/certificates/jeunes-science-fablab.pdf",
              image: "media/certificates/jeunes-science-fablab-2.jpg"
            }
          ]
        },
        {
          id: "languages",
          title: "Languages",
          kind: "",
          date: "",
          context: "",
          summary: "Arabic (native), French (B1–B2), English (B1–B2), Spanish (A2, five years at school). No tests taken yet.",
          role: "",
          facts: [],
          body: [],
          media: []
        }
      ]
    },
    {
      id: "awards",
      title: "Awards & certificates",
      note: "Competitions and proof",
      icon: "trophy",
      tags: ["Competitions", "Certificates", "TV"],
      items: [
        {
          id: "nrw",
          title: "GenAIxRobotics Challenge, 1st place",
          kind: "National Robotics Weekend (IEEE)",
          date: "",
          context: "Team",
          cover: "media/nrw-robot/first-place-podium.jpg",
          summary: "First place and the 1,000 DT technical-challenge prize with our voice-controlled robot.",
          role: "Mechanical build, wiring, and all the code with my brother Oussema.",
          facts: [],
          body: [],
          media: [
            {
              type: "image",
              src: "media/nrw-robot/first-place-podium.jpg",
              caption: "On stage with the team and the 1,000 DT first-place cheque"
            },
            {
              type: "video",
              src: "media/nrw-robot/first-place-announcement.mp4",
              vertical: true,
              poster: "media/nrw-robot/first-place-announcement-poster.jpg",
              caption: "First-place announcement on stage"
            }
          ],
          links: [
            { label: "See the robot", url: "#/projects/nrw-robot" }
          ]
        },
        {
          id: "je-insat",
          title: "JE INSAT Hackathon, top 4 of 50+",
          kind: "Hackathon",
          date: "November 2025",
          context: "Team of 5",
          cover: "media/haniny/stage.jpg",
          summary: "Top 4 out of more than 50 teams with Haniny, and a pitch on the main stage.",
          role: "UI/UX, OBD-II connection, promo video, pitch.",
          facts: [],
          body: [],
          media: [
            { type: "image", src: "media/haniny/stage.jpg", caption: "On stage" }
          ],
          links: [
            { label: "See Haniny", url: "#/projects/haniny" }
          ]
        },
        {
          id: "impress",
          title: "IMPRESS Hackathon, 2nd prize",
          kind: "24-hour cinematography hackathon, INSAT Press Club",
          date: "",
          context: "Team of 4",
          badge: "2nd prize of 40+ teams",
          summary: "A 24-hour cinematography hackathon organised by the INSAT Press Club. Our team made a short film and won second prize out of more than 40 teams.",
          role: "",
          facts: [],
          body: [],
          media: []
        },
        {
          id: "tunirobots",
          title: "TUNIROBOTS 2018",
          kind: "9th National Tunisian Day of Robotics",
          date: "April 2018",
          context: "INSAT · team Black Bot",
          cover: "media/certificates/tunirobots-2018-1.jpg",
          summary: "Took part with team Black Bot in the national robotics day held at INSAT.",
          role: "",
          facts: [],
          body: [],
          media: [],
          proofs: [
            {
              label: "Certificate of participation",
              file: "docs/certificates/tunirobots-2018.pdf",
              image: "media/certificates/tunirobots-2018-1.jpg"
            }
          ]
        },
        {
          id: "ljbw",
          title: "German-Tunisian Youth Science Exchange",
          kind: "\"Technology meets handcraft\"",
          date: "10 – 16 July 2017",
          context: "Weißwasser, Germany · LJBW",
          cover: "media/certificates/ljbw-dresden-2017-1.jpg",
          summary: "One week in Germany with the second German-Tunisian youth science exchange, organised with the Association Jeunes Science de Tunisie.",
          role: "",
          facts: [],
          body: [],
          media: [],
          proofs: [
            {
              label: "Certificates of participation (English and Arabic)",
              file: "docs/certificates/ljbw-dresden-2017.pdf",
              image: "media/certificates/ljbw-dresden-2017-1.jpg"
            }
          ]
        },
        {
          id: "tv",
          title: "On Tunisian national TV",
          kind: "TV feature",
          date: "",
          context: "",
          cover: "media/robotic-arm/tv-close.jpg",
          summary: "Presented my Arduino robotic arm on a national TV programme.",
          role: "",
          facts: [],
          body: [],
          media: [],
          links: [
            { label: "Watch (from 40:00)", url: "https://www.youtube.com/watch?v=_rV9yjFacZ4&t=2400s" },
            { label: "See the arm", url: "#/projects/robotic-arm" }
          ]
        },
        {
          id: "fablab-certs",
          title: "FabLab certificates",
          kind: "Electronics and Robot ARM training",
          date: "2015 – 2018",
          context: "Association Jeunes Science de Tunisie",
          cover: "media/certificates/jeunes-science-fablab-3.jpg",
          summary: "Scientific days (2015), Initiation à l'Électronique (2016) and Robot ARM (2018).",
          role: "",
          facts: [],
          body: [],
          media: [],
          proofs: [
            {
              label: "Three certificates",
              file: "docs/certificates/jeunes-science-fablab.pdf",
              image: "media/certificates/jeunes-science-fablab-3.jpg"
            }
          ]
        }
      ]
    },
    {
      id: "design",
      title: "Design & visuals",
      note: "Branding, UI, video",
      icon: "pen",
      tier: 2,
      tags: ["Identity", "UI/UX", "Motion", "Photo"],
      items: [
        {
          id: "dhawily-identity",
          title: "Dhawily identity",
          kind: "Branding · Social media · Merch",
          date: "2024 – now",
          context: "",
          cover: "media/dhawily/brand-logo-card.jpg",
          summary: "Logo, visual identity, social posts, product photos and the hoodie for my neon business.",
          role: "All made by me.",
          facts: [],
          body: [],
          media: [
            { type: "image", src: "media/dhawily/brand-logo-card.jpg", caption: "Logo and brand card" },
            { type: "image", src: "media/dhawily/hoodie.jpg", caption: "Hoodie" },
            { type: "image", src: "media/dhawily-website/launch-post.jpg", caption: "Website launch post" },
            { type: "image", src: "media/dhawily/neon-room.jpg", caption: "Product photo" }
          ],
          links: [],
          proofs: []
        },
        {
          id: "haniny-ui",
          title: "Haniny app design",
          kind: "UI/UX · Icon · Promo video",
          date: "November 2025",
          context: "JE INSAT Hackathon",
          cover: "media/haniny/app-icon-3d.jpg",
          summary: "Every screen of the Haniny app, its bilingual logo and icon, and the promo video.",
          role: "All made by me, in a team of 5.",
          facts: [],
          body: [],
          media: [
            { type: "image", src: "media/haniny/ui-screens-mockup.jpg", caption: "App screens" },
            { type: "image", src: "media/haniny/logo.jpg", caption: "Logo, Latin and Arabic" },
            { type: "image", src: "media/haniny/app-icon-homescreen.jpg", caption: "Icon on a home screen" },
            {
              type: "video",
              src: "media/haniny/promo.mp4",
              poster: "media/haniny/promo-title.jpg",
              caption: "Promo video"
            },
            { type: "image", src: "media/haniny/promo-title.jpg", caption: "Title frame" }
          ],
          links: [
            { label: "See the project", url: "#/projects/haniny" }
          ]
        },
        {
          id: "wassalni-logo",
          title: "Wassalni logo",
          kind: "Logo · Motion",
          date: "",
          context: "",
          cover: "media/wassalni/logo.jpg",
          summary: "A bilingual logo, Latin and Arabic calligraphy, with a short animation.",
          role: "Made by me.",
          facts: [],
          body: [],
          media: [
            { type: "image", src: "media/wassalni/logo.jpg", caption: "Logo" },
            {
              type: "video",
              src: "wassalni video.mp4",
              poster: "media/wassalni/logo-animation-poster.jpg",
              caption: "Logo animation"
            }
          ]
        },
        {
          id: "winou-branding",
          title: "Winou branding",
          kind: "Logo · Mockups",
          date: "2023 – 2024",
          context: "",
          cover: "media/winou/logo.jpg",
          summary: "Bilingual logo, app icon and launch mockups for the Winou app.",
          role: "Made by me.",
          facts: [],
          body: [],
          media: [
            { type: "image", src: "media/winou/logo.jpg", caption: "Logo" },
            { type: "image", src: "media/winou/icon.jpg", caption: "App icon" },
            { type: "image", src: "media/winou/billboard.jpg", caption: "Billboard mockup" }
          ]
        },
        {
          id: "associamed",
          title: "AssociaMed Tunis exchange camps",
          kind: "Video · Event coverage",
          date: "",
          context: "AssociaMed Tunis · 2 months",
          cover: "",
          summary: "I filmed AssociaMed Tunis's exchange camps, where doctors from around the world come to Tunisia for a one-month hospital internship and then a tour of the country.",
          role: "I filmed the camps and published the videos on the AssociaMed Tunis page.",
          facts: [
            ["Organisation", "AssociaMed Tunis"],
            ["Duration", "2 months"],
            ["Filmed", "Hospital internships and the tour of Tunisia"],
            ["Published on", "The AssociaMed Tunis page"]
          ],
          body: [
            "Each camp brings doctors from around the world to Tunisia for a one-month internship in hospitals. After that, they tour the country to get to know Tunisia.",
            "I worked with AssociaMed Tunis for two months on the media for these camps: I filmed the internships and the tour and published the videos on the association's page."
          ],
          media: [],
          links: [],
          proofs: []
        }
      ]
    },
    {
      id: "sports",
      title: "Sports",
      note: "Kickboxing, karate",
      icon: "fist",
      tier: 3,
      tags: ["Kickboxing", "Karate", "Belts"],
      items: [
        {
          id: "kickboxing",
          title: "Kickboxing",
          kind: "Kram Team Fight Club · Association Tunisienne des Arts Martiaux",
          date: "2015 – 2019",
          context: "Tunis",
          cover: "media/certificates/kickboxing-5.jpg",
          summary: "Kickboxing at Kram Team Fight Club, from the yellow belt in 2015 to the federal blue belt in 2019. The diplomas are issued under the Tunisian Federation of Kick & Thai Boxing, Savate and associated disciplines.",
          role: "",
          facts: [
            ["Nov 2015", "Yellow belt"],
            ["Mar 2016", "Orange belt"],
            ["Mar 2016", "K-1 attestation, World Martial Kombat Federation (WMKF Italia)"],
            ["Nov 2016", "Green belt"],
            ["May 2018", "Blue belt"],
            ["Apr 2019", "Federal blue belt"]
          ],
          body: [],
          media: [
            {
              type: "image",
              src: "media/certificates/kickboxing-5.jpg",
              caption: "Federal blue belt diploma, 2019"
            },
            { type: "image", src: "media/certificates/kickboxing-4.jpg", caption: "Blue belt diploma, 2018" },
            { type: "image", src: "media/certificates/kickboxing-3.jpg", caption: "Green belt diploma, 2016" },
            {
              type: "image",
              src: "media/certificates/kickboxing-2.jpg",
              caption: "Orange belt diploma, 2016"
            },
            {
              type: "image",
              src: "media/certificates/kickboxing-1.jpg",
              caption: "Yellow belt diploma, 2015"
            },
            {
              type: "image",
              src: "media/certificates/kickboxing-6.jpg",
              caption: "K-1 attestation, WMKF Italia, 2016"
            }
          ],
          proofs: [
            {
              label: "Belt diplomas and K-1 attestation",
              file: "docs/certificates/kickboxing-kram-team.pdf",
              image: "media/certificates/kickboxing-5.jpg"
            }
          ],
          links: []
        },
        {
          id: "karate",
          title: "Karate",
          kind: "Association Sportive du Lac",
          date: "2010 – 2014",
          context: "Tunis",
          cover: "media/certificates/karate-as-lac-1.jpg",
          summary: "Started karate as a child: yellow belt (5th kyu) and orange belt (4th kyu) in 2010, and took part in the 14th karate event at the El Menzah 6 youth and cultural centre in 2014.",
          role: "",
          facts: [
            ["Jan 2010", "Yellow belt, 5th kyu"],
            ["May 2010", "Orange belt, 4th kyu"],
            ["May 2014", "14th karate event, El Menzah 6 youth and cultural centre"]
          ],
          body: [],
          media: [
            {
              type: "image",
              src: "media/certificates/karate-as-lac-1.jpg",
              caption: "Yellow belt diploma, 2010"
            },
            {
              type: "image",
              src: "media/certificates/karate-as-lac-2.jpg",
              caption: "Orange belt diploma, 2010"
            },
            {
              type: "image",
              src: "media/certificates/karate-as-lac-3.jpg",
              caption: "Participation certificate, 2014"
            }
          ],
          proofs: [
            {
              label: "Belt diplomas and tournament certificate",
              file: "docs/certificates/karate-as-lac.pdf",
              image: "media/certificates/karate-as-lac-1.jpg"
            }
          ]
        }
      ]
    }
  ]
};

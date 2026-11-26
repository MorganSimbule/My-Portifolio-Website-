export const profile = {
  name: "Morgan Simbule",
  title: "Computer Science Graduate",
  subtitle: "Full-stack, Machine Learning, Embedded/IoT, Distributed Systems, Cloud Computing",
  photo: "/photo.jpg",
  cv: "/Morgan_CV.pdf",
  email: "morgansimbulejr@gmail.com",
  github: "https://github.com/MorganSimbule",
  linkedin: "https://www.linkedin.com/in/morgan-simbule-714293337/",
  location: "Zambia",
  about: [
    "I'm a Computer Science graduate from the University of Zambia with experience building web apps, machine learning systems, and IoT devices.",
    "I enjoy solving real problems, especially around financial inclusion and practical embedded systems.",
    "I'm open to graduate roles, internships, and freelance work.",
  ],
};

export const skills = {
  Languages: ["JavaScript", "Python", "Java", "C/C++", "SQL"],
  Web: ["React", "Node.js", "REST APIs", "HTML/CSS"],
  "ML & Data": ["scikit-learn", "Pandas", "Jupyter"],
  "Hardware / IoT": ["ESP32", "Arduino", "Raspberry Pi", "Sensors & Actuators"],
  "DevOps": ["GitHub", "Docker Desktop"],
  Tools: ["Git & GitHub", "Linux", "VS Code"],
};

export const projects = [
  {
    title: "Mobile Money Agent Credit Scoring",
    category: "Machine Learning",
    summary: "Multi-class credit scoring system for mobile money agents.",
    role: "Final year project: data, modelling, and backend.",
    stack: ["Python", "scikit-learn", "REST API"],
    image: "/projects/credit-scoring.png",
    repo: "https://github.com/MorganSimbule/Agent-Credit-Scoring-System",
    demo: "",
  },
  {
    title: "Lufwanyama Town Council Data Mining & Warehousing",
    category: "Data",
    summary: "Dataset and data warehousing project covering council CDF projects, budgets, revenue and grants, and community development programmes.",
    role: "Data mining and data warehousing.",
    stack: ["Data Mining", "Data Warehousing"],
    image: "",
    repo: "https://github.com/SezyZambia/Lufwanyama_DataMining", // paste your GitHub repo link between the quotes
    demo: "",
  },
  {
    title: "Coop Watch",
    category: "IoT",
    summary: "Dashboard that monitors coop sensors and controls the door and heat lamp.",
    role: "Firmware and React UI.",
    stack: ["ESP32", "React", "REST API"],
    image: "/projects/coop-watch.png",
    repo: "https://github.com/MorganSimbule/coop-watch",
    demo: "",
  },
  {
    title: "School Website",
    category: "Web",
    summary: "Public website for a school, with news, admissions info, and contact pages.",
    role: "Design and full-stack development.",
    stack: ["React", "Node.js"],
    image: "/projects/school-site.png",
    repo: "",
    demo: "",
  },
];

export const education = [
  {
    title: "BSc Computer Science",
    major: "Computer Systems Engineering",
    place: "University of Zambia (UNZA)",
    period: "2022 – 2026",
    note: "Department of Computing and Informatics. Final year project supervised by Dr. Lighton Phiri.",
  },
];

export const certifications = [
  {
    title: "AWS Academy Graduate: Cloud Foundations",
    issuer: "AWS Academy (20 hours)",
    date: "Oct 2026",
    url: "https://www.credly.com/go/wEcYQQma",
    icon: "☁️",
  },
  {
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy (University of Zambia)",
    date: "Apr 2025",
    url: "/certificates/ccna-intro-to-networks.pdf",
    icon: "🌐",
  },
  {
    title: "NDG Linux Essentials",
    issuer: "Cisco Networking Academy",
    date: "Oct 2024",
    url: "/certificates/linux-essentials.pdf",
    icon: "🐧",
  },
  {
    title: "NDG Linux Unhatched",
    issuer: "Cisco Networking Academy",
    date: "Oct 2024",
    url: "/certificates/linux-unhatched.pdf",
    icon: "🐧",
  },
  {
    title: "IT Essentials: PC Hardware and Software",
    issuer: "Cisco Networking Academy",
    date: "Aug 2024",
    url: "/certificates/it-essentials.pdf",
    icon: "💻",
  },
];
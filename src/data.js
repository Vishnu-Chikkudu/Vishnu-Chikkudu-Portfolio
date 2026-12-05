// Edit this file to update your portfolio.
export const profile = {
  name: "Vishnu Chikkudu",
  role: "Software Engineer focused on AI/ML and full-stack web development",
  location: "Hyderabad, Telangana",
  cgpa: "7.50",
  intro:
    "I build responsive web applications with Python, JavaScript and React. I completed my B.Tech in AI & ML and I'm now training in Python full stack development at NxtWave, Hyderabad.",
  summary:
    "Software engineer with a strong foundation in software development, web technologies and problem solving. I build responsive web applications using modern JavaScript frameworks and Python-based solutions, and I care about clean, maintainable code and continuous learning. I have a solid understanding of RESTful APIs, version control and collaborative development practices.",
};

const email = "chikkuduv3@gmail.com";

export const links = {
  email,
  phone: "+91 79959 090522",
  // Opens a Gmail compose window in a new tab (works without a mail app installed)
  gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent("Hello Vishnu")}`,
  linkedin: "https://www.linkedin.com/in/vishnu-chikkudu-3762b32a5/",
  github: "https://github.com/Vishnu-Chikkudu",
  githubUser: "Vishnu-Chikkudu", // GitHub stats and calendar read from this username
  leetcode: "https://leetcode.com/u/VISHNU_CHIKKUDU/",
  resume: "/Vishnu_Chikkudu_Resume.pdf",
  // Contact form posts via FormSubmit (no account needed). The FIRST message triggers an
  // activation email to the address above: click "Activate" once, then messages arrive normally.
  formEndpoint: `https://formsubmit.co/ajax/${email}`,
};

export const skills = {
  Languages: ["Python", "JavaScript", "SQL"],
  Frontend: ["React", "HTML5", "CSS3", "Tailwind CSS", "Responsive Web Design"],
  "Backend & Database": ["API Integration", "MySQL", "SQLite"],
  Tools: ["Git", "GitHub", "VS Code", "Netlify"],
};

export const education = [
  {
    title: "Python Full Stack",
    org: "NxtWave Intensive, Hyderabad",
    period: "2026 to 2027",
    detail: "Python, JavaScript, React, MySQL, REST APIs",
  },
  {
    title: "Bachelor of Technology (B.Tech)",
    org: "SVS Group of Institutions, Hanamkonda",
    period: "2022 to 2026",
    detail: "Artificial Intelligence and Machine Learning · CGPA 7.50",
  },
];

export const projects = [
  {
    title: "Movie Finder",
    description:
      "A movie search app that shows title, rating, release year and overview using live data from the TMDB API, with loading and error states handled. Deployed on Netlify.",
    tags: ["React", "JavaScript", "TMDB API", "CSS3"],
    image: "/projects/movie-finder.jpg",
    alt: "Screenshot of the Movie Finder app showing the search bar, sort filters and a movie result",
    github: "https://github.com/ChikkuduVishnu/movie-search-app",
    live: "https://movie-finder-vishnu.netlify.app",
  },
  {
    title: "Portfolio Website",
    description:
      "A responsive personal portfolio showcasing projects, skills and achievements, built for performance, accessibility and a clean interface. Deployed on Netlify.",
    tags: ["React", "Vite", "CSS3", "Netlify"],
    image: "/projects/portfolio.jpg",
    alt: "Screenshot of the portfolio homepage in dark mode with the hero section and highlight cards",
    github: "https://github.com/Vishnu-Chikkudu/Vishnu-Chikkudu-Portfolio",
    live: "https://vishnu-chikkudu-portfolio.netlify.app",
  },
];

export const roles = ["an AI/ML enthusiast", "a full-stack developer", "a Python and React builder"];

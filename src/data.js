
// Edit this file to update your portfolio.
export const profile = {
  name: "Vishnu Chikkudu",
  role: "Python Developer",
  location: "Hyderabad, Telangana",
  cgpa: "7.50",

  intro:
    "I'm a Python Developer with 300+ hours of hands-on coding experience, building responsive, API-driven applications using Python, JavaScript and React.",

  summary:
    "Python Developer with 300+ hours of hands-on coding experience building responsive, API-driven web applications using Python, JavaScript, and React. Built and deployed Movie Finder, a movie search app powered by the TMDB REST API with real-time data, loading states, and error handling, along with a responsive Portfolio Website, both live on Netlify. Skilled in consuming and integrating RESTful APIs, writing clean, maintainable code, and collaborating through Git and GitHub. Currently strengthening full-stack skills in the NxtWave Intensive Python Full Stack program.",
};

const email = "chikkuduv3@gmail.com";

export const links = {
  email,
  phone: "+91 79959 090522",

  // Opens a Gmail compose window
  gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent("Hello Vishnu")}`,

  linkedin: "https://www.linkedin.com/in/vishnu-chikkudu-3762b32a5/",

  github: "https://github.com/Vishnu-Chikkudu",
  githubUser: "Vishnu-Chikkudu",

  leetcode: "https://leetcode.com/u/VISHNU_CHIKKUDU/",

  resume: "/Vishnu_Chikkudu_Resume.pdf",

  // Contact form using FormSubmit
  formEndpoint: `https://formsubmit.co/ajax/${email}`,
};

export const skills = {
  Languages: [
    "Python",
    "JavaScript",
    "SQL",
  ],

  Frontend: [
    "HTML5",
    "CSS3",
    "React",
    "Tailwind CSS",
    "Responsive Web Design",
  ],

  "Backend & Database": [
    "REST APIs",
    "API Integration",
    "MySQL",
    "SQLite",
  ],

  Tools: [
    "Git",
    "GitHub",
    "VS Code",
    "Netlify",
  ],
};

export const education = [
  {
    title: "Python Full Stack Training",
    org: "NxtWave Intensive, Hyderabad",
    period: "2026 to 2027",
    detail: "",
  },
  {
    title: "Bachelor of Technology (B.Tech)",
    org: "SVS Group of Institutions, Hanamkonda",
    period: "2022 to 2026",
    detail: "",
  },
];

export const projects = [
  {
    title: "Movie Finder",
    description:
      "A movie search application powered by the TMDB REST API, displaying real-time movie information including ratings, release years and overviews, with loading and error handling. Deployed on Netlify.",

    tags: [
      "React",
      "JavaScript",
      "TMDB API",
      "REST API",
      "CSS3",
    ],

    image: "/projects/movie-finder.jpg",
    alt: "Movie Finder application screenshot",

    github:
      "https://github.com/ChikkuduVishnu/movie-search-app",

    live:
      "https://movie-finder-vishnu.netlify.app",
  },

  {
    title: "Portfolio Website",
    description:
      "A responsive personal portfolio showcasing technical skills, education and projects, built with React and Vite, with accessibility and responsive design in mind. Deployed on Netlify.",

    tags: [
      "React",
      "JavaScript",
      "Vite",
      "CSS3",
      "Netlify",
    ],

    image: "/projects/portfolio.jpg",
    alt: "Personal portfolio website screenshot",

    github:
      "https://github.com/Vishnu-Chikkudu/Vishnu-Chikkudu-Portfolio",

    live:
      "https://vishnu-chikkudu-portfolio.netlify.app",
  },
];

export const roles = [
  "a Python Developer",
];

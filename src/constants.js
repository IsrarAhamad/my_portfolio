// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
import imaPRO from './assets/company_logo/imaPRO.svg';

// Education Section Logo's
import aktu from './assets/education_logo/aktu.png';
import upboard from './assets/education_logo/upboard.png';

// Project Section Logo's
import proLinkedInConnect from './assets/work_logo/proLinkedInConnect.png';
import videocallProject from './assets/work_logo/videocallProject.png';
import RoyalPhoeniciaHotel from './assets/work_logo/RoyalPhoeniciaHotel.png';
import turistPlace from './assets/work_logo/turistPlace.png';
import sidebarMenu from './assets/work_logo/sidebarMenu.png';
import zerodha from './assets/work_logo/zerodha.png';

export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'GSAP', logo: gsapLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: imaPRO,
      role: "Fullstack Developer",
      company: "imaPRO",
      date: "01 July 2025 - 30 August 2025",
      desc: "Developed dynamic and scalable web applications using the MERN stack, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "TypeScript",
        "Node JS",
        "Tailwind CSS",
        "MongoDb",
        "Redux",
        " Next Js",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: aktu,
      school: "Dr. APJ Abdul Kalam Technical University, Lucknow",
      date: "Sept 2022 - Present",
      grade: "8.2 CGPA",
      desc: "I am pursuing my Bachelor's degree (B.Tech) in Computer Science and Engineering from, RR Institute Of Modern Technology Lucknow.I gained a strong foundation in programming, software development, and computer science principles.I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at RRGI  has been instrumental in shaping my technical abilities and professional growth.",
      degree: "Bacheler's in Computer Science And Engineering",
    },
    {
      id: 1,
      img: upboard,
      school: "RVK Inter college Basti,UP",
      date: "Apr 2020 - March 2021",
      grade: "72%",
      desc: "I completed my class 12 education from RVK Inter college, under the UP board, where I studied Physics, Chemistry, and Mathematics (PCM)",
      degree: "XII - Physics, Chemistry, and Mathematics ",
    },
    {
      id: 2,
      img: upboard,
      school: "RVK Inter college Basti,UP",
      date: "Apr 2019 - March 2020",
      grade: "81%",
      desc: "I completed my class 10 education from RVK Inter college, under the UP board, where I studied Physics, Chemistry, Mathematics, Social Science, and English.",
      degree: "High School ",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Pro LinkedIn Connect",
      description:
        "Pro LinkedIn Connect is a full-stack social networking platform where users can create accounts, make posts, connect with professionals, and share work experience. Built with React.js, Node.js, Express, and MongoDB, it allows users to build and manage their professional network, interact through posts, and showcase skills and projects.",
      image: proLinkedInConnect,
      tags: ["HTML", "CSS", "JavaScript","Redux","mongoDb","express", "Next JS", "API"],
      github: "https://github.com/IsrarAhamad/ProLinkedinConnect.git",
      webapp: "https://pro-linkedin-connect.vercel.app/",
    },
    {
      id: 1,
      title: "Video Calling and Chat Application",
      description:
        "A full-stack real-time communication platform where users can register, send instant messages, and make high-quality video calls. Built with React.js, Node.js, Express, Socket.io, and WebRTC, it enables seamless one-to-one or group communication, supporting text chat, video calls, and user presence features. The project focuses on real-time connectivity, smooth user experience, and secure data transfer.",
      image: videocallProject,
      tags: ["React JS", "Node.js", "MongoDB", "Express", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/IsrarAhamad/videoCalling_chatApp.git",
      webapp: "https://videocalling-chatapp-1-ykoh.onrender.com/",
    },
    {
      id: 2,
      title: "Royal Phoenicia Hotel",
      description:
        "A frontend hotel website where users can explore hotel facilities, browse room types, and view room quality and amenities. Built with React.js, it offers a clean, interactive, and responsive interface to showcase the hotel's offerings and enhance user experience. The website also includes detailed sections for dining, leisure, and other services, giving users a complete overview of the hotel experience.",
      image: RoyalPhoeniciaHotel,
      tags: ["React JS", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/IsrarAhamad/RoyalPhoeniciaHotelFrontend.git",
      webapp: "https://royalphoeniciahotelfrontend.onrender.com/",
    },
    {
      id: 3,
      title: "Sidebar Menu",
      description:
        "Sidebar Menu is a responsive navigation sidebar built using only HTML and CSS. Users can easily navigate through different sections of a website with a sleek and interactive menu design. The sidebar includes hover effects and smooth transitions, making it visually appealing and user-friendly.",
      image: sidebarMenu,
      tags: ["HTML", "CSS", "Responsive Design", "Animations"],
      github: "https://github.com/IsrarAhamad/sideBarMenu.git",
      webapp: "https://sidebarmenu-qonl.onrender.com/",
    },
    {
      id: 4,
      title: "TuristPlace Website",
      description:
        "A full-stack web application that allows users to browse and book tourist accommodations similar to Airbnb. Users can create accounts, search for destinations, view property details, and check room availability. Property owners can list their accommodations with images, descriptions, and pricing. The project is built using React.js for frontend, Node.js and Express.js for backend, and MongoDB for database management, with a responsive design to ensure a seamless experience across devices. It also includes user authentication, booking management, and interactive UI components to provide a real-world travel booking experience.",
      image: turistPlace,
      tags: ["JavaScript", "Mongodb","Node.js", "HTML", "CSS",],
      github: "https://github.com/IsrarAhamad/TouristPlaceWebsite.git",
      webapp: "https://wanderlust-2-6mua.onrender.com/listings",
    },
    {
      id: 5,
      title: "Zerodha Clone",
      description:
        "A full-stack web application that replicates the core functionality of the Zerodha trading platform. Users can create accounts, view real-time stock prices, manage their portfolio, and execute buy/sell orders. The project features interactive charts, stock search, and order tracking, providing a realistic trading experience. Built with React.js for frontend, Node.js/Express.js for backend, and MongoDB for database management, it demonstrates user authentication, secure data handling, and dynamic UI updates, giving users a practical understanding of a stock trading application.",
      image: zerodha,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/IsrarAhamad/ZerodhaComplete",
      webapp: "https://github.com/IsrarAhamad/ZerodhaComplete",
    },
  ];  
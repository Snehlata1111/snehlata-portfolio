import { meta, shopify, starbucks, tesla } from "../assets/images";
import {
    car,
    contact,
    css,
    estate,
    express,
    git,
    github,
    html,
    javascript,
    linkedin,
    mongodb,
    motion,
    mui,
    nextjs,
    nodejs,
    pricewise,
    react,
    redux,
    sass,
    snapgram,
    summiz,
    tailwindcss,
    threads,
    typescript
} from "../assets/icons";

export const skills = [
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: express,
        name: "Express",
        type: "Backend",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: mongodb,
        name: "MongoDB",
        type: "Database",
    },
    {
        imageUrl: motion,
        name: "Motion",
        type: "Animation",
    },
    {
        imageUrl: mui,
        name: "Material-UI",
        type: "Frontend",
    },
    {
        imageUrl: nextjs,
        name: "Next.js",
        type: "Frontend",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    {
        imageUrl: redux,
        name: "Redux",
        type: "State Management",
    },
    {
        imageUrl: sass,
        name: "Sass",
        type: "Frontend",
    },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
    {
        imageUrl: typescript,
        name: "TypeScript",
        type: "Frontend",
    }
];

export const experiences = [
    {
        title: "Aircraft Trajectory Prediction Intern",
        company_name: "Research AI/ML Internship",
        icon: starbucks,
        iconBg: "#accbe1",
        date: "Jun 2024 - Aug 2024",
        points: [
            "Processed and prepared 50,000+ flight and radar records, engineering categorical and continuous features that reduced preprocessing time by 20%.",
            "Built and analyzed an LSTM-based predictive model in PyTorch, achieving consistent accuracy and reducing prediction variance by 15% across multiple flight scenarios.",
            "Validated model performance using F1-score, ensuring reliable trajectory forecasts for research and analysis use cases.",
            "Improved data pipeline efficiency and model consistency for better aviation research outcomes.",
        ],
    },
    {
        title: "Creative Engineer",
        company_name: "Esummit 2024 - Innovation Garage, NIT Warangal",
        icon: tesla,
        iconBg: "#fbc3bc",
        date: "Jan 2024 - Apr 2024",
        points: [
            "Developed a fully responsive website for Esummit 2024 supporting 500+ participants and ensuring accessibility across devices.",
            "Converted Figma prototypes into reusable HTML, CSS, and JavaScript components while maintaining design consistency.",
            "Streamlined workflows and testing pipelines, reducing design-to-deployment time by 40%.",
            "Collaborated with teams to deliver faster feature rollouts and improved user experience.",
        ],
    },
    {
        title: "Software Engineer",
        company_name: "Personal Projects & Development",
        icon: shopify,
        iconBg: "#b7e4c7",
        date: "2024 - Present",
        points: [
            "Built AI-powered systems using Gemini API, Neo4j, and LLM integration for intelligent query generation.",
            "Developed real-time WebRTC applications with live chat, screen sharing, and scalable communication architecture.",
            "Worked on cryptographic optimization projects using PSO and GA for performance and security improvements.",
            "Focused on backend systems, automation, debugging, and scalable software engineering solutions.",
        ],
    },
    {
        title: "Polyglot Computer Science Graduate",
        company_name: "NIT Warangal",
        icon: meta,
        iconBg: "#a2d2ff",
        date: "2021 - 2025",
        points: [
            "Built strong foundations in Data Structures, Operating Systems, Computer Networks, Distributed Systems, and Software Engineering.",
            "Specialized in problem-solving, optimization, debugging, and backend development using C/C++ and Python.",
            "Worked extensively in Unix/Linux environments and automation-focused development workflows.",
            "Continuously explored AI, GenAI, cloud systems, and scalable architecture design.",
        ],
    },
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/Snehlata1111',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/snehlata-6016b229a/',
    }
];

export const projects = [
    {
        iconUrl: pricewise,
        theme: 'btn-back-red',
        name: 'ConversionBot',
        description: 'Developed a GenAI-based NLP model to convert natural language into Cypher queries for Neo4j graph databases using Gemini API and LLM integration, improving query generation accuracy and efficiency.',
        link: 'https://github.com/Snehlata1111/Conversionbot',
    },
    {
        iconUrl: threads,
        theme: 'btn-back-green',
        name: 'Multi-User WebRTC Video Calling App',
        description: 'Engineered a real-time multi-user video calling application with live chat and screen sharing for 50+ concurrent users using WebRTC, WebSocket APIs, and STUN/TURN servers for low-latency communication.',
        link: 'https://github.com/Snehlata1111/Webrtc_',
    },
    {
        iconUrl: car,
        theme: 'btn-back-blue',
        name: 'Elliptic Curve Optimization using PSO & GA',
        description: 'Optimized elliptic curves for cryptography using Particle Swarm Optimization and Genetic Algorithms, improving computational efficiency by 15% and benchmarking 20+ curves for IoT and blockchain applications.',
        link: 'https://github.com/Snehlata1111/Elliptic-Curve-Optimization-using-PSO-GA-',
    },
    {
        iconUrl: snapgram,
        theme: 'btn-back-pink',
        name: 'Aircraft Trajectory Prediction',
        description: 'Built and analyzed an LSTM-based predictive model in PyTorch using 50,000+ flight and radar records, improving prediction consistency and reducing variance across multiple flight scenarios.',
        link: 'https://github.com/Snehlata1111/Aircraft-trajectory-prediction-internship',
    },
    {
        iconUrl: estate,
        theme: 'btn-back-black',
        name: 'Esummit 2024 Website',
        description: 'Developed a fully responsive website for Esummit 2024 supporting 500+ participants by converting Figma prototypes into optimized HTML, CSS, and JavaScript components.',
        link: 'https://github.com/Snehlata1111/Esummit_Creative',
    },
    {
        iconUrl: summiz,
        theme: 'btn-back-yellow',
        name: 'WeatherTrack App',
        description: 'Developed an Android weather tracking application using Java, Room Database, WorkManager, and MVVM architecture to fetch weather data, store it locally, and display weekly weather summaries efficiently.',
        link: 'https://github.com/Snehlata1111',
    }
];
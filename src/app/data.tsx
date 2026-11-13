import { LayersIcon } from "lucide-react";
import {
    BiLogoAngular, BiLogoAws,
    BiLogoBootstrap,
    BiLogoDocker,
    BiLogoFirebase,
    BiLogoFlask,
    BiLogoFlutter,
    BiLogoJava,
    BiLogoJavascript,
    BiLogoPython,
    BiLogoReact,
    BiLogoSpringBoot,
    BiLogoTailwindCss,
    BiLogoTypescript
} from "react-icons/bi";
import { TbBrandNextjs } from "react-icons/tb";
import { SiGit, SiGithub, SiGithubactions, SiLinux, SiMariadb, SiMongodb } from "react-icons/si";
import { GlobeIcon, MobileIcon } from "@radix-ui/react-icons";

export const navBarItems = ["About", "Certifs", "Skills", "Projects", "Experiences", "Resume"];

export const certifs: {
    title: string;
    url: string;
    badge: string;
}[] = [
        {
            title: 'AWS Certified Cloud Practitioner (CLF-C02)',
            url: 'https://www.credly.com/badges/88c2c1c5-8176-49fb-a792-948aa0d5ec49',
            badge: '/assets/certifs/aws-certified-cloud-practitioner.png'
        },
        {
            title: '[RHCSA] RedHat Certified System Administrator',
            url: 'https://www.credly.com/badges/46fcc7ba-b115-4802-b123-ee3c9f9ee472',
            badge: '/assets/certifs/red-hat-certified-system-administrator-rhcsa.png'
        },
        {
            title: '[PCAP-31-03] PCAP™ – Certified Associate Python Programmer',
            url: 'https://www.credly.com/badges/40014013-8f1a-406b-a092-31b963ed7be9',
            badge: '/assets/certifs/pcap-31-03.png'
        },
        {
            title: 'EF SET Certificate',
            url: 'https://cert.efset.org/JEfU1h',
            badge: '/assets/certifs/ef-set-english.png'
        }
    ];

export const projects: {
    id: string;
    title: string;
    slug: string;
    badge: string;
    description: string;
    longDescription: string;
    technologies: string[];
    features: string[];
    images: string[];
}[] = [
        {
            id: 'd9e0c39b-cedd-4838-aac7-685df4df4313',
            title: 'PodStudio',
            slug: 'pod-studio',
            badge: 'Academic',
            description: 'A comprehensive web platform for users, enabling seamless booking of professional podcast recording studios.',
            longDescription: `
            PodStudio is a comprehensive web platform for Tunisian users, enabling seamless booking of professional podcast recording studios.
            The platform provides real-time studio availability, session management, and a complete administration system built entirely without frameworks.
            <br/><br/>
            The application efficiently separates concerns through a Service-Entity architecture, with studio, equipment, and booking data managed via PDO-powered services,
            and a role-based session system handling authentication for both clients and administrators.
            <br/><br/>
            The web interface, developed with vanilla HTML, CSS, and JavaScript, delivers a performant, responsive experience that allows users to browse studios,
            manage bookings, and track their sessions from any device.
            <br/><br/>
            The system is built on PHP 8.1 with a clean layered architecture for maintainability, Docker for containerized deployment,
            and a custom CSS design system for consistent UI across all pages.
            The development process followed an academic project structure with a single developer.
        `,
            technologies: [
                'PHP 8.1',
                'MySQL',
                'HTML5',
                'CSS3',
                'JavaScript',
                'Chart.js',
                'PDO',
                'Git',
                'GitHub',
            ],
            features: [
                'Studio browsing with search, sort, and real-time availability',
                'Session booking with live price calculator and slot conflict detection',
                'Add-on package system with equipment inclusion toggle',
                'Role-based authentication for clients and administrators',
                'Full admin CRUD for studios, equipment, packages, and bookings',
                'Image upload with MIME validation and drag-and-drop preview',
                'Revenue and booking statistics dashboard with Chart.js',
            ],
            images: [
                '/assets/demos/pod-studio/auth-login.png',
                '/assets/demos/pod-studio/auth-register.png',
                '/assets/demos/pod-studio/client-home.png',
                '/assets/demos/pod-studio/client-studio.png',
                '/assets/demos/pod-studio/client-bookings.png',
                '/assets/demos/pod-studio/client-profile.png',
                '/assets/demos/pod-studio/admin-bookings-edit.png',
                '/assets/demos/pod-studio/admin-bookings-index.png',
                '/assets/demos/pod-studio/admin-clients-index.png',
                '/assets/demos/pod-studio/admin-dashboard.png',
                '/assets/demos/pod-studio/admin-equipments-create.png',
                '/assets/demos/pod-studio/admin-equipments-edit.png',
                '/assets/demos/pod-studio/admin-equipments-index.png',
                '/assets/demos/pod-studio/admin-packages-create.png',
                '/assets/demos/pod-studio/admin-packages-edit.png',
                '/assets/demos/pod-studio/admin-packages-index.png',
                '/assets/demos/pod-studio/admin-studios-create.png',
                '/assets/demos/pod-studio/admin-studios-edit.png',
                '/assets/demos/pod-studio/admin-studios-index.png',
            ],
        },
        {
            id: '4d921437-193b-40cb-aa23-c7474e103417',
            title: 'JavaResto',
            slug: 'java-resto',
            badge: 'Academic',
            description: 'A restaurant management desktop application designed to handle the main operational flow of a multi-branch restaurant system',
            longDescription: `
            JavaResto is a restaurant management desktop application designed to handle the main operational flow of a multi-branch restaurant system.
            The application allows clients to create accounts, authenticate, browse available restaurant branches, select free tables,
            dd dishes to an order, confirm reservations, view reservation history, and pay pending orders.
            <br/><br/>
            Built with Java Swing, the application provides a complete desktop interface with separate client and admin experiences.
            The backend logic is organized through service interfaces and implementations, while MySQL stores restaurants, tables, dishes, users, orders, and order items.
            JDBC is used for database communication, and Docker Compose provides a simple MySQL setup for local development.
            <br/><br/>
            The project also includes seeded demo data with multiple JavaResto branches, menu items, tables, users, managers, and sample orders.
            Order operations update dish stock automatically, table availability changes when reservations are created or paid,
            and invoice utilities generate clear itemized billing summaries.
            `,
            technologies: [
                "Java 17",
                "Java Swing",
                "MySQL",
                "JDBC",
                "Docker Compose",
                "Git",
                "GitHub"
            ],
            features: [
                'Client and admin authentication with hashed passwords',
                'Client registration from the Swing interface',
                'Multi-restaurant branch browsing and table reservation',
                'Table availability management with occupied/free states',
                'Dish ordering with quantity handling and stock updates',
                'Reservation history with paid and unpaid filtering',
                'Invoice generation with order totals and payment status',
                'Admin dashboard for restaurants, tables, dishes, users, and active orders',
                'MySQL persistence configured through environment variables or .env',
                'Demo data seeding for fast testing and presentation',
            ],
            images: [
                '/assets/demos/java-resto/Screenshot_20260518_195046.png',
                '/assets/demos/java-resto/Screenshot_20260518_195115.png',
                '/assets/demos/java-resto/Screenshot_20260518_195135.png',
                '/assets/demos/java-resto/Screenshot_20260518_195335.png',
                '/assets/demos/java-resto/Screenshot_20260518_195411.png',
                '/assets/demos/java-resto/Screenshot_20260518_195443.png',
                '/assets/demos/java-resto/Screenshot_20260518_195453.png',
                '/assets/demos/java-resto/Screenshot_20260518_195459.png',
                '/assets/demos/java-resto/Screenshot_20260518_195504.png',
            ],
        },
        {
            id: "0b3c0c4b-8c1c-4a1d-8b8b-5d1b1d5d5b2e",
            title: "Comparator",
            slug: "comparator",
            badge: "PFE",
            description: "A mobile application built to assist Tunisian individuals with day-to-day shopping by daily aggregating supermarket prices.",
            longDescription: `
        Comparator is a comprehensive mobile solution for Tunisian users, providing daily price aggregation from multiple supermarkets.
        The aggregation process is handled by a dedicated microservice built with JavaScript, which scrapes data daily and is automated via Cron jobs.
        <br/><br/> The application efficiently separates data storage, with product data in MongoDB to handle unstructured information,
        stored through a dedicated microservices built with Spring Batch, and user data in MariaDB for structured relational data.
        <br/><br/> The mobile interface, developed in Flutter, provides a performant, cross-platform experience that allows users to access all features conveniently on the go.
        <br/><br/> The system is built on Spring Boot with a microservices architecture for scalability and Docker for containerized deployments,
        with automated CI/CD pipelines using GitHub Actions.
        The development process is tracked and managed with Jira.
        `,
            technologies: [
                "Spring Boot",
                "Spring Security",
                "Spring Batch",
                "JavaScript",
                "GitHub",
                "Git",
                "Flutter",
                "REST API",
                "Facebook Auth",
                "Google Auth",
                "MariaDB",
                "MongoDB",
                "Docker",
                "Microservices",
                "GitHub Actions",
                "Scrum Agile",
                "Jira",
                "Cron",
                "Ubuntu Server"
            ],
            features: [
                "Daily price aggregation from multiple supermarkets",
                "Scheduled data scraping with Cron jobs",
                "Differentiated data storage for structured and unstructured data",
                "Cross-platform mobile app built with Flutter",
                "OAuth authentication with Facebook and Google",
                "Secure and scalable microservices architecture",
                "Dockerized deployment with CI/CD automation using GitHub Actions"
            ],
            images: []
        },
        {
            id: "b7c8d6c1-9e7d-4e0d-8b8b-5d1b1d5d5b2e",
            title: "Medical Blog",
            slug: "medical-blog",
            badge: "internship",
            description: "A web application made for doctors and healthcare professionals to publish and discuss medical topics.",
            longDescription: `
        This project is a comprehensive web platform designed to allow doctors and healthcare professionals to publish, manage,
        and discuss topics related to health and medical discoveries.
        <br/> Built using Spring Boot for the backend, the application integrates Spring Security for robust user authentication and role management.
        Angular provides a responsive, dynamic frontend experience.
        MySQL is utilized to store user data and blog posts, while Git and GitHub were used for version control during the development process.
        <br/> The platform encourages knowledge sharing and collaboration in the healthcare industry.
        `,
            technologies: [
                "Spring Boot",
                "Spring Security",
                "REST API",
                "Angular",
                "MySQL",
                "Git",
                "GitHub",
                "Jira"
            ],
            features: [
                "User authentication and authorization using Spring Security",
                "Content creation and management",
                "Discussion threads for blog posts to boost community engagement",
                "Responsive web interface built with Angular",
                "MySQL for managing relational data, including users and posts"
            ],
            images: []
        },
        {
            id: "ebee737a-1ba9-46ca-a24d-6153805fc641",
            title: "Hotel-X",
            slug: "hotel-x",
            badge: "freelance",
            description: "A dynamic hotel management system that streamlines the process of managing offers, guest feedback, and room reservations for seamless hotel operations.",
            longDescription: `
        Hotel-X is a robust and feature-rich hotel management solution designed to streamline administrative tasks for hotel staff.
        <br/> Built with Spring Boot and Angular, it ensures smooth operation of booking systems, feedback management, and promotional offers.
        <br/> The system is secured with Spring Security, providing a seamless experience for both hotel staff and guest.
        `,
            technologies: [
                "Spring Boot",
                "Spring Security",
                "Angular",
                "Tailwind CSS",
                "MySQL",
                "Git",
                "GitHub",
                "Figma"
            ],
            features: [
                "Create and manage offers",
                "Manage room reservations",
                "Handle guest feedback",
                "User authentication and security"
            ],
            images: []
        },
        {
            id: "d8d0e444-f696-48bd-80c2-c3e5929539bd",
            title: "Car Parking Reservation App",
            slug: "car-parking-reservation-app",
            badge: "freelance",
            description: "A mobile solution that allows users to reserve parking spots in advance, reducing hassle and ensuring guaranteed parking availability in high-demand areas.",
            longDescription: `
        The Car Parking Reservation app is a mobile solution developed with Flutter and Firebase to provide users with the convenience of reserving parking spaces before arrival.
        <br/> The app uses real-time databases to monitor parking spot availability and integrates push notifications to update users on their reservations.
        Its intuitive UI ensures smooth user experience.
        `,
            technologies: [
                "Flutter",
                "Firebase",
                "Git",
                "GitHub"
            ],
            features: [
                "Reserve parking spots",
                "Real-time parking availability",
                "Push notifications for reservation updates"
            ],
            images: []
        },
        {
            id: "dc3c4987-19b7-4453-87cf-8e0e43b79cb5",
            title: "CosmoGlowy",
            slug: "cosmo-glowy",
            badge: "freelance",
            description: "A fully functional e-commerce platform for cosmetics, offering a seamless online shopping experience with integrated inventory management systems.",
            longDescription: `
        CosmoGlowy is an e-commerce platform made for the cosmetics market, built with the MERN stack (MongoDB, Express, React, NodeJS).
        It offers real-time inventory management.
        <br/> The platform is designed to handle high traffic loads, ensuring a smooth shopping experience across desktop and mobile platforms.
        `,
            technologies: [
                "React",
                "ExpressJS",
                "NodeJS",
                "MongoDB",
                "Bootstrap",
                "Git",
                "GitHub"
            ],
            features: [
                "Product catalog",
                "Real-time inventory management",
                "User-friendly product catalog with filtering and sorting",
                "User reviews and ratings",
                "User account and order history management"
            ],
            images: []
        },
        {
            id: "cc7a4a4c-28e8-40aa-91ed-6414a877c783",
            title: "Shrink-It",
            slug: "shrink-it",
            badge: "side-project",
            description: "A fast and reliable URL shortening service that offers quick link generation.",
            longDescription: `
        Shrink-It is a lightweight, scalable URL shortening service designed to convert long URLs into easily manageable links.
        <br/> Built with Flask and React, Shrink-It provides quick and reliable link generation while using MongoDB for persistent storage.
        <br/> With an intuitive front-end interface, it offers users the ability to manage their shortened links and prepare for future integration of analytics features.
        `,
            technologies: [
                "Flask",
                "React",
                "MongoDB",
                "Tailwind CSS",
                "Git",
                "GitHub"
            ],
            features: [
                "URL shortening",
                "Custom link creation",
                "Copy link functionality"
            ],
            images: []
        },
        {
            id: "804de677-48f5-4638-b923-5466bcfdd751",
            title: "YouTube Unsub",
            slug: "youtube-unsub",
            badge: "side-project",
            description: "A mobile app for batch-unsubscribing from YouTube channels, simplifying subscription management.",
            longDescription: `
        YouTube Unsub is designed to help users quickly and efficiently manage their YouTube subscriptions.
        <br/> Built with Flutter and using SQLite for local storage, the app integrates with Google's authentication
        and YouTube's API to allow users to batch-unsubscribe from multiple channels simultaneously.
        <br/> The app provides an intuitive interface for sorting, selecting, and managing subscriptions, simplifying a previously time-consuming process.
        `,
            technologies: [
                "Flutter",
                "SQLite",
                "Google Authentication",
                "YouTube API"
            ],
            features: [
                "Batch-unsubscribe from channels",
                "Google account integration",
                "YouTube API integration"
            ],
            images: []
        },
        {
            id: "03da07a1-d2f0-497a-b24f-0f9a77e113ef",
            title: "Portfolio",
            slug: "portfolio",
            badge: "side-project",
            description: "A personal portfolio highlighting my skills and projects, featuring a responsive design and interactive user experience.",
            longDescription: `
        This personal portfolio is built with NextJS and Tailwind CSS, featuring a clean and modern UI to highlight my skills and projects.
        It provides an interactive and responsive experience across different devices, with GitHub Actions integrated for continuous deployment
        and .TECH Domains for custom domain name registration.
        <br/> The portfolio offers project showcases, and downloadable resume options.
        `,
            technologies: [
                "NextJS",
                "Tailwind CSS",
                "Git",
                "GitHub",
                "GitHub Actions",
                "GitHub Pages",
                ".tech domain name"
            ],
            features: [
                "Responsive design",
                "Project showcase",
                "Interactive user experience",
                "Continuous integration using GitHub Actions",
                "Downloadable resume option",
                "Hosted on GitHub Pages",
                "Custom domain name"
            ],
            images: []
        },
    ];

export const technicalSkills = [
    {
        key: "back-end",
        name: "Back-End",
        icon: (<BiLogoSpringBoot className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
        skills: [
            {
                key: "spring-boot",
                name: "Spring Boot",
                icon: (<BiLogoSpringBoot className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
            },
            {
                key: "flask",
                name: "Flask",
                icon: (<BiLogoFlask className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
            },
            {
                key: "java",
                name: "Java",
                icon: (<BiLogoJava className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
            },
            {
                key: "python",
                name: "Python",
                icon: (<BiLogoPython className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
            },
            {
                key: "javascript",
                name: "JavaScript",
                icon: (<BiLogoJavascript className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
            },
            {
                key: "typescript",
                name: "Typescript",
                icon: (<BiLogoTypescript className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
            },
        ],
        hidden: true
    },
    {
        key: "front-end",
        name: "Front-End",
        icon: (<BiLogoReact className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
        skills: [
            {
                key: "angular",
                name: "Angular",
                icon: (<BiLogoAngular className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
            },
            {
                key: "flutter",
                name: "Flutter",
                icon: (<BiLogoFlutter className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
            },
            {
                key: "reactjs",
                name: "ReactJS",
                icon: (<BiLogoReact className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
            },
            {
                key: "nextjs",
                name: "NextJS",
                icon: (<TbBrandNextjs className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
            },
            {
                key: "tailwind-css",
                name: "Tailwind CSS",
                icon: (<BiLogoTailwindCss className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
            },
            {
                key: "bootstrap",
                name: "Bootstrap",
                icon: (<BiLogoBootstrap className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
            },
        ],
        hidden: true
    },
    {
        key: "databases",
        name: "Databases",
        icon: (<SiMongodb className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
        skills: [
            {
                key: "mongodb",
                name: "MongoDB",
                icon: (<SiMongodb className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
            },
            {
                key: "mariadb",
                name: "MariaDB",
                icon: (<SiMariadb className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
            },
            {
                key: "firebase",
                name: "Firebase",
                icon: (<BiLogoFirebase className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
            },
        ],
        hidden: true
    },
    {
        key: "devops",
        name: "DevOps",
        icon: (<BiLogoDocker className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
        skills: [
            {
                key: "AWS",
                name: "AWS",
                icon: (<BiLogoAws className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
            },
            {
                key: "docker",
                name: "Docker",
                icon: (<BiLogoDocker className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
            },
            {
                key: "git",
                name: "Git",
                icon: (<SiGit className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
            },
            {
                key: "github",
                name: "GitHub",
                icon: (<SiGithub className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
            },
            {
                key: "github-actions",
                name: "GitHub Actions",
                icon: (<SiGithubactions className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
            },
            {
                key: "linux-os",
                name: "Linux OS",
                icon: (<SiLinux className="h-6 w-6 sm:h-8 sm:w-8 text-white" />),
            },
        ],
        hidden: true
    },
];

export const softSkills = [
    "Clean Code", "Problem Solver", "Curiosity", "Adaptability", "Time Management", "Agile Scrum"
];

export const experiences: {
    title: string;
    company: string;
    period: string;
    description: string;
    detailLink?: string;
    icon: JSX.Element;
}[] = [
        {
            title: "Full Stack Developer",
            company: "Freelance",
            period: "Jan 2023 - Present",
            description: "Developed and maintained web and mobile applications using various technologies, including Spring Boot, React, Angular, and Flutter. Collaborated with clients to understand their requirements and deliver high-quality solutions. Implement responsive and accessible user interfaces to enhance user experience.",
            icon: <LayersIcon className="w-6 h-6 text-gray-400" />,
        },
        {
            title: "Full Stack Development Intern",
            company: "CYPROS",
            period: "Fev. 2022 – Jun. 2022",
            description: " Build a mobile app designed to make daily shopping easier by helping users compare prices from different supermarkets in one place. With a simple, user-friendly interface, the app allows people to check for the best deals on groceries and household items, saving time and money. Users can access updated prices and make informed choices about where to shop, all from the convenience of their mobile phones. ",
            detailLink: "comparator",
            icon: <MobileIcon className="w-6 h-6 text-purple-400" />,
        },
        {
            title: "Web Development Intern",
            company: "Wow-Soft",
            period: "Aug. 2021 – Sep. 2021",
            description: " A dedicated website for doctors and healthcare professionals to share, publish, and discuss medical topics and discoveries. It provides a space for experts to post articles, engage in discussions, and stay updated on the latest in healthcare, making a collaborative medical community. ",
            detailLink: "medical-blog",
            icon: <GlobeIcon className="w-6 h-6 text-green-400" />,
        },
    ];

export const socialLinks = {
    linktree: "https://linktr.ee/BouzidiMedAli",
    github: "https://github.com/MedAliBouzidi",
    linkedin: "https://www.linkedin.com/in/bouzidi-med-ali/",
    email: "mailto:bouzidi.medali20@gmail.com",
}

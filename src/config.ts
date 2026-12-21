export const config = {
    developer: {
        name: "Vince",
        fullName: "Vince Darryl Mariano",
        title: "Software Engineer Student",
        description: "Aspiring computer science software engineer at FEU Tech, passionate about building innovative web and mobile applications and transforming ideas into practical digital solutions."
    },
    social: {
        github: "Bins05",
        instagram: "darryl_mriano",
        email: "marianovince03@gmail.com",
        location: "FEU Tech"
    },
    about: {
        title: "About Me",
        description: "Hi, I'm Vince Darryl Mariano, an aspiring computer science software engineer at FEU Tech. I'm passionate about building innovative web and mobile applications, exploring emerging technologies, and transforming ideas into practical digital solutions. I continuously learn, create, and grow as a developer."
    },
    experiences: [
        {
            position: "Software Engineer Student",
            company: "FEU Tech",
            period: "Present",
            location: "Philippines",
            description: "Studying computer science while building a foundation in software engineering, application development, and problem solving.",
            responsibilities: [
                "Learning software engineering fundamentals",
                "Building web and mobile application projects",
                "Exploring emerging technologies",
                "Continuously improving through hands-on practice"
            ],
            technologies: ["C++", "Java", "Python", "HTML", "CSS", "JavaScript", "React", "Flutter"]
        },
        {
            position: "QA Intern",
            company: "Highly Succeed Inc.",
            period: "Present",
            location: "Philippines",
            description: "Supporting software quality through thoughtful testing, clear bug reporting, and careful validation of product behavior.",
            responsibilities: [
                "Writing and executing test cases",
                "Reporting and documenting bugs clearly",
                "Validating features against requirements",
                "Collaborating with the development team"
            ],
            technologies: ["Quality Assurance", "Manual Testing", "Test Cases", "Bug Reporting"]
        }
    ],
    // Add your project details here when they are ready.
    projects: [] as Array<{
        id: number;
        title: string;
        category: string;
        technologies: string;
        image: string;
        description: string;
        link: string;
    }>,
    contact: {
        email: "marianovince03@gmail.com",
        github: "https://github.com/Bins05",
        instagram: "https://www.instagram.com/darryl_mriano"
    },
    skills: {
        develop: {
            title: "SOFTWARE ENGINEERING",
            description: "Building practical software with a strong technical foundation",
            details: "I enjoy turning ideas into working software while strengthening my problem-solving, programming, and software engineering fundamentals.",
            tools: ["C++", "Java", "Python"]
        },
        design: {
            title: "WEB & MOBILE DEVELOPMENT",
            description: "Creating useful, responsive, and engaging applications",
            details: "I build web and mobile application experiences with a focus on clean interfaces, thoughtful interactions, and continuous learning.",
            tools: ["HTML", "CSS", "JavaScript", "React", "Flutter"]
        }
    }
};

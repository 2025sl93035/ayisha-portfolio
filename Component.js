sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel"
], function (UIComponent, JSONModel) {
    "use strict";

    return UIComponent.extend("portfolio.Component", {
        metadata: {
            manifest: "json"
        },

        init: function () {
            UIComponent.prototype.init.apply(this, arguments);

            // Portfolio data model
            var oData = {
                profile: {
                    name: "Ayisha Iffah",
                    title: "Software Developer | AI Enthusiast",
                    email: "ayishaiffahkavungal@gmail.com",
                    phone: "+91-8089774023",
                    linkedin: "https://www.linkedin.com/in/ayisha-iffah-128b9223b",
                    objective: "STAR student with strong programming skills, eager to apply my expertise to real-world software development challenges while contributing to innovative projects and growing with the organization. Aspiring to deliver impactful solutions that enhance client outcomes, while embracing new technologies and continuously improving my skills to support the company's vision and drive professional growth.",
                    initials: "AI"
                },
                education: [
                    {
                        institution: "NSS College of Engineering, Palakkad",
                        period: "2021 - 2025",
                        degree: "Bachelor of Technology in Computer Science and Engineering",
                        score: "CGPA: 9.11/10.00",
                        icon: "sap-icon://education",
                        scorePercent: 91
                    },
                    {
                        institution: "Garden Valley English Medium Higher Secondary School",
                        period: "2018 - 2020",
                        degree: "Plus Two - Kerala Board of Higher Secondary Education",
                        score: "Percentage: 97.25%",
                        icon: "sap-icon://education",
                        scorePercent: 97
                    },
                    {
                        institution: "Farook English Medium School Kottakkal",
                        period: "2017 - 2018",
                        degree: "SSLC - Kerala State Education Board",
                        score: "Percentage: 99%",
                        icon: "sap-icon://education",
                        scorePercent: 99
                    }
                ],
                experience: [
                    {
                        company: "SAP",
                        role: "Health Data Services (FHIR Platform)",
                        period: "Sept 2025 – Present",
                        description: "Worked on the development of SAP Health Data Services for FHIR on SAP Business Technology Platform (BTP), contributing to a large-scale healthcare data platform. Gained hands-on exposure to enterprise-level architecture, including microservices and event-driven systems. Acquired practical experience with technologies such as Java, Spring Boot, and SAP HANA Cloud, along with a functional understanding of healthcare interoperability standards like FHIR.",
                        icon: "sap-icon://factory",
                        type: "work",
                        tags: ["Java", "Spring Boot", "SAP HANA Cloud", "FHIR", "BTP"]
                    },
                    {
                        company: "IBM SkillsBuild",
                        role: "AI-ML Summer Internship",
                        period: "June 2024 - July 2024",
                        description: "Completed a course covering AI fundamentals, generative AI, and Watson, followed by a project utilizing Watson Studio, gaining hands-on experience with IBM's AI tools and technologies.",
                        icon: "sap-icon://learning-assistant",
                        type: "internship",
                        tags: ["AI", "Machine Learning", "Watson Studio", "Generative AI"]
                    },
                    {
                        company: "YBI Foundation",
                        role: "Data Science and AI Internship",
                        period: "June 2024",
                        description: "Completed a 4-week internship on Data Science and AI provided by YBI foundation.",
                        icon: "sap-icon://business-objects-experience",
                        type: "internship",
                        tags: ["Data Science", "AI", "Python"]
                    }
                ],
                projects: [
                    {
                        name: "APTUS",
                        subtitle: "AI Automation in Recruitment and Assessment",
                        description: "Designed an AI-driven platform using TensorFlow, MongoDB, React, Node.js, Express, enabling candidates to self-prepare for interviews and recruiters to conduct streamlined hiring assessments. It supports dynamic question curation, personalized feedback, and comprehensive analytics for informed decision-making.",
                        icon: "sap-icon://group",
                        tags: ["TensorFlow", "MongoDB", "React", "Node.js", "Express"],
                        color: "#0070F2"
                    },
                    {
                        name: "EchoScribe",
                        subtitle: "Voice Driven Document Editor",
                        description: "Developed a voice-driven document editor with HTML, CSS, and JavaScript, enabling users to create, edit, and manage documents efficiently through spoken commands, enhancing accessibility and productivity.",
                        icon: "sap-icon://microphone",
                        tags: ["HTML", "CSS", "JavaScript", "Web Speech API"],
                        color: "#188918"
                    },
                    {
                        name: "Vox Populi",
                        subtitle: "AI-Driven Employee Feedback System",
                        description: "A platform using prompt engineering and Watsonx AI to analyze employee concerns and provide implementable solutions.",
                        icon: "sap-icon://feedback",
                        tags: ["Watsonx AI", "Prompt Engineering", "NLP"],
                        color: "#C35500"
                    }
                ],
                skills: {
                    programming: [
                        { name: "Python", level: 90 },
                        { name: "Java", level: 85 },
                        { name: "C/C++", level: 80 },
                        { name: "JavaScript", level: 75 }
                    ],
                    frameworks: [
                        { name: "Spring Boot", level: 80 },
                        { name: "React", level: 70 },
                        { name: "Node.js", level: 70 },
                        { name: "TensorFlow", level: 65 }
                    ],
                    tools: [
                        { name: "GitHub", level: 85 },
                        { name: "Jenkins", level: 70 },
                        { name: "SonarQube", level: 65 },
                        { name: "MySQL", level: 80 }
                    ]
                },
                certifications: [
                    {
                        name: "NPTEL course on Python for Data Science",
                        icon: "sap-icon://certificate"
                    },
                    {
                        name: "Artificial Intelligence Fundamentals from IBM",
                        icon: "sap-icon://certificate"
                    }
                ],
                achievements: [
                    {
                        text: "Top 10 teams in IBM Watsonx Challenge at International GenAI Concave 2024",
                        icon: "sap-icon://sys-enter-2"
                    },
                    {
                        text: "Won multiple college coding competitions",
                        icon: "sap-icon://sys-enter-2"
                    },
                    {
                        text: "Secured 2nd place in DEDSEC CTF (STACS Club NSSCE, Solasta Techfest)",
                        icon: "sap-icon://accept"
                    }
                ],
                interests: [
                    { name: "Generative AI", icon: "sap-icon://action-settings" },
                    { name: "Agentic AI", icon: "sap-icon://chain-link" },
                    { name: "Machine Learning", icon: "sap-icon://learning-assistant" },
                    { name: "Problem Solving", icon: "sap-icon://hint" },
                    { name: "Content Writing", icon: "sap-icon://write-new-document" }
                ]
            };

            var oModel = new JSONModel(oData);
            this.setModel(oModel);
        }
    });
});
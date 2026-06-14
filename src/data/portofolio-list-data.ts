import type { IPortofolioList } from "../models/portofolio-model";
import project1 from "../assets/images/project-1.png";
import project2 from "../assets/images/project-2.png";
import project3 from "../assets/images/project-3.png";
import project4 from "../assets/images/project-4.png";
import project5 from "../assets/images/project-5.png";

const PortofolioListData: IPortofolioList = [
  {
    id: 1,
    title: "ATM Monitoring Dashboard",
    image: project1,
    shortDescription: "A real-time dashboard for monitoring ATM transactions, machine status, and operational performance.",
    technologies: ["React", "TypeScript", "Oracle"],
    situation: "The bank required a centralized monitoring system to track ATM health status and transaction activity in real time.",
    task: "Develop a monitoring dashboard that enables the operations team to quickly identify and investigate ATM-related issues.",
    action: "Built a responsive frontend using React and TypeScript, integrated monitoring APIs, and implemented real-time data visualization.",
    result:"Reduced ATM issue investigation time by 50% and improved operational efficiency."
  },

  {
    id: 2,
    title: "E-Commerce Website",
    image: project2,
    shortDescription: "A modern e-commerce platform with product catalog, shopping cart, and secure checkout features.",
    technologies: ["React", "NodeJS", "Express", "MySQL"],
    situation: "A small business needed an online sales platform to expand its market reach and improve customer experience.",
    task: "Build a modern and responsive e-commerce website that supports online product sales.",
    action: "Developed the frontend using React and implemented RESTful APIs with Express and MySQL for backend services.",
    result: "Increased online sales by 35% and improved customer engagement."
  },

  {
    id: 3,
    title: "Personal Portfolio Website",
    image: project3,
    shortDescription: "A modern portfolio website designed to showcase projects, skills, and professional experience.",
    technologies: ["React", "TailwindCSS", "TypeScript"],
    situation: "A developer needed a professional platform to highlight technical expertise and project achievements.",
    task: "Create a responsive and visually appealing portfolio website for personal branding.",
    action: "Designed a modern user interface and implemented interactive animations using React and Tailwind CSS.",
    result: "Strengthened professional branding and improved visibility of technical projects."
  },

  {
    id: 4,
    title: "Task Management App",
    image: project4,
    shortDescription: "A collaborative task management application designed to improve team productivity and workflow tracking.",
    technologies: ["React", "Redux", "Firebase"],
    situation: "Development teams faced challenges in tracking task progress and team collaboration.",
    task: "Build a web-based task management system with real-time collaboration capabilities.",
    action: "Implemented task CRUD functionality, state management with Redux, and real-time synchronization using Firebase.",
    result: "Improved team productivity by 25% and streamlined project tracking."
  },

  {
    id: 5,
    title: "Finance Tracker Dashboard",
    image: project5,
    shortDescription: "A personal finance dashboard for tracking expenses, income, and monthly cash flow.",
    technologies: ["React", "NodeJS", "Oracle"],
    situation: "Users needed a simple solution to monitor spending habits and manage personal finances effectively.",
    task: "Develop a financial dashboard with data visualization and expense tracking features.",
    action: "Built interactive financial charts using Chart.js and implemented local storage for data persistence.",
    result: "Enabled users to better understand and manage their monthly cash flow."
  }
];
export default PortofolioListData;
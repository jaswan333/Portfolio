import {
  SiPython, SiJavascript, SiHtml5, SiCplusplus, SiC,
  SiReact, SiExpress, SiNodedotjs, SiFastapi, SiStreamlit,
  SiScikitlearn, SiPandas, SiNumpy, SiMongodb, SiMysql,
  SiGit, SiGithub, SiCanva,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { TbApi, TbBrain, TbChartLine, TbChartBar, TbDatabase, TbCode } from "react-icons/tb";
import { BiLogoVisualStudio } from "react-icons/bi";
import { RiFileExcel2Line } from "react-icons/ri";
import { MdOutlineCloud } from "react-icons/md";

const skillCategories = [
  {
    label: "Programming Languages",
    description: "Core languages used across AI, backend, and web development.",
    color: "#2563EB",
    skills: [
      { name: "Python", Icon: SiPython },
      { name: "Java", Icon: FaJava },
      { name: "C", Icon: SiC },
      { name: "C++", Icon: SiCplusplus },
      { name: "JavaScript", Icon: SiJavascript },
      { name: "HTML", Icon: SiHtml5 },
      { name: "CSS", Icon: TbCode },
    ],
  },
  {
    label: "AI & Machine Learning",
    description: "End-to-end ML, Generative AI, RAG, and intelligent system development.",
    color: "#059669",
    skills: [
      { name: "Machine Learning", Icon: TbBrain },
      { name: "Generative AI", Icon: TbBrain },
      { name: "LLMs", Icon: TbBrain },
      { name: "RAG", Icon: TbBrain },
      { name: "AI Agents", Icon: TbBrain },
      { name: "Prompt Engineering", Icon: TbCode },
      { name: "Embeddings", Icon: TbChartLine },
      { name: "Semantic Search", Icon: TbChartLine },
      { name: "Computer Vision", Icon: TbBrain },
      { name: "Scikit-learn", Icon: SiScikitlearn },
      { name: "Pandas", Icon: SiPandas },
      { name: "NumPy", Icon: SiNumpy },
    ],
  },
  {
    label: "Frameworks & Libraries",
    description: "Libraries and frameworks for AI, backend, and frontend development.",
    color: "#7C3AED",
    skills: [
      { name: "LangChain", Icon: TbBrain },
      { name: "FastAPI", Icon: SiFastapi },
      { name: "Streamlit", Icon: SiStreamlit },
      { name: "ReactJS", Icon: SiReact },
      { name: "Node.js", Icon: SiNodedotjs },
      { name: "Express.js", Icon: SiExpress },
      { name: "REST APIs", Icon: TbApi },
    ],
  },
  {
    label: "Databases & Vector Stores",
    description: "Relational, NoSQL, and vector databases for AI and web applications.",
    color: "#DC2626",
    skills: [
      { name: "MySQL", Icon: SiMysql },
      { name: "MongoDB", Icon: SiMongodb },
      { name: "ChromaDB", Icon: TbDatabase },
    ],
  },
  {
    label: "Tools & Platforms",
    description: "Development tools, cloud platforms, and productivity software.",
    color: "#D97706",
    skills: [
      { name: "Git", Icon: SiGit },
      { name: "GitHub", Icon: SiGithub },
      { name: "AWS EC2", Icon: MdOutlineCloud },
      { name: "Power BI", Icon: TbChartBar },
      { name: "VS Code", Icon: BiLogoVisualStudio },
      { name: "Excel", Icon: RiFileExcel2Line },
      { name: "Canva", Icon: SiCanva },
    ],
  },
  {
    label: "Core Concepts",
    description: "Foundational computer science and engineering principles.",
    color: "#0F172A",
    skills: [
      { name: "DSA", Icon: TbCode },
      { name: "OOP", Icon: TbCode },
      { name: "DBMS", Icon: TbDatabase },
      { name: "Data Preprocessing", Icon: TbChartLine },
      { name: "Feature Engineering", Icon: TbChartLine },
      { name: "Model Deployment", Icon: MdOutlineCloud },
      { name: "Full-Stack Architecture", Icon: TbApi },
    ],
  },
];

export default skillCategories;

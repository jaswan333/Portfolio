import {
  SiPython, SiJavascript, SiHtml5, SiCplusplus, SiC,
  SiFastapi, SiStreamlit,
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
      { name: "Computer Vision", Icon: TbBrain },
      { name: "Scikit-learn", Icon: SiScikitlearn },
      { name: "XGBoost", Icon: TbChartLine },
      { name: "SHAP", Icon: TbChartLine },
      { name: "Statistics", Icon: TbChartBar },
      { name: "Pandas", Icon: SiPandas },
      { name: "NumPy", Icon: SiNumpy },
    ],
  },
  {
    label: "Frameworks & Libraries",
    description: "AI orchestration, inference runtimes, and Python API layers.",
    color: "#7C3AED",
    skills: [
      { name: "LangChain", Icon: TbBrain },
      { name: "LangGraph", Icon: TbBrain },
      { name: "Groq", Icon: TbBrain },
      { name: "FastAPI", Icon: SiFastapi },
      { name: "Streamlit", Icon: SiStreamlit },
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
      { name: "FAISS", Icon: TbDatabase },
      { name: "Sentence Transformers", Icon: TbBrain },
    ],
  },
  {
    label: "Tools & Platforms",
    description: "Development tools, cloud platforms, and productivity software.",
    color: "#D97706",
    skills: [
      { name: "Git", Icon: SiGit },
      { name: "GitHub", Icon: SiGithub },
      { name: "AWS", Icon: MdOutlineCloud },
      { name: "Joblib", Icon: TbCode },
      { name: "Postman", Icon: TbApi },
      { name: "VS Code", Icon: BiLogoVisualStudio },
      { name: "Excel", Icon: RiFileExcel2Line },
      { name: "Canva", Icon: SiCanva },
    ],
  },
  {
    label: "Core Concepts",
    description: "CS foundations and ML engineering practices behind reliable AI systems.",
    color: "#64748B",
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

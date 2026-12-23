import { SkillCategory } from '../types';

export const skillsData: SkillCategory[] = [
  {
    id: "programming",
    name: "Programming Languages",
    description: "Core computational languages used for algorithm development and system engineering.",
    skills: [
      { name: "Python", level: "HANDS-ON", note: "Primary language for ML, data processing, and scripting", icon: "FileCode" },
      { name: "Java", level: "WORKING KNOWLEDGE", note: "Object-oriented software design & algorithms", icon: "Code2" },
      { name: "C", level: "WORKING KNOWLEDGE", note: "Low-level system concepts & memory management", icon: "Cpu" },
      { name: "SQL", level: "WORKING KNOWLEDGE", note: "Relational database querying & schema design", icon: "Database" },
      { name: "TypeScript", level: "HANDS-ON", note: "Type-safe full-stack systems & AI web interfaces", icon: "FileCode2" },
      { name: "JavaScript (ES6+)", level: "HANDS-ON", note: "Dynamic Web APIs & frontend state management", icon: "Braces" }
    ]
  },
  {
    id: "ml-data",
    name: "Machine Learning & Data Science",
    description: "Statistical modeling, feature engineering, and model validation frameworks.",
    skills: [
      { name: "Scikit-Learn", level: "HANDS-ON", note: "Pipelines, classification, regression, and cross-validation" },
      { name: "Pandas", level: "HANDS-ON", note: "Data manipulation, cleaning, and aggregation" },
      { name: "NumPy", level: "HANDS-ON", note: "Vectorized numerical array operations" },
      { name: "Matplotlib & Seaborn", level: "HANDS-ON", note: "Statistical visual charts and heatmaps" },
      { name: "Feature Engineering", level: "HANDS-ON", note: "Scaling, encoding, and outlier detection" },
      { name: "Model Evaluation", level: "HANDS-ON", note: "Confusion matrix, ROC-AUC, F1-score, RMSE" },
      { name: "Hyperparameter Tuning", level: "HANDS-ON", note: "GridSearch & RandomSearch optimization" }
    ]
  },
  {
    id: "ai-dl",
    name: "AI & Autonomous Systems",
    description: "Intelligent agent systems, natural language processing, and modern LLM paradigms.",
    skills: [
      { name: "Autonomous AI Agents", level: "HANDS-ON", note: "Autonomous state machine decision workflows (VALTIX)" },
      { name: "Model Context Protocol (MCP)", level: "HANDS-ON", note: "Tool calling & server implementations (NitroStack)" },
      { name: "Large Language Models (LLMs)", level: "WORKING KNOWLEDGE", note: "Prompt engineering, API integration, & fine-tuning concepts" },
      { name: "Natural Language Processing (NLP)", level: "WORKING KNOWLEDGE", note: "Text tokenization, TF-IDF, & vector space models" },
      { name: "RAG & Vector Embeddings", level: "LEARNING", note: "Information retrieval and contextual augmentation" },
      { name: "Neural Networks & Deep Learning", level: "LEARNING", note: "Backpropagation, CNN, RNN, & Transformers" }
    ]
  },
  {
    id: "software-eng",
    name: "Software Architecture & Frontend",
    description: "System architecture, API design, version control, and 3D web technologies.",
    skills: [
      { name: "Git & GitHub", level: "HANDS-ON", note: "Version control, branching, and pull requests" },
      { name: "REST APIs & Webhooks", level: "HANDS-ON", note: "HTTP contract design & event integration" },
      { name: "React & Vite", level: "HANDS-ON", note: "Component architecture & modern web tooling" },
      { name: "Tailwind CSS", level: "HANDS-ON", note: "Design system tokens & responsive UI" },
      { name: "Three.js & R3F", level: "HANDS-ON", note: "3D scene composition & camera lerp visualizers" },
      { name: "System Architecture", level: "WORKING KNOWLEDGE", note: "Modular design & clean separation of concerns" }
    ]
  }
];

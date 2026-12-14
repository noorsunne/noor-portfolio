/* =========================================================
   EDIT YOUR PORTFOLIO HERE. You only need this file.
   Leave a value as "" until you have the real one.
   Set draft:false before publishing to hide empty fields.
   ========================================================= */
window.CONTENT = {
  draft: false,

  links: {
    github: "https://github.com/noorsunne",
    linkedin: "https://www.linkedin.com/in/noor-fatima-7688a2263/",
    email: "comp5075@gmail.com",
    cv: "https://drive.google.com/file/d/1TUEf9NZ2TEkLpiOpbPOb0dH06uCuZZpW/view?usp=sharing",
    formEndpoint: "https://formspree.io/f/meakedpr"
  },

  about: [
    "I studied Software Engineering at Lahore College for Women University, where I learned to take an idea from requirements to working software.",
    "Artificial Intelligence and Machine Learning and SQA are what hold my attention most. I want to understand how models learn, and how to turn them into applications people can actually use. NLP, Deep Learning and research are the areas I keep returning to.",
    "What motivates me is using technology on real problems. My goal is to grow as an AI/ML engineer, take part in serious research and continue into further study."
  ],

  education: [
    { when: "2022 to 2026", title: "BS Software Engineering", place: "Lahore College for Women University (LCWU)", detail: "Final CGPA: 3.3 / 4.0" },
    { when: "2022", title: "Intermediate in Computer Science (ICS)", place: "Punjab College", detail: "" },
    { when: "2020", title: "Matriculation, Computer Science", place: "", detail: "" }
  ],
  achievements: [],

  skills: [
    { name: "Programming", icon: "code", items: ["Python", "C++", "JavaScript"] },
    { name: "AI and Machine Learning", icon: "brain", items: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "TensorFlow", "Scikit-learn"] },
    { name: "Data Science", icon: "chart", items: ["Pandas", "NumPy", "Matplotlib"] },
    { name: "Development", icon: "window", items: ["FastAPI", "Django", "React", "Next.js"] },
     { name: "Quality Assurance", icon: "tool", items: ["Manual Testing", "Test Case Design", "Bug Reporting", "Test Planning", "Selenium", "Postman"] },
    { name: "Tools", icon: "tool", items: ["Git", "GitHub", "VS Code", "Google Colab"] }
  ],

  experience: [
    { when: "March to June",
      title: "AI/ML Research Internship",
      place: "National Centre of Artificial Intelligence (NCAI), UET",
      points: ["Dataset selection and preparation", "Machine learning model training", "Chatbot development", "Groq API integration", "Research on disease detection from ultrasound images"] }
  ],

  certificates: [
    { title: "CS50's Introduction to AI with Python", issuer: "Harvard University", date: "", image: "assets/cs50.png", verify: "" },
    { title: "HCIA-AI", issuer: "Huawei", date: "", image: "assets/huawei.png", verify: "" },
    { title: "Azure AI certification", issuer: "Microsoft", date: "", image: "assets/microsoft.png", verify: "" },
    { title: "AI/ML training", issuer: "NAVTTC", date: "", image: "assets/navttc.png", verify: "" },
    { title: "C++ certificate", issuer: "", date: "", image: "assets/cpp.png", verify: "" }
  ],

  /* image: put a file in assets/ and write "assets/name.png" */
  projects: [
    { title: "CardioLens AI",
      description: "An application that analyses ECG images, classifies arrhythmia and answers questions through a chatbot.",
      problem: "Making ECG images easier to review and explain.",
      tech: ["Groq API", "LLaMA", "MongoDB"],
      features: ["ECG image analysis", "Arrhythmia classification", "AI chatbot", "PDF report generation"],
      image: "", github: "https://github.com/noorsunne/ALPHA-AI-ECG-SYSTEM-1", demo: "https://alpha-ai-ecg-system-1-8zn9suinsvgxs6rpdnnesp.streamlit.app/" },
    { title: "AI Wardrobe",
      description: "An AI-powered wardrobe application.",
      problem: "", tech: ["Next.js", "Gemini API", "MongoDB Atlas"], features: [],
      image: "", github: "https://github.com/noorsunne/ai-wardrobe", demo: "" },
    { title: "Student Score Predictor",
      description: "A machine learning project that predicts student scores.",
      problem: "", tech: ["Python"], features: [],
      image: "", github: "https://github.com/noorsunne/Student-Score-Predictor", demo: "" },
    { title: "Quran Bot",
      description: "An AI-based conversational project.",
      problem: "", tech: [], features: [],
      image: "", github: "https://github.com/noorsunne/TALKING-FREIND-", demo: "" },
    { title: "Emotion Detection",
      description: "An emotion recognition project.",
      problem: "", tech: ["Python"], features: [],
      image: "", github: "https://github.com/noorsunne/Emotion-Detection-App", demo: "" },
    { title: "Titanic Machine Learning",
      description: "Data analysis and predictive modelling on the Titanic dataset.",
      problem: "", tech: [], features: [], image: "", github: "", demo: "" }
  ],

  beyond: [
    ["Continuous learning", "Following AI research and building my skills."],
    ["Women in technology", "Wanting more women to study, build and lead in tech."],
    ["Education and empowerment", "Valuing education as a way to open doors."],
    ["Climate awareness", "Taking an interest in climate awareness activities."],
    ["Community and volunteering", "Giving time to the community around me."]
  ]
};
/* =====================================================================
   SKILLS — rendered as animated icon tiles on index.html
   ---------------------------------------------------------------------
   Each item: { name: "Python", icon: "python" }
   `icon` refers to either:
     - a real brand logo in data/brand-icons.js (python, java, git, …), or
     - a concept icon defined below in CONCEPT_ICONS (ml, rag, gis, …).
   SKILL_GROUPS  → the category cards in the Skills section.
   TECH_STACK    → the animated technology-icon grid ("Tech stack").
   ===================================================================== */

/* Concept icons for skills that are methods, not products.
   24×24 line drawings; `hex` is the tile colour. */
window.CONCEPT_ICONS = {
  ml: { hex: "#22C55E", svg: '<path d="M4 19 20 5"/><circle cx="7" cy="9" r="1.6"/><circle cx="11" cy="16" r="1.6"/><circle cx="17" cy="16.5" r="1.6"/><circle cx="15" cy="8" r="1.6"/>' },
  dl: { hex: "#8B5CF6", svg: '<circle cx="5" cy="6" r="1.7"/><circle cx="5" cy="12" r="1.7"/><circle cx="5" cy="18" r="1.7"/><circle cx="12" cy="9" r="1.7"/><circle cx="12" cy="15" r="1.7"/><circle cx="19" cy="12" r="1.7"/><path d="M6.6 6.6 10.4 8.4M6.6 11.4l3.8-1.8M6.6 12.6l3.8 1.8M6.6 17.4l3.8-1.8M13.6 9.6l3.8 1.8M13.6 14.4l3.8-1.8"/>' },
  cv: { hex: "#06B6D4", svg: '<path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"/><path d="M6 12s2.4-4 6-4 6 4 6 4-2.4 4-6 4-6-4-6-4Z"/><circle cx="12" cy="12" r="1.8"/>' },
  nlp: { hex: "#F43F5E", svg: '<path d="M4 5h16v11H9l-5 4V5Z"/><path d="M8 9h8M8 12.5h5"/>' },
  xai: { hex: "#EAB308", svg: '<path d="M4 20V13M8.5 20V9M13 20v-5"/><circle cx="16" cy="8" r="3.6"/><path d="m18.6 10.6 2.9 2.9"/>' },
  llm: { hex: "#A3E635", svg: '<path d="M4 6a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-4 3V6Z"/><path d="M19 9h1a1 1 0 0 1 1 1v8l-3-2h-5a1 1 0 0 1-1-1v-1"/><path d="M8 8.5h5"/>' },
  rag: { hex: "#14B8A6", svg: '<ellipse cx="8" cy="6" rx="5" ry="2"/><path d="M3 6v8c0 1.1 2.2 2 5 2s5-.9 5-2V6M3 10c0 1.1 2.2 2 5 2s5-.9 5-2"/><path d="M15 11h3.5M16.5 9l2 2-2 2"/><rect x="18.5" y="7" width="3" height="8" rx=".6"/>' },
  agents: { hex: "#F97316", svg: '<circle cx="12" cy="12" r="2.6"/><circle cx="5" cy="5" r="1.8"/><circle cx="19" cy="5" r="1.8"/><circle cx="5" cy="19" r="1.8"/><circle cx="19" cy="19" r="1.8"/><path d="m6.4 6.4 3.7 3.7M17.6 6.4l-3.7 3.7M6.4 17.6l3.7-3.7M17.6 17.6l-3.7-3.7"/>' },
  prompt: { hex: "#E2E8F0", svg: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 10 3 2-3 2M12 15h5"/>' },
  geoai: { hex: "#10B981", svg: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.6 3.6 5.4 3.6 8.5S14.6 17.9 12 20.5M12 3.5C9.4 6.1 8.4 8.9 8.4 12s1 5.9 3.6 8.5"/><circle cx="16" cy="8" r="1.4" fill="currentColor"/>' },
  gis: { hex: "#84CC16", svg: '<path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z"/><path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5"/>' },
  rs: { hex: "#38BDF8", svg: '<rect x="9" y="9" width="6" height="6" rx="1" transform="rotate(45 12 12)"/><path d="m5.6 5.6 3 3M18.4 18.4l-3-3M3.5 8.5l5-5M15.5 20.5l5-5"/><path d="M6 21a9 9 0 0 1-3-3" /><path d="M9 21a6 6 0 0 1-6-6"/>' },
  spatial: { hex: "#FB7185", svg: '<path d="M12 21s-6-5.4-6-10a6 6 0 0 1 12 0c0 4.6-6 10-6 10Z"/><circle cx="12" cy="11" r="2.2"/>' },
  apis: { hex: "#60A5FA", svg: '<path d="M8 4H7a2 2 0 0 0-2 2v3.5L3.5 12 5 14.5V18a2 2 0 0 0 2 2h1M16 4h1a2 2 0 0 1 2 2v3.5l1.5 2.5-1.5 2.5V18a2 2 0 0 1-2 2h-1"/><circle cx="9.5" cy="12" r=".9" fill="currentColor"/><circle cx="12" cy="12" r=".9" fill="currentColor"/><circle cx="14.5" cy="12" r=".9" fill="currentColor"/>' },
  mlops: { hex: "#C084FC", svg: '<path d="M12 12c-2-2.7-3.6-4-5.5-4a4 4 0 0 0 0 8c1.9 0 3.5-1.3 5.5-4Zm0 0c2 2.7 3.6 4 5.5 4a4 4 0 0 0 0-8c-1.9 0-3.5 1.3-5.5 4Z"/>' },
  // Simple marks for libraries that are not in Simple Icons (not their official logos)
  matplotlib: { hex: "#11557C", svg: '<circle cx="12" cy="12" r="8.5"/><path d="M12 12V3.5M12 12l6 6M12 12l-7.2 3.6"/><path d="M12 12 14.8 4" />' },
  seaborn: { hex: "#4C72B0", svg: '<path d="M3 19h18"/><path d="M3 18c3 0 4-11 7-11s3.5 7 6 7 3-3 5-3"/><path d="M3 18c2.5 0 4.5-5 7.5-5s4 4 10.5 4" opacity=".6"/>' }
};

window.SKILL_GROUPS = [
  {
    title: "Programming",
    blurb: "Languages I write every day",
    items: [
      { name: "Python", icon: "python" },
      { name: "Java", icon: "java" },
      { name: "C", icon: "c" },
      { name: "JavaScript", icon: "javascript" }
    ]
  },
  {
    title: "Data Science",
    blurb: "Wrangling, analysis & visualisation",
    items: [
      { name: "NumPy", icon: "numpy" },
      { name: "Pandas", icon: "pandas" },
      { name: "Matplotlib", icon: "matplotlib" },
      { name: "Seaborn", icon: "seaborn" },
      { name: "Scikit-learn", icon: "scikitlearn" }
    ]
  },
  {
    title: "AI & Machine Learning",
    blurb: "Modelling and evaluation",
    items: [
      { name: "Machine Learning", icon: "ml" },
      { name: "Deep Learning", icon: "dl" },
      { name: "Computer Vision", icon: "cv" },
      { name: "NLP", icon: "nlp" },
      { name: "Explainable AI", icon: "xai" }
    ]
  },
  {
    title: "LLM Engineering",
    blurb: "Building with language models",
    items: [
      { name: "LLMs", icon: "llm" },
      { name: "Hugging Face", icon: "huggingface" },
      { name: "RAG", icon: "rag" },
      { name: "LangChain", icon: "langchain" },
      { name: "AI Agents", icon: "agents" },
      { name: "Prompt Engineering", icon: "prompt" }
    ]
  },
  {
    title: "Geospatial",
    blurb: "AI for Earth observation",
    items: [
      { name: "GeoAI", icon: "geoai" },
      { name: "GIS", icon: "gis" },
      { name: "Remote Sensing", icon: "rs" },
      { name: "Spatial Analysis", icon: "spatial" }
    ]
  },
  {
    title: "Engineering",
    blurb: "Shipping and collaborating",
    items: [
      { name: "HTML", icon: "html5" },
      { name: "CSS", icon: "css" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "APIs", icon: "apis" },
      { name: "MLOps", icon: "mlops" }
    ]
  }
];

/* =====================================================================
   TECH STACK — the animated icon grid on index.html
   Each key must exist in data/brand-icons.js. Reorder or remove freely.
   ===================================================================== */
window.TECH_STACK = [
  "python", "java", "c", "javascript", "html5", "css",
  "numpy", "pandas", "scikitlearn", "pytorch", "tensorflow", "huggingface",
  "git", "github", "docker", "langchain"
];

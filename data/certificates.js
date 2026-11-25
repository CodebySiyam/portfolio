/* =====================================================================
   CERTIFICATES — the "Certificates" section on index.html
   ---------------------------------------------------------------------
   The PDF files live in the  Certificates/  folder.
   Clicking "Preview" opens the PDF inside a window on the page;
   "Verify" opens the official Coursera verification page.

   FIELDS
     id         short name (no spaces)
     title      course / programme name (exactly as on the certificate)
     issuer     who authorised it
     platform   where it was taken
     date       date on the certificate
     type       "Specialization" or "Course"
     credential credential ID printed on the certificate
     verify     official verification URL
     file       path to the PDF  (spaces are fine; they are encoded automatically)
     skills     a few topics covered — shown as tags
     featured   true = shown as the large card
     partOf     id of a specialization → listed inside that card

   TO ADD A CERTIFICATE: put the PDF in Certificates/, copy one block
   below, and change the values.
   ===================================================================== */

window.CERTIFICATES = [
  {
    id: "ml-specialization",
    title: "Machine Learning Specialization",
    issuer: "DeepLearning.AI & Stanford Online",
    platform: "Coursera",
    date: "Nov 2, 2026",
    type: "Specialization",
    courses: [
      "Supervised Machine Learning: Regression and Classification",
      "Advanced Learning Algorithms",
      "Unsupervised Learning, Recommenders, Reinforcement Learning"
    ],
    credential: "L465Z7W46ZNI",
    verify: "https://coursera.org/verify/specialization/L465Z7W46ZNI",
    file: "Certificates/Coursera L465Z7W46ZNI.pdf",
    skills: ["Supervised learning", "Neural networks", "Decision trees", "Clustering", "Anomaly detection", "Recommenders", "Reinforcement learning"],
    featured: true
  },
  {
    id: "ml-supervised",
    partOf: "ml-specialization",   // shown inside the specialization card
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI & Stanford Online",
    platform: "Coursera",
    date: "Oct 22, 2026",
    type: "Course",
    credential: "GY10BQD0K2M2",
    verify: "https://coursera.org/verify/GY10BQD0K2M2",
    file: "Certificates/Coursera GY10BQD0K2M2.pdf",
    skills: ["Regression", "Classification"]
  },
  {
    id: "ml-advanced",
    partOf: "ml-specialization",   // shown inside the specialization card
    title: "Advanced Learning Algorithms",
    issuer: "DeepLearning.AI & Stanford Online",
    platform: "Coursera",
    date: "Oct 28, 2026",
    type: "Course",
    credential: "FPSR9MP5862R",
    verify: "https://coursera.org/verify/FPSR9MP5862R",
    file: "Certificates/Coursera FPSR9MP5862R.pdf",
    skills: ["Neural networks", "Decision trees"]
  },
  {
    id: "ml-unsupervised",
    partOf: "ml-specialization",   // shown inside the specialization card
    title: "Unsupervised Learning, Recommenders, Reinforcement Learning",
    issuer: "DeepLearning.AI & Stanford Online",
    platform: "Coursera",
    date: "Nov 2, 2026",
    type: "Course",
    credential: "7NYYTADTGC9U",
    verify: "https://coursera.org/verify/7NYYTADTGC9U",
    file: "Certificates/Coursera 7NYYTADTGC9U.pdf",
    skills: ["Clustering", "Recommenders", "Reinforcement learning"]
  },
  {
    id: "ibm-python",
    title: "Python for Data Science, AI & Development",
    issuer: "IBM",
    platform: "Coursera",
    date: "Oct 26, 2026",
    type: "Course",
    credential: "G0EEK3NM82N3",
    verify: "https://coursera.org/verify/G0EEK3NM82N3",
    file: "Certificates/Coursera G0EEK3NM82N3.pdf",
    skills: ["Python", "Data science", "APIs"]
  },
  {
    id: "langchain",
    title: "LangChain Course for LLM Application Development",
    issuer: "Simplilearn",
    platform: "Coursera",
    date: "Nov 6, 2026",
    type: "Course",
    credential: "UHXYJH04OTEL",
    verify: "https://coursera.org/verify/UHXYJH04OTEL",
    file: "Certificates/Coursera UHXYJH04OTEL.pdf",
    skills: ["LangChain", "LLM applications"]
  }
];

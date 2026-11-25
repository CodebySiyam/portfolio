/* =====================================================================
   PROJECTS — used by BOTH pages
   ---------------------------------------------------------------------
   index.html    shows every project with  showOnPortfolio: true
   research.html shows every project with  showOnResearch:  true
   Clicking a card opens a detail window (modal) built from these fields.

   FIELDS
     id            short unique name, no spaces (also used for the image file)
     title         project name
     category      filter key: "environmental" | "vision" | "agritech" | "xai"
     categoryLabel text shown on the card
     summary       1–2 sentences for the card
     researchNote  research-oriented description (research.html)
     problem       the problem the project solves          (modal)
     dataset       data used                               (modal)
     methodology   how it works                            (modal)
     results       ONLY verified results — leave "" until confirmed
     tags          technologies / methods
     github        repository URL  ("" = "Repository coming soon")
     demo          live demo URL   ("" = no demo button)
     image         image path WITHOUT extension, e.g. "images/projects/methanehunter"
                   → the site loads methanehunter.jpg/.png/.webp if it exists
     status        short status text

   Any detail left as "" is shown as "To be added" — nothing is invented.
   ===================================================================== */

/* Filter buttons on index.html (only categories that have projects are shown) */
window.PROJECT_CATEGORIES = [
  { key: "all", label: "All" },
  { key: "environmental", label: "Environmental AI" },
  { key: "vision", label: "Computer Vision" },
  { key: "agritech", label: "AgriTech" },
  { key: "xai", label: "Explainable ML" }
];

window.PROJECTS = [
  /* ---------- 1. MethaneHunter ---------- */
  {
    id: "methanehunter",
    title: "MethaneHunter",
    category: "environmental",
    categoryLabel: "Environmental AI · MLOps",
    summary:
      "An environmental AI and MLOps project focused on satellite-based methane plume detection and monitoring.",
    researchNote:
      "Investigates how satellite observations and machine learning can be combined to detect methane plumes, with an MLOps pipeline for repeatable monitoring.",
    problem:
      "Methane is a powerful greenhouse gas, and leaks are hard to find over large areas. The project explores detecting methane plumes from satellite data so that monitoring can scale.",
    dataset: "",       // e.g. "Sentinel-5P TROPOMI methane product, 2020–2024"
    methodology: "",   // e.g. "Preprocessing → plume segmentation model → MLOps pipeline"
    results: "",
    tags: ["Remote Sensing", "Satellite Data", "Computer Vision", "MLOps", "Python"],
    github: "",
    demo: "",
    image: "images/projects/methanehunter",
    status: "Project",
    showOnPortfolio: true,
    showOnResearch: true
  },

  /* ---------- 2. Plastic Waste Classification ---------- */
  {
    id: "plastic-waste",
    title: "Plastic Waste Classification",
    category: "vision",
    categoryLabel: "Computer Vision",
    summary:
      "A computer vision project using YOLOv8 for plastic waste identification.",
    researchNote:
      "Applies YOLOv8-based object detection to identify plastic waste categories, as a step toward automated waste sorting and environmental monitoring.",
    problem:
      "Sorting plastic waste by hand is slow and inconsistent. Automatic identification of plastic types can support recycling and environmental monitoring.",
    dataset: "",
    methodology: "Object detection with the YOLOv8 model family.", // add training details here
    results: "",
    tags: ["YOLOv8", "Object Detection", "Computer Vision", "Python"],
    github: "",
    demo: "",
    image: "images/projects/plastic-waste",
    status: "Manuscript — details to be added",
    showOnPortfolio: true,
    showOnResearch: true
  },

  /* ---------- 3. ChashiBondhu AI ---------- */
  {
    id: "chashibondhu",
    title: "ChashiBondhu AI",
    category: "agritech",
    categoryLabel: "AI Application · AgriTech",
    summary:
      "An AI-powered agricultural assistance platform designed to help farmers with agricultural information, field-related guidance, and market connectivity.",
    researchNote: "",
    problem:
      "Farmers often lack quick access to reliable agricultural information, field guidance and market connections.",
    dataset: "",
    methodology: "",
    results: "",
    tags: ["AI Application", "Agriculture", "Decision Support", "Market Connectivity"],
    github: "",
    demo: "",
    image: "images/projects/chashibondhu",
    status: "Project",
    showOnPortfolio: true,
    showOnResearch: false
  },

  /* ---------- 4. Biodiversity & Habitat Fragmentation ---------- */
  {
    id: "biodiversity",
    title: "Biodiversity & Habitat Fragmentation",
    category: "environmental",
    categoryLabel: "Environmental AI · Spatial Analysis",
    summary:
      "A research project investigating biodiversity changes through environmental and spatial data analysis.",
    researchNote:
      "Uses environmental and spatial data with machine learning to study biodiversity change and the drivers associated with habitat fragmentation.",
    problem:
      "Habitats are being broken into smaller, isolated patches. Understanding how this relates to biodiversity change helps guide conservation.",
    dataset: "",
    methodology: "",
    results: "",
    tags: ["Spatial Analysis", "Machine Learning", "GIS", "Environmental Data"],
    github: "",
    demo: "",
    image: "images/projects/biodiversity",
    status: "Ongoing research",
    showOnPortfolio: true,
    showOnResearch: true
  },

  /* ---------- 5. Carbon Footprint Prediction ---------- */
  {
    id: "carbon-footprint",
    title: "Carbon Footprint Prediction",
    category: "xai",
    categoryLabel: "Explainable ML · Sustainability",
    summary:
      "An explainable machine learning project investigating individual carbon-footprint prediction using traditional, digital, and AI behaviors.",
    researchNote:
      "Models individual carbon footprints from traditional, digital and AI-usage behaviours, with explainable ML to show which behaviours matter. Accepted at AAI 2026.",
    problem:
      "People rarely know which of their everyday habits — including digital and AI use — drive their carbon footprint the most.",
    dataset: "",
    methodology: "Explainable machine learning to predict individual carbon footprints and explain the contribution of each behaviour.",
    results: "",
    tags: ["Explainable AI", "Machine Learning", "Sustainability", "Python"],
    github: "",
    demo: "",
    image: "images/projects/carbon-footprint",
    status: "Paper accepted — AAI 2026",
    showOnPortfolio: true,
    showOnResearch: true
  },

  /* ---------- 6. Thesis: Compound Flood–Cyclone Vulnerability ---------- */
  {
    id: "flood-cyclone",
    title: "Compound Flood–Cyclone Vulnerability Assessment",
    category: "environmental",
    categoryLabel: "GeoAI · Thesis",
    summary:
      "A grid-based explainable multimodal GeoAI thesis project focused on coastal Bangladesh.",
    researchNote:
      "My undergraduate thesis: a 250 m grid-based, explainable multimodal GeoAI framework for present and future compound flood–cyclone vulnerability and adaptation prioritisation in coastal Bangladesh.",
    problem:
      "Coastal Bangladesh faces floods and cyclones that often occur together. Assessments at coarse administrative units can hide local differences, and opaque models are hard to use for planning.",
    dataset: "Multimodal layers (remote sensing, terrain, climate, hazard and socio-economic data) on ≈ 687,000 grid cells — specific sources to be listed.",
    methodology: "250 m × 250 m grid → data integration → ML vulnerability modelling → explainable AI → future climate scenarios → adaptation prioritisation.",
    results: "",  // thesis in progress — no results reported until validated
    tags: ["GeoAI", "Explainable ML", "Remote Sensing", "Climate Scenarios", "GIS"],
    github: "",
    demo: "",
    image: "images/projects/flood-cyclone",
    status: "Thesis in progress",
    showOnPortfolio: true,
    showOnResearch: true
  }
];

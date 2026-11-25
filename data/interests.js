/* =====================================================================
   RESEARCH INTERESTS — the six cards on research.html
   ---------------------------------------------------------------------
   Clicking a card opens a detail window with the fields below.

   FIELDS
     id        short name (no spaces)
     number    "01" … shown on the card
     title     card title
     summary   1–2 sentences on the card
     detail    longer paragraph in the detail window
     questions questions that interest me in this area (window)
     methods   methods / tools I use or want to use (window)
     projects  ids from data/projects.js — shown as "Related work" links
     keywords  small tags on the card
     image     image path WITHOUT extension (images/research/interest-N)
   ===================================================================== */

window.INTERESTS = [
  {
    id: "geoai",
    number: "01",
    title: "GeoAI & Spatial Intelligence",
    summary: "Combining machine learning with spatial data to model patterns that vary across places.",
    detail:
      "GeoAI treats location, neighbourhood and scale as part of the problem rather than noise. I am interested in grid-based modelling, where a whole region is divided into regular cells so that environmental and social data can be compared consistently, place by place.",
    questions: [
      "How can grid-based models capture local differences that administrative units hide?",
      "How should spatial dependence be handled when training and validating models?"
    ],
    methods: ["Grid-based spatial modelling", "Spatial joins and aggregation", "Machine learning on tabular geodata", "GIS"],
    projects: ["flood-cyclone", "biodiversity"],
    keywords: ["GeoAI", "Spatial ML", "Grid modelling", "GIS"],
    image: "images/research/interest-1"
  },
  {
    id: "remote-sensing",
    number: "02",
    title: "Remote Sensing & Earth Observation",
    summary: "Using satellite observations to monitor land, water and atmosphere at scales field surveys cannot cover.",
    detail:
      "Satellites observe the whole planet repeatedly. I am interested in turning that raw imagery into reliable environmental indicators — and in pipelines that keep doing so as new data arrives.",
    questions: [
      "How can satellite data be used to detect and monitor emissions such as methane?",
      "How can monitoring pipelines stay reliable over time (MLOps for Earth observation)?"
    ],
    methods: ["Satellite data processing", "Computer vision on imagery", "MLOps pipelines"],
    projects: ["methanehunter", "flood-cyclone"],
    keywords: ["Satellite imagery", "Earth observation", "MLOps"],
    image: "images/research/interest-2"
  },
  {
    id: "climate-risk",
    number: "03",
    title: "AI for Climate & Environmental Risk",
    summary: "Assessing vulnerability to hazards such as floods and cyclones, now and under future climate scenarios.",
    detail:
      "Climate hazards rarely arrive alone. My thesis studies compound flood–cyclone vulnerability in coastal Bangladesh and how it may change under future climate scenarios, with the goal of supporting adaptation planning.",
    questions: [
      "How can compound hazards be assessed together rather than one at a time?",
      "How can model outputs be turned into clear adaptation priorities?"
    ],
    methods: ["Vulnerability modelling", "Climate scenario analysis", "Explainable ML"],
    projects: ["flood-cyclone"],
    keywords: ["Climate risk", "Vulnerability", "Adaptation"],
    image: "images/research/interest-3"
  },
  {
    id: "biodiversity",
    number: "04",
    title: "Biodiversity & Habitat Fragmentation",
    summary: "Studying how biodiversity changes as habitats are broken into smaller, isolated patches.",
    detail:
      "Habitat fragmentation is one of the main pressures on biodiversity. I am interested in using environmental and spatial data with machine learning to examine the drivers behind biodiversity change.",
    questions: [
      "Which environmental and spatial factors are most associated with biodiversity change?",
      "How can fragmentation be measured consistently from spatial data?"
    ],
    methods: ["Spatial analysis", "Landscape metrics", "Machine learning"],
    projects: ["biodiversity"],
    keywords: ["Biodiversity", "Landscape ecology", "Spatial analysis"],
    image: "images/research/interest-4"
  },
  {
    id: "xai",
    number: "05",
    title: "Explainable AI & Environmental Modelling",
    summary: "Making environmental models interpretable, so predictions can be traced back to their drivers.",
    detail:
      "A prediction is only useful for decisions if people can understand it. I use explainable machine learning to show which factors drive a model's output — from individual carbon footprints to coastal vulnerability.",
    questions: [
      "Which behaviours or conditions drive a model's prediction, and by how much?",
      "How can explanations be presented so non-specialists can act on them?"
    ],
    methods: ["Explainable ML", "Feature attribution", "Model evaluation"],
    projects: ["carbon-footprint", "flood-cyclone"],
    keywords: ["Explainable AI", "Interpretability", "Decision support"],
    image: "images/research/interest-5"
  },
  {
    id: "cv-environment",
    number: "06",
    title: "Computer Vision for Environmental Monitoring",
    summary: "Applying detection and segmentation models to environmental imagery to automate monitoring.",
    detail:
      "Many environmental questions start with an image: a pile of mixed waste, a microscope slide, a field of crops. I work on detection and segmentation models for this kind of imagery, and on how robust they are outside clean benchmarks.",
    questions: [
      "How well do vision models hold up on messy, real-world environmental images?",
      "Can segmentation help quantify small particles such as microplastics?"
    ],
    methods: ["Object detection (YOLOv8)", "Semantic segmentation", "Robustness evaluation"],
    projects: ["plastic-waste"],
    keywords: ["Object detection", "Segmentation", "Microscopy"],
    image: "images/research/interest-6"
  }
];

/* =====================================================================
   PUBLICATIONS
   ---------------------------------------------------------------------
   Shown on research.html (full list) and index.html (short list).
   To add a paper: copy one { ... } block, paste it into the list,
   and edit the values.

   Rules used by the pages:
     - Any field left as "" is shown as "To be added" — never invented.
     - `status` sets the badge and the "Accepted" filter. Use one of:
         "Accepted" | "Published" | "Under review" | "In preparation" | ""
     - `role` drives the "First author" / "Co-author" filters.
       Use "First Author", "Second Author", "Third Author", ...
     - `metrics` is optional: [{ label: "mIoU", value: "0.690" }]
       Only add metrics that appear in the final paper.

   ⚠ PLEASE CHECK: titles, venues, statuses and the author list of the
   PlantVillage paper were taken from co-author Nadim Mahmud's website
   (nadim7009.github.io). Confirm them against your own records.
   ===================================================================== */

window.PUBLICATIONS = [
  {
    id: "carbon-footprint-xai",
    title:
      "Explainable Machine Learning for Individual Carbon-Footprint Prediction from Traditional, Digital and AI Behaviours",
    authors: "Md. Siyam Hossain, Nadim Mahmud, et al.", // replace "et al." with the full author list
    venue:
      "International Conference on Advances in Artificial Intelligence (AAI 2026), UniMAP, Langkawi, Malaysia — oral presentation",
    year: "2026",
    status: "Accepted",
    role: "First Author",
    doi: "",
    link: "",
    abstract: "",
    contribution: "", // e.g. "Study design, data analysis, modelling and writing."
    metrics: [],
    topics: ["Explainable AI", "Sustainability"]
  },
  {
    id: "microplastic-sem",
    title:
      "Attention-Enhanced Deep Learning for Microplastic Segmentation in Scanning Electron Microscopy Images",
    authors: "Co-authors incl. Nadim Mahmud (2nd) and Md. Siyam Hossain (3rd)", // replace with the full author list
    venue:
      "International Conference on Advances in Artificial Intelligence (AAI 2026), UniMAP, Langkawi, Malaysia",
    year: "2026",
    status: "Accepted",
    role: "Third Author",
    doi: "",
    link: "",
    abstract: "",
    contribution: "",
    // Reported baseline values — confirm against the final paper.
    metrics: [
      { label: "Reported baseline mIoU", value: "0.690" },
      { label: "Reported baseline F1", value: "0.733" }
    ],
    topics: ["Computer Vision", "Environmental Monitoring"]
  },
  {
    id: "plantvillage-robustness",
    title:
      "Beyond Clean Accuracy: Controlled Robustness Evaluation and Corruption-Aware Training for Plant Disease Classification",
    authors: "Nadim Mahmud, Md. Siyam Hossain, Mehedi Hasan Riyad, Jannatul Jeor Bushra, Jul Jalal Al-Mamur Sayor",
    venue: "International Journal of Information Technology and Computer Science (IJITCS), MECS Press",
    year: "",
    status: "Under review",
    role: "Second Author",
    doi: "",
    link: "",
    abstract: "",
    contribution: "",
    metrics: [],
    topics: ["Computer Vision", "Agriculture"]
  },
  {
    id: "plastic-waste-yolov8",
    title: "Plastic Waste Classification using YOLOv8",
    authors: "Md. Siyam Hossain et al.", // replace with the full author list
    venue: "",
    year: "",
    status: "",
    role: "First Author",
    doi: "",
    link: "",
    abstract: "",
    contribution: "",
    metrics: [],
    topics: ["Computer Vision", "Waste Management"]
  }
];

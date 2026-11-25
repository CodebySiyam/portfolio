=====================================================================
  IMAGES FOLDER — just drop your files here with these exact names
=====================================================================

You do NOT need to edit any code. When a file with the right name
exists, the website shows it automatically. If it is missing, a clean
placeholder is shown instead.

Use .jpg files (the university logo is .png).
Want PNG/WebP for another slot? Add the extension to that slot's data-img
in the HTML, e.g. data-img="images/profile/profile.png".

Tips
  - Keep each file under ~400 KB (compress at https://squoosh.app)
  - Crop to the ratio listed so nothing gets cut off awkwardly
  - Names are lower-case, no spaces

---------------------------------------------------------------------
 MAIN PORTFOLIO  (index.html)
---------------------------------------------------------------------
 images/profile/profile          Your main portrait (hero)      4:5   e.g. 1000 x 1250
 images/profile/about            Optional 2nd photo (About)     4:3   e.g. 1200 x 900
 images/education/university-logo.png   University logo (Education)  1:1  e.g. 400 x 400, transparent PNG

 images/projects/methanehunter      Project screenshot          16:10  e.g. 1600 x 1000
 images/projects/plastic-waste      Project screenshot          16:10
 images/projects/chashibondhu       Project screenshot          16:10
 images/projects/biodiversity       Project screenshot          16:10
 images/projects/carbon-footprint   Project screenshot          16:10
 images/projects/flood-cyclone      Thesis project image          16:10

---------------------------------------------------------------------
 RESEARCH PROFILE  (research.html)
---------------------------------------------------------------------
 images/research/hero            Research photo or map (hero)   4:3   e.g. 1200 x 900

 images/research/interest-1      GeoAI & Spatial Intelligence           16:10
 images/research/interest-2      Remote Sensing & Earth Observation     16:10
 images/research/interest-3      AI for Climate & Environmental Risk    16:10
 images/research/interest-4      Biodiversity & Habitat Fragmentation   16:10
 images/research/interest-5      Explainable AI & Environmental Model.  16:10
 images/research/interest-6      Computer Vision for Env. Monitoring    16:10

 images/thesis/study-area        Figure 1  Study area map                4:3
 images/thesis/grid-map          Figure 2  250 m grid map                4:3
 images/thesis/flood-map         Figure 3  Flood vulnerability map       4:3
 images/thesis/cyclone-map       Figure 4  Cyclone vulnerability map     4:3
 images/thesis/explainability    Figure 5  Model explainability plot     4:3
 images/thesis/workflow          Figure 6  Research workflow diagram     4:3

 Optional publication graphics (shown in the publication detail window, 2:1)
 images/research/pub-carbon-footprint-xai
 images/research/pub-microplastic-sem
 images/research/pub-plantvillage-robustness
 images/research/pub-plastic-waste-yolov8

---------------------------------------------------------------------
 Want a different file name or folder?
---------------------------------------------------------------------
 Search the HTML for  data-img="  — every image slot has one, e.g.
   data-img="images/profile/profile"
 Change the path there (leave out the extension).
 For projects, change the `image:` value in data/projects.js.

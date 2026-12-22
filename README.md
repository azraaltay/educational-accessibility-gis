# Geospatial Analysis of Educational Accessibility and Regional Inequalities in Türkiye

 
**Repository:** [azraaltay/gmt352-geospatial-project](https://github.com/azraaltay/gmt352-geospatial-project)
**Page:** [https://azraaltay.github.io/educational-accessibility-gis/]

---

## UN SDG 4 Investigation (Quality Education)

This project addresses **United Nations Sustainable Development Goal 4 (SDG 4 – Quality Education)**, which aims to ensure inclusive and equitable quality education and promote lifelong learning opportunities for all.

Access to education is influenced not only by the availability of educational facilities but also by their geographical distribution, transportation networks, settlement patterns, and physical environmental conditions. In Türkiye, differences in topography, population distribution, and transportation infrastructure create regional inequalities in access to educational opportunities.

This project investigates these spatial inequalities using **Geographic Information Systems (GIS)**, combining a **PostgreSQL/PostGIS** spatial database with an interactive **bilingual (TR/EN) web GIS dashboard**.

### Related SDG 4 Targets
- **Target 4.1:** Ensuring that all girls and boys complete free, equitable, and quality primary and secondary education.
- **Target 4.5:** Eliminating gender disparities in education and ensuring equal access to all levels of education for vulnerable groups.
- **Target 4.a:** Building and upgrading education facilities that are child-, disability-, and gender-sensitive and provide safe, inclusive, and effective learning environments.

> **Scope Clarification on Target 4.5:** Because the current system does not include disaggregated demographic data (such as gender, disability status, or socioeconomic vulnerability indicators), it does not directly measure Target 4.5 outcomes. Instead, geographical and physical accessibility barriers (distance, road access, elevation, and slope) are evaluated as spatial factors that may disproportionately affect vulnerable or disadvantaged groups.

---

## Mini-World and Project Scope

The system is designed around a **nationwide analysis framework** for Türkiye, covering provinces, districts, settlements, educational facilities, transportation networks, and terrain characteristics.

For the **practical implementation and live web demonstration**, the project focuses on **Rize** and the neighboring province of **Artvin** (Eastern Black Sea Region) due to the region's challenging topography, steep slopes, and rural settlement patterns.

### Spatial Components
- **Administrative Boundaries:** Provinces and districts
- **Settlement Locations:** Spatial distribution and target student populations
- **Educational Facilities:** 200 school records across **Rize** and **Artvin** (`data.js` & PostGIS)
- **Transportation Networks:** Road network layers extracted from OpenStreetMap (OSM)
- **Terrain Characteristics:** Elevation and slope derived from 30m DEM data
- **Accessibility Assessments:** Metric distance measurements, risk levels, and regional comparisons

---

## Data Sources and Format Workflow

| Data Layer | Source | Format & CRS | Notes |
| :--- | :--- | :--- | :--- |
| **Administrative Boundaries** | HDX (Humanitarian Data Exchange) – Türkiye Administrative Boundaries (Level 0–2) | GeoJSON → GeoPackage (`EPSG:5254`) | Real-life dataset |
| **Transportation Network** | OpenStreetMap (OSM) via QGIS **QuickOSM** plugin (`highway` layers) | GeoPackage (`EPSG:5254`) | Real-life pilot region dataset (Rize / Ardeşen) |
| **Elevation & Slope (DEM)** | **Copernicus Global Digital Elevation Model (COP30, 30m)** via OpenTopography | GeoTIFF → Reprojected to `EPSG:5254` | Slope generated in QGIS (`Raster → Analysis → Slope`) |
| **Educational Facilities (200 Schools)** | Rize & Artvin school locations (real/realistic coordinates & districts) | `data.js` & PostGIS (`EPSG:5254`) | Exactly **200 records**; estimated attributes clearly flagged |
| **Database Test Records** | Synthetic / artificial records (`generate_series(1, 200)`) | PostgreSQL / PostGIS (`EPSG:5254`) | At least **200 rows per table** for schema & query testing |

### Why GeoPackage Instead of Shapefile?
- Supports multiple spatial layers within a single file.
- Has no traditional Shapefile file-size or attribute-length limitations.
- Stores spatial and attribute data together in an open SQLite-based standard.
- Avoids managing multiple sidecar files (`.shp`, `.dbf`, `.shx`, `.prj`).
- Migrated directly into **PostgreSQL/PostGIS** with **GiST spatial indexing** for efficient spatial querying.

---

## Stakeholders (Actors)

| Stakeholder | Role | How They Use the System |
| :--- | :--- | :--- |
| **Ministry of National Education (MEB)** | Decision Maker | Evaluates the spatial distribution of educational facilities and supports nationwide planning and budget allocation. |
| **Provincial & District Directorates of National Education** | Decision Maker | Identifies areas with limited geographical access and evaluates local accessibility conditions. |
| **Local Governments & Transportation Authorities** | Infrastructure Planner | Uses spatial outputs to assess transportation barriers, optimize school bus routes, and plan rural road improvements. |
| **Teachers & School Administrators** | Field Actor | Reports geographic and physical barriers affecting student attendance and provides local feedback for accessibility planning. *(Login-only access in the web app)* |
| **GIS Analysts & Researchers** | Technical Operator | Manages GeoPackage/PostGIS datasets, performs slope and network analyses, and investigates regional inequalities. |
| **Students & Families** | Primary Beneficiaries | Benefit from safer, shorter, and more equitable access to educational facilities; can view school locations, student counts, risk levels, and routes from their own location. *(Login & Register access in the web app)* |

---

## System Requirements

### Functional Requirements
- **FR-01 (Spatial Data Management):** Store administrative boundaries, settlements, educational facilities, transportation networks, and terrain profiles in a unified projected CRS (`EPSG:5254`). Manage via GeoPackage and migrate to PostGIS.
- **FR-02 (Educational Accessibility Analysis):** Calculate geographical distances between settlements/user locations and educational facilities and flag high-risk areas.
- **FR-03 (Transportation Network Analysis):** Evaluate accessibility using OSM road network data and identify transportation barriers.
- **FR-04 (Terrain Analysis):** Analyze elevation and slope derived from Copernicus DEM (30m) to evaluate physical barriers.
- **FR-05 (Regional Comparison):** Compare accessibility across districts in Rize and Artvin.
- **FR-06 (Querying & Database Realisation):** Execute at least five spatial and attribute SQL queries on PostGIS tables containing at least 200 rows each.
- **FR-07 (Interactive Web GIS Interface):** Provide a live Leaflet.js map with basemap switching (Street Map / Satellite), role-based authentication, bilingual UI (TR/EN), and route visualization from the user's location to schools.

### Non-Functional Requirements
- **NFR-01 (Data Integrity):** Prevent invalid geometries, CRS mismatches, and missing mandatory attributes.
- **NFR-02 (Performance & Data Separation):** Use GiST spatial indexes; clearly distinguish verified real-world data from synthetic/estimated records.
- **NFR-03 (Reproducibility):** Maintain schemas, SQL queries, web files, and documentation in this GitHub repository.
- **NFR-04 (Measurement Accuracy):** Use projected metric coordinates (`EPSG:5254` – TUREF / TM30) for distance and slope calculations.
- **NFR-05 (Data Reliability):** Explicitly document data sources, coverage, and limitations.

---

## Web Application Features

The project includes a client-side interactive web application (`index.html`, `app.js`, `data.js`, `styles.css`, `tokens.css`):

- **Default Live Map View (`Leaflet.js`):** Opens directly on the interactive map displaying **200 schools** across Rize and Artvin as color-coded point markers based on accessibility risk level.
- **Basemap Switcher:** Toggle between **Street Map (OpenStreetMap)** and **Satellite Imagery (Esri World Imagery)**.
- **Click-to-Zoom & School Details:** Clicking any school marker smoothly zooms (`flyTo`) into the school and displays its name, district, student count, elevation/slope, and risk status.
- **User Location & Route:** Uses the browser Geolocation API to draw an access route from the user's current location to the selected school and calculates approximate distance.
- **Role-Based Authentication:**
  - **Teachers:** Login-only access (registration option is hidden/disabled).
  - **Students & Parents:** Both Login and Registration (with role selector, School Name, 11-digit T.C. Kimlik No validation, Phone, Email, and Password).
- **Bilingual Support:** Dynamic **Turkish (TR) / English (EN)** language switcher across the entire interface.

---

## Legal and Ethical Considerations

- **Privacy and Personal Data Protection:** No real personally identifiable information, student records, or private residential addresses are stored. Authentication forms run strictly client-side (`localStorage`) for demonstration purposes.
- **Data Licensing and Transparency:** Open datasets (HDX, OpenStreetMap, Copernicus DEM via OpenTopography) are used with proper attribution. Synthetic/estimated data are explicitly labeled.
- **Equity and Non-Discrimination:** Findings aim to support fair educational planning without stigmatizing disadvantaged regions or communities.
- **Responsible Interpretation:** Geographical accessibility is treated as one spatial dimension of educational equity, not the sole indicator of educational quality.

---

## Repository Structure

```text
gmt352-geospatial-project/
├── index.html               # Main web GIS application interface
├── app.js                   # Map logic, auth flow, TR/EN toggle, filtering
├── data.js                  # 200 school records (Rize & Artvin) + metadata
├── styles.css               # Application layout & component styling
├── tokens.css               # Design tokens (colors, typography, spacing)
├── er_diagram.jpg           # Entity-Relationship Diagram (7 entities)
├── class_diagram.jpg        # UML Class Diagram
├── state_machine_diagram.jpg# UML State-Machine Diagram
├── use_case_diagram.jpg     # UML Use-Case Diagram
└── README.md                # Project documentation
```

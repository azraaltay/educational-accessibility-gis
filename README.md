Geospatial Analysis of Educational Accessibility and Regional Inequalities in Türkiye

UN SDG 4 Investigation (Quality Education)

This project addresses United Nations Sustainable Development Goal 4 (SDG 4 – Quality Education), which aims to ensure inclusive and equitable quality education and promote lifelong learning opportunities for all.

Access to education is influenced not only by the availability of educational facilities but also by their geographical distribution, transportation networks, settlement patterns, and physical environmental conditions. In Türkiye, differences in geographical conditions, population distribution, and transportation infrastructure may create regional inequalities in access to educational opportunities. This project investigates these spatial inequalities using Geographic Information Systems (GIS) by focusing on the relationship between settlement locations, educational facilities, transportation networks, and terrain characteristics across Türkiye.

Mini-World and Project Scope

The mini-world of this project covers the geographical accessibility of educational facilities across Türkiye. It includes provinces, districts, settlement units, educational facilities, transportation networks, and terrain characteristics.

The system is designed to support a nationwide analysis framework. Depending on data availability, representative provinces and districts across Türkiye may be used for the practical implementation and demonstration of the database and spatial queries. The main objective is to identify areas where geographical and physical conditions create barriers to accessing educational facilities and to examine regional differences in educational accessibility.

The project focuses on the following spatial components:

Administrative boundaries (provinces and districts across Türkiye).

Settlement locations and spatial distribution.

Educational facilities and their geographical locations.

Road and transportation networks.

Terrain characteristics, including elevation and slope derived from the Height Model of Türkiye.

Spatial accessibility measurements and regional comparisons.

Data Sources and Nationwide Framework

The project is designed to use open and course-provided geospatial datasets. The Height Model of Türkiye (DEM) will be used to derive elevation and slope information. Additional datasets, including administrative boundaries, settlement locations, educational facility locations, and transportation networks, will be identified according to data availability.

The selected datasets will be organized in GeoPackage format and transferred to PostGIS for spatial data management and analysis. If nationwide data coverage is not available for all layers, representative provinces and districts will be used for the practical implementation.

Stakeholders (Actors)

Ministry of National Education (MEB): Uses spatial analysis results to evaluate the geographical distribution of educational facilities and support national education planning.

Provincial and District Directorates of National Education: Identify areas with limited geographical access to educational facilities and evaluate local accessibility conditions.

Local Governments and Transportation Authorities: Use spatial outputs to assess transportation-related barriers and support infrastructure planning.

GIS Analysts and Researchers: Manage spatial datasets, perform accessibility analyses, and investigate regional inequalities.

Students and Families: Represent the main beneficiaries of improved geographical accessibility to educational opportunities.

Legal and Ethical Considerations

Privacy and Personal Data Protection: No personally identifiable information, individual student records, or private residential addresses will be used. Analyses are conducted using geographical and aggregated data.

Data Licensing and Transparency: Open geospatial datasets are used in accordance with their respective licensing and attribution requirements. Artificial database records (at least 200 records) are clearly identified as synthetic data.

Equity and Non-Discrimination: Accessibility results are used to identify geographical inequalities and support fair educational planning, without stigmatizing disadvantaged regions or communities.

Responsible Interpretation: Geographical accessibility is not treated as the only indicator of educational quality; results are interpreted within the limitations of the available spatial data.

System Requirements

Functional Requirements

FR-01 (Spatial Data Management): Store administrative boundaries, settlement units, educational facilities, transportation networks, and terrain data in a unified Coordinate Reference System (CRS). Manage spatial datasets using GeoPackage and migrate them to PostGIS.

FR-02 (Educational Accessibility Analysis): Calculate geographical distances between settlements and educational facilities and identify areas with relatively limited access.

FR-03 (Transportation Network Analysis): Evaluate the accessibility of educational facilities using available road and transportation network data and investigate transportation-related spatial barriers.

FR-04 (Terrain Analysis): Examine elevation and slope characteristics from the Height Model of Türkiye to understand how physical geographical conditions affect accessibility.

FR-05 (Regional Comparison): Compare educational accessibility across provinces and districts and identify regional differences.

FR-06 (Querying and Analysis): Execute and report at least five spatial and attribute queries to support the defined use cases.

FR-07 (Stakeholder Outputs): Generate thematic maps, summary tables, and analytical outputs to support geographical and educational planning.

Non-Functional Requirements

NFR-01 (Data Integrity and Standards): Maintain database integrity and spatial data consistency by preventing invalid geometries, CRS mismatches, and missing mandatory attributes.

NFR-02 (Performance): Ensure efficient spatial query execution using appropriate spatial indexing and at least 200 synthetic database records.

NFR-03 (Reproducibility): Maintain database schemas, SQL queries, and project documentation in a structured and reproducible GitHub repository.

NFR-04 (Measurement Accuracy): Use appropriate projected coordinate reference systems and metric units for distance and spatial measurements.

NFR-05 (Data Reliability): Clearly document data sources, spatial coverage, and limitations to ensure that analytical results are interpreted correctly.

UN SDG 4 Targets

This project is particularly related to the following targets of UN Sustainable Development Goal 4:

Target 4.1: Ensuring that all girls and boys complete free, equitable, and quality primary and secondary education.

Target 4.5: Eliminating disparities in education and ensuring equal access to all levels of education for vulnerable and geographically disadvantaged groups.

Target 4.a: Building and upgrading education facilities that are child-, disability-, and gender-sensitive and provide safe, inclusive, and effective learning environments.

Target 4.5 is particularly central to this study because geographical barriers and regional differences directly contribute to inequalities in accessing educational opportunities across Türkiye.

Scope and Limitations

This project investigates the geographical accessibility of educational facilities rather than directly measuring academic performance, teaching quality, or educational outcomes. Accessibility is evaluated through spatial indicators such as geographical distance, transportation network characteristics, and terrain conditions. While the system is designed for a nationwide framework across Türkiye, practical database demonstration may utilize representative regional subsets alongside synthetic records.

Why GeoPackage Instead of Shapefile?

GeoPackage is selected as the primary spatial data format because it offers several advantages over the traditional Shapefile format:

It supports multiple spatial layers within a single self-contained file.

It avoids the traditional 2 GB Shapefile size limitation.

It stores spatial and attribute data together without needing multiple sidecar files (.shp, .shx, .dbf, .prj).

It supports different geometry types, longer attribute field names, and standardized Coordinate Reference Systems (CRS).

It is based on SQLite and is an open OGC standard, integrating seamlessly with PostGIS via DB Manager.

Project Repository

GitHub URL: https://github.com/azraaltay/gmt352-geospatial-project

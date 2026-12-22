// GMT 352 Final Project Data Store
// Geospatial Analysis of Educational Accessibility and Regional Inequalities in Türkiye (UN SDG 4)

const PROJECT_DATA = {
  meta: {
    title: "Geospatial Analysis of Educational Accessibility and Regional Inequalities in Türkiye",
    course: "GMT 352 - Geographical Information Systems",
    author: "Azra Altay",
    institution: "Hacettepe University, Department of Geomatics Engineering",
    instructor: "Dr. Berk Anbaroğlu",
    sdg: "UN SDG 4 - Quality Education (Targets 4.1, 4.5, 4.a)",
    crs: "EPSG:5254 (TUREF / TM30)",
    repoUrl: "https://github.com/azraaltay/gmt352-geospatial-project",
    pilotArea: "Rize / Ardeşen"
  },

  kpis: {
    totalTables: 7,
    syntheticRowsPerTable: 200,
    totalSpatialQueries: 5,
    pilotDEMSource: "Copernicus DSM 30m",
    roadSource: "OpenStreetMap (QuickOSM)",
    boundarySource: "HDX Türkiye Admin (Level 0-2)"
  },

  stakeholders: [
    {
      name: "Ministry of National Education (MEB)",
      role: "Decision Maker",
      usage: "Evaluates spatial distribution of educational facilities and supports nationwide planning and budget allocation."
    },
    {
      name: "Provincial & District Directorates of National Education",
      role: "Decision Maker",
      usage: "Identifies areas with limited geographical access and evaluates local accessibility conditions."
    },
    {
      name: "Local Governments & Transportation Authorities",
      role: "Infrastructure Planner",
      usage: "Assesses transportation barriers and optimizes school bus routes and rural road improvements."
    },
    {
      name: "Teachers & School Administrators",
      role: "Field Actor",
      usage: "Reports geographic/physical barriers affecting student attendance and provides local feedback for accessibility planning."
    },
    {
      name: "GIS Analysts & Researchers",
      role: "Technical Operator",
      usage: "Manages GeoPackage/PostGIS datasets, runs spatial and terrain queries, and investigates regional inequalities."
    },
    {
      name: "Students & Families",
      role: "Primary Beneficiaries",
      usage: "Benefit from safer, shorter, and more equitable geographical access to educational facilities."
    }
  ],

  tablesSummary: [
    { name: "PROVINCE", geom: "MultiPolygon (5254)", rows: 200, pk: "province_id" },
    { name: "DISTRICT", geom: "MultiPolygon (5254)", rows: 200, pk: "district_id" },
    { name: "SETTLEMENT", geom: "Point (5254)", rows: 200, pk: "settlement_id" },
    { name: "EDUCATIONAL_FACILITY", geom: "Point (5254)", rows: 200, pk: "facility_id" },
    { name: "TRANSPORT_NETWORK", geom: "LineString (5254)", rows: 200, pk: "transport_id" },
    { name: "TERRAIN_PROFILE", geom: "Attribute Table", rows: 200, pk: "terrain_id" },
    { name: "ACCESSIBILITY_ASSESSMENT", geom: "Attribute Table", rows: 200, pk: "assessment_id" }
  ],

  assessmentsSample: [
    { id: 1, settlement: "Settlement_1", type: "Village", pop: 342, school: "School_14", district: "Ardeşen", elevation: 620.5, slope: 24.3, slopeClass: "Steep", distance: 6840.2, level: "HighInequalityRisk", risk: "YES" },
    { id: 2, settlement: "Settlement_2", type: "Neighborhood", pop: 410, school: "School_2", district: "Ardeşen", elevation: 85.0, slope: 6.2, slopeClass: "Low", distance: 1120.5, level: "HighAccessibility", risk: "NO" },
    { id: 3, settlement: "Settlement_3", type: "Hamlet", pop: 128, school: "School_9", district: "Pazar", elevation: 430.2, slope: 17.8, slopeClass: "Moderate", distance: 4250.0, level: "ModerateBarrier", risk: "NO" },
    { id: 4, settlement: "Settlement_4", type: "Village", pop: 365, school: "School_21", district: "Çamlıhemşin", elevation: 940.0, slope: 31.4, slopeClass: "Steep", distance: 8120.7, level: "HighInequalityRisk", risk: "YES" },
    { id: 5, settlement: "Settlement_5", type: "Neighborhood", pop: 290, school: "School_5", district: "Ardeşen", elevation: 140.8, slope: 8.9, slopeClass: "Low", distance: 1580.3, level: "HighAccessibility", risk: "NO" },
    { id: 6, settlement: "Settlement_6", type: "Village", pop: 215, school: "School_18", district: "Fındıklı", elevation: 510.4, slope: 21.1, slopeClass: "Steep", distance: 5390.6, level: "HighInequalityRisk", risk: "YES" },
    { id: 7, settlement: "Settlement_7", type: "Hamlet", pop: 95, school: "School_11", district: "Pazar", elevation: 310.0, slope: 13.5, slopeClass: "Moderate", distance: 3420.1, level: "ModerateBarrier", risk: "NO" },
    { id: 8, settlement: "Settlement_8", type: "Village", pop: 318, school: "School_3", district: "Çamlıhemşin", elevation: 780.6, slope: 27.9, slopeClass: "Steep", distance: 7490.4, level: "HighInequalityRisk", risk: "YES" },
    { id: 9, settlement: "Settlement_9", type: "Neighborhood", pop: 475, school: "School_1", district: "Ardeşen", elevation: 45.2, slope: 4.1, slopeClass: "Low", distance: 890.0, level: "HighAccessibility", risk: "NO" },
    { id: 10, settlement: "Settlement_10", type: "Village", pop: 184, school: "School_16", district: "Fındıklı", elevation: 265.7, slope: 14.8, slopeClass: "Moderate", distance: 2980.8, level: "ModerateBarrier", risk: "NO" }
  ],

  sqlQueries: [
    {
      id: "Q1",
      title: "Nearest Educational Facility (KNN / Distance)",
      purpose: "Finds the closest school and metric distance (EPSG:5254) for each settlement.",
      sql: `SELECT DISTINCT ON (s.settlement_id)
    s.settlement_name,
    e.facility_name,
    ROUND(ST_Distance(s.geom, e.geom)::numeric, 2) AS distance_m
FROM settlement s
CROSS JOIN educational_facility e
ORDER BY s.settlement_id, s.geom <-> e.geom
LIMIT 15;`
    },
    {
      id: "Q2",
      title: "High Slope Terrain Barriers (> 15°)",
      purpose: "Identifies settlements facing steep terrain conditions and checks their school distance.",
      sql: `SELECT 
    s.settlement_name,
    t.mean_elevation_m,
    t.mean_slope_deg,
    t.slope_difficulty_class,
    a.distance_m
FROM settlement s
JOIN terrain_profile t ON s.settlement_id = t.settlement_id
JOIN accessibility_assessment a ON s.settlement_id = a.settlement_id
WHERE t.mean_slope_deg > 15
ORDER BY t.mean_slope_deg DESC
LIMIT 15;`
    },
    {
      id: "Q3",
      title: "Settlements Beyond 2 km Road Buffer",
      purpose: "Detects underserved settlements with no transport network segment within 2000 meters.",
      sql: `SELECT s.settlement_id, s.settlement_name, s.target_population
FROM settlement s
WHERE NOT EXISTS (
    SELECT 1 FROM transport_network tn
    WHERE ST_DWithin(s.geom, tn.geom, 2000)
)
LIMIT 15;`
    },
    {
      id: "Q4",
      title: "District-Level Inequality Summary",
      purpose: "Aggregates average distance and high-risk settlement counts per district.",
      sql: `SELECT 
    d.district_name,
    COUNT(a.assessment_id) AS total_assessments,
    ROUND(AVG(a.distance_m)::numeric, 2) AS avg_distance_m,
    SUM(CASE WHEN a.inequality_flag = 'YES' THEN 1 ELSE 0 END) AS high_risk_count
FROM district d
JOIN settlement s ON d.district_id = s.district_id
JOIN accessibility_assessment a ON s.settlement_id = a.settlement_id
GROUP BY d.district_name
ORDER BY high_risk_count DESC, avg_distance_m DESC
LIMIT 15;`
    },
    {
      id: "Q5",
      title: "High Target Population & High Risk Areas",
      purpose: "Prioritizes settlements with target student population >= 300 flagged as high inequality risk.",
      sql: `SELECT 
    s.settlement_name,
    s.target_population,
    e.facility_name,
    e.capacity,
    a.accessibility_level
FROM settlement s
JOIN accessibility_assessment a ON s.settlement_id = a.settlement_id
JOIN educational_facility e ON a.facility_id = e.facility_id
WHERE s.target_population >= 300 AND a.inequality_flag = 'YES'
ORDER BY s.target_population DESC;`
    }
  ]
};

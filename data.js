// Education access dashboard data for Rize.
// Rize MEM pages displayed 312 institutions and 55,874 students when researched, so no Artvin
// fallback records are needed for this 200-school sample. The 13 named MEB schools below are real
// school names. Their enrollment/terrain/risk values, all additional school names, and generated
// point coordinates are estimated/synthesized for demonstration and must not be used as official data.
// Every resulting school object sets isEstimated=true because at least one required attribute is estimated.
const officialReference = { province: "Rize", institutions: 312, students: 55874, source: "https://rize.meb.gov.tr/" };

const namedSchoolRecords = [
  { name: "Cumhuriyet İlkokulu", district: "Ardeşen", type: "Primary", students: 420, lat: 41.1912, lng: 40.9888, elevation: 18, slope: 3, riskLevel: "Low", source: "https://ardesencumhuriyetilkokulu.meb.k12.tr/" },
  { name: "Türk Telekom Kanuni Anadolu Lisesi", district: "Ardeşen", type: "High School", students: 610, lat: 41.1882, lng: 40.9854, elevation: 32, slope: 6, riskLevel: "Low", source: "https://ardesenkanunial.meb.k12.tr/" },
  { name: "Ardeşen Piri Reis Denizcilik Mesleki ve Teknik Anadolu Lisesi", district: "Ardeşen", type: "High School", students: 390, lat: 41.1819, lng: 40.9785, elevation: 24, slope: 8, riskLevel: "Low", source: "https://ardesendenizcilik.meb.k12.tr/" },
  { name: "Ardeşen Anadolu İmam Hatip Lisesi", district: "Ardeşen", type: "High School", students: 360, lat: 41.18169, lng: 40.96790, elevation: 68, slope: 12, riskLevel: "Moderate", source: "https://ardesenihl.meb.k12.tr/tema/iletisim.php" },
  { name: "Atatürk Anadolu Lisesi", district: "Pazar", type: "High School", students: 540, lat: 41.1781, lng: 40.8872, elevation: 22, slope: 4, riskLevel: "Low", source: "https://pazaraal.meb.k12.tr/" },
  { name: "Necat Sağbaş Anadolu Lisesi", district: "Pazar", type: "High School", students: 470, lat: 41.18269, lng: 40.94912, elevation: 74, slope: 11, riskLevel: "Moderate", source: "https://pazaranl.meb.k12.tr/tema/iletisim.php" },
  { name: "Fındıklı İlkokulu", district: "Fındıklı", type: "Primary", students: 310, lat: 41.2714, lng: 41.1418, elevation: 16, slope: 3, riskLevel: "Low", source: "https://findikliilkokulu.meb.k12.tr/" },
  { name: "Şehit Cavit Köroğlu Anadolu Lisesi", district: "Fındıklı", type: "High School", students: 405, lat: 41.2688, lng: 41.1385, elevation: 29, slope: 8, riskLevel: "Low", source: "https://sehitcavit.meb.k12.tr/" },
  { name: "Fındıklı 15 Temmuz Şehitleri Mesleki ve Teknik Anadolu Lisesi", district: "Fındıklı", type: "High School", students: 280, lat: 41.2649, lng: 41.1312, elevation: 45, slope: 14, riskLevel: "Moderate", source: "https://findikli15temmuz.meb.k12.tr/" },
  { name: "Çamlıhemşin Çok Programlı Anadolu Lisesi", district: "Çamlıhemşin", type: "High School", students: 190, lat: 41.0475, lng: 41.0031, elevation: 340, slope: 19, riskLevel: "Moderate", source: "https://camlihemsinlise.meb.k12.tr/" },
  { name: "Dikkaya İlkokulu", district: "Çamlıhemşin", type: "Primary", students: 95, lat: 41.0181, lng: 40.9446, elevation: 520, slope: 25, riskLevel: "High", source: "https://dikkayaio.meb.k12.tr/" },
  { name: "Rize Anadolu Lisesi", district: "Merkez", type: "High School", students: 720, lat: 41.04561, lng: 40.58404, elevation: 12, slope: 2, riskLevel: "Low", source: "https://rizeanadolulisesi.meb.k12.tr/tema/iletisim.php" },
  { name: "İstiklal İlkokulu", district: "Merkez", type: "Primary", students: 510, lat: 41.02355, lng: 40.52326, elevation: 28, slope: 5, riskLevel: "Low", source: "https://rizeistiklalilkokulu.meb.k12.tr/tema/iletisim.php" }
];

// Counts across the 12 requested Rize districts sum to exactly 200.
// Districts cover the coastal towns and inland/highland school areas; generated coordinate offsets
// stay within plausible district extents, but are approximate rather than surveyed school locations.
const districtPlans = [
  { district: "Merkez", count: 46, lat: 41.0255, lng: 40.5175, latSpan: 0.045, lngSpan: 0.075, elevationBase: 8, elevationSpan: 180, localities: ["Gündoğdu", "Salarha", "Hamidiye", "Pehlivantaşı", "Çorapçılar", "Taşlıdere", "Müftü", "Reşadiye", "Eminettin", "Bağdatlı", "Fener", "Portakallık", "Engindere", "Bozkale", "Veliköy", "Derebaşı"] },
  { district: "Çayeli", count: 22, lat: 41.0875, lng: 40.7315, latSpan: 0.04, lngSpan: 0.075, elevationBase: 12, elevationSpan: 420, localities: ["Büyükköy", "Madenli", "Kaptanpaşa", "Eskipazar", "Yenipazar", "Sarısu", "Limanköy", "Çataklıhoca", "Yalı", "Aşıklar"] },
  { district: "Ardeşen", count: 20, lat: 41.191, lng: 40.988, latSpan: 0.045, lngSpan: 0.065, elevationBase: 10, elevationSpan: 520, localities: ["Tunca", "Işıklı", "Fırtına", "Seslikaya", "Yavuz", "Yeniköy", "Duygulu", "Bayırcık", "Akkaya"] },
  { district: "Pazar", count: 17, lat: 41.179, lng: 40.887, latSpan: 0.035, lngSpan: 0.06, elevationBase: 8, elevationSpan: 360, localities: ["Kirazlık", "Ocak", "Dernek", "Hamidiye", "Soğuksu", "Zafer", "Yücehisar"] },
  { district: "Fındıklı", count: 13, lat: 41.270, lng: 41.140, latSpan: 0.03, lngSpan: 0.045, elevationBase: 8, elevationSpan: 300, localities: ["Çağlayan", "Arılı", "Sahil", "Liman", "Aksu"] },
  { district: "Güneysu", count: 20, lat: 40.979, lng: 40.612, latSpan: 0.04, lngSpan: 0.06, elevationBase: 80, elevationSpan: 760, localities: ["Kıbledağı", "Handüzü", "Başköy", "Ulucami", "Yeşilköy", "Adacami", "Ballıdere", "Çamlıca", "Ortaköy"] },
  { district: "Çamlıhemşin", count: 12, lat: 41.047, lng: 40.998, latSpan: 0.065, lngSpan: 0.08, elevationBase: 120, elevationSpan: 1150, localities: ["Şenyuva", "Zilkale", "Ayder", "Topluca", "Ortanköy", "Behice", "Çinçiva", "Meydanköy"] },
  { district: "İkizdere", count: 12, lat: 40.778, lng: 40.560, latSpan: 0.075, lngSpan: 0.09, elevationBase: 180, elevationSpan: 1450, localities: ["Güneyce", "Şimşirli", "Anzer", "Cimil", "Ovit", "Çağrankaya", "Ilıcaköy", "Dereköy"] },
  { district: "Kalkandere", count: 12, lat: 40.929, lng: 40.445, latSpan: 0.035, lngSpan: 0.055, elevationBase: 100, elevationSpan: 700, localities: ["Yolbaşı", "Esendere", "Çağlayan", "Hüseyinhoca", "Dilsizdağı", "Soğuksu", "Geçitli", "Çayırlı"] },
  { district: "Derepazarı", count: 10, lat: 41.025, lng: 40.425, latSpan: 0.02, lngSpan: 0.035, elevationBase: 5, elevationSpan: 180, localities: ["Eriklimanı", "Çalışkanlar", "Sarıyer", "Çukurlu", "Maltepe", "Sandıktaş", "Subaşı"] },
  { district: "İyidere", count: 10, lat: 41.005, lng: 40.365, latSpan: 0.025, lngSpan: 0.04, elevationBase: 5, elevationSpan: 230, localities: ["Sarayköy", "Yalıköy", "Fethiye", "Çiftlik", "Saray", "Hazar", "Kalecik"] },
  { district: "Hemşin", count: 6, lat: 41.052, lng: 40.903, latSpan: 0.035, lngSpan: 0.045, elevationBase: 240, elevationSpan: 900, localities: ["Mutlu", "Yaltkaya", "Kantarlı", "Akyamaç", "Yeniköy"] }
];

const typeSuffix = { Primary: "İlkokulu", Secondary: "Ortaokulu", "High School": "Anadolu Lisesi" };
const typeStudentRanges = { Primary: [90, 520], Secondary: [70, 430], "High School": [110, 680] };
const districtPlanByName = new Map(districtPlans.map(plan => [plan.district, plan]));
function stableHash(value) {
  return [...value].reduce((hash, character) => (hash * 31 + character.charCodeAt(0)) >>> 0, 7);
}
function classifySlope(slope) {
  if (slope < 10) return "Low";
  if (slope <= 20) return "Moderate";
  return "Steep";
}
function makeSchool(record, id, coordinateSeed = record.name, typeIndex = 0) {
  const plan = districtPlanByName.get(record.district);
  const hash = stableHash(`${coordinateSeed}-${record.type}-${id}`);
  const lat = record.lat ?? plan.lat + (((hash % 10000) / 9999) - 0.5) * plan.latSpan + (typeIndex - 1) * 0.0012;
  const lng = record.lng ?? plan.lng + ((((hash >>> 8) % 10000) / 9999) - 0.5) * plan.lngSpan + (typeIndex - 1) * 0.0012;
  const elevation = record.elevation ?? plan.elevationBase + (hash % plan.elevationSpan);
  const slope = record.slope ?? 2 + ((hash >>> 5) % 32);
  const [minimumStudents, studentRange] = typeStudentRanges[record.type];
  const riskLevel = record.riskLevel ?? (slope > 20 ? "High" : slope >= 10 ? "Moderate" : "Low");
  return {
    id,
    name: record.name,
    province: "Rize",
    district: record.district,
    type: record.type,
    lat: Number(lat.toFixed(5)),
    lng: Number(lng.toFixed(5)),
    students: record.students ?? minimumStudents + ((hash >>> 11) % studentRange),
    elevation,
    slope,
    slopeClass: classifySlope(slope),
    riskLevel,
    isEstimated: true,
    ...(record.source ? { source: record.source } : {})
  };
}

const schools = namedSchoolRecords.map((record, index) => makeSchool(record, index + 1));
let nextSchoolId = schools.length + 1;
for (const plan of districtPlans) {
  const namedCount = schools.filter(school => school.district === plan.district).length;
  const remaining = plan.count - namedCount;
  for (let index = 0; index < remaining; index += 1) {
    const localityIndex = Math.floor(index / 3) % plan.localities.length;
    const typeIndex = index % 3;
    const type = ["Primary", "Secondary", "High School"][typeIndex];
    const locality = plan.localities[localityIndex];
    schools.push(makeSchool({ name: `${locality} ${typeSuffix[type]}`, district: plan.district, type }, nextSchoolId++, locality, typeIndex));
  }
}

const PROJECT_DATA = {
  officialReference,
  schools,
  districts: districtPlans.map(({ district, count }) => ({ name: district, sampleSchools: count }))
};

const allowedTypes = new Set(["Primary", "Secondary", "High School"]);
const allowedSlopeClasses = new Set(["Low", "Moderate", "Steep"]);
const allowedRiskLevels = new Set(["Low", "Moderate", "High"]);
if (schools.length !== 200 || schools.some((school, index) =>
  school.id !== index + 1 ||
  !["Rize", "Artvin"].includes(school.province) ||
  typeof school.name !== "string" ||
  ![school.lat, school.lng, school.students, school.elevation, school.slope].every(Number.isFinite) ||
  school.students < 0 ||
  !allowedTypes.has(school.type) ||
  !allowedSlopeClasses.has(school.slopeClass) ||
  !allowedRiskLevels.has(school.riskLevel) ||
  school.isEstimated !== true
)) {
  throw new Error("Rize school dataset must contain 200 sequential, schema-valid records.");
}

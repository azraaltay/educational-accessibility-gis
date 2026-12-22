// Rize education access dashboard data.
// Province totals below reflect figures displayed on Rize Provincial MEM pages at research time.
// School names link to official MEB K12 pages. Sample per-school enrollment, terrain, and risk are
// synthesized estimates for a UI prototype; they are not official school-level statistics.
// Coordinates are approximate: MEB map pins are cited where available; all others are district-area
// placements intended for visualization and must not be used for navigation or field analysis.
const PROJECT_DATA = {
  provinceTotals: { schools: 312, students: 55874, source: "https://rize.meb.gov.tr/" },
  districts: [
    { name: "Ardeşen", schools: 35, students: 8387, source: "https://ardesen.meb.gov.tr/" },
    { name: "Pazar", schools: 36, students: 5258, source: "https://pazar53.meb.gov.tr/" },
    { name: "Çamlıhemşin", schools: 12, students: 587, source: "https://camlihemsin.meb.gov.tr/" },
    // RİSTA lists differ in coverage from the individual district MEM pages; not summed into province totals.
    { name: "Fındıklı", schools: 4, students: 425, source: "https://rize.meb.gov.tr/rista/ilce-okul-istatistikleri.asp", coverageNote: "RİSTA displayed figure; coverage differs" },
    { name: "Merkez", schools: 20, students: 4840, source: "https://rize.meb.gov.tr/rista/ilce-okul-istatistikleri.asp", coverageNote: "RİSTA displayed figure; coverage differs" }
  ],
  schools: [
    { id: "ardesen-cumhuriyet", name: "Cumhuriyet İlkokulu", district: "Ardeşen", level: "primary", students: 420, lat: 41.1912, lon: 40.9888, locationQuality: "approximate", elevation: 18, slope: 3, risk: "low", source: "https://ardesencumhuriyetilkokulu.meb.k12.tr/" },
    { id: "ardesen-kanuni", name: "Türk Telekom Kanuni Anadolu Lisesi", district: "Ardeşen", level: "secondary", students: 610, lat: 41.1882, lon: 40.9854, locationQuality: "approximate", elevation: 32, slope: 6, risk: "low", source: "https://ardesenkanunial.meb.k12.tr/" },
    { id: "ardesen-pirireis", name: "Ardeşen Piri Reis Denizcilik MTAL", district: "Ardeşen", level: "vocational", students: 390, lat: 41.1819, lon: 40.9785, locationQuality: "approximate", elevation: 24, slope: 8, risk: "moderate", source: "https://ardesendenizcilik.meb.k12.tr/" },
    { id: "ardesen-imamhatip", name: "Ardeşen Anadolu İmam Hatip Lisesi", district: "Ardeşen", level: "secondary", students: 360, lat: 41.18169, lon: 40.96790, locationQuality: "MEB map pin", elevation: 68, slope: 12, risk: "moderate", source: "https://ardesenihl.meb.k12.tr/tema/iletisim.php" },
    { id: "pazar-anaokulu", name: "Pazar Anaokulu", district: "Pazar", level: "preschool", students: 115, lat: 41.1794, lon: 40.8867, locationQuality: "approximate", elevation: 9, slope: 2, risk: "low", source: "https://pazaranaokulu.meb.k12.tr/" },
    { id: "pazar-ataturk", name: "Atatürk Anadolu Lisesi", district: "Pazar", level: "secondary", students: 540, lat: 41.1781, lon: 40.8872, locationQuality: "approximate", elevation: 22, slope: 4, risk: "low", source: "https://pazaraal.meb.k12.tr/" },
    { id: "pazar-necat", name: "Necat Sağbaş Anadolu Lisesi", district: "Pazar", level: "secondary", students: 470, lat: 41.18269, lon: 40.94912, locationQuality: "MEB map pin", elevation: 74, slope: 11, risk: "moderate", source: "https://pazaranl.meb.k12.tr/tema/iletisim.php" },
    { id: "findikli-primary", name: "Fındıklı İlkokulu", district: "Fındıklı", level: "primary", students: 310, lat: 41.2714, lon: 41.1418, locationQuality: "approximate", elevation: 16, slope: 3, risk: "low", source: "https://findikliilkokulu.meb.k12.tr/" },
    { id: "findikli-cavit", name: "Şehit Cavit Köroğlu Anadolu Lisesi", district: "Fındıklı", level: "secondary", students: 405, lat: 41.2688, lon: 41.1385, locationQuality: "approximate", elevation: 29, slope: 8, risk: "moderate", source: "https://sehitcavit.meb.k12.tr/" },
    { id: "findikli-mtal", name: "Fındıklı 15 Temmuz Şehitleri MTAL", district: "Fındıklı", level: "vocational", students: 280, lat: 41.2649, lon: 41.1312, locationQuality: "approximate", elevation: 45, slope: 14, risk: "high", source: "https://findikli15temmuz.meb.k12.tr/" },
    { id: "camlihemsin-multi", name: "Çamlıhemşin Çok Programlı Anadolu Lisesi", district: "Çamlıhemşin", level: "secondary", students: 190, lat: 41.0475, lon: 41.0031, locationQuality: "approximate", elevation: 340, slope: 19, risk: "high", source: "https://camlihemsinlise.meb.k12.tr/" },
    { id: "camlihemsin-dikkaya", name: "Dikkaya İlkokulu", district: "Çamlıhemşin", level: "primary", students: 95, lat: 41.0181, lon: 40.9446, locationQuality: "approximate", elevation: 520, slope: 25, risk: "high", source: "https://dikkayaio.meb.k12.tr/" },
    { id: "merkez-anadolu", name: "Rize Anadolu Lisesi", district: "Merkez", level: "secondary", students: 720, lat: 41.04561, lon: 40.58404, locationQuality: "MEB map pin", elevation: 12, slope: 2, risk: "low", source: "https://rizeanadolulisesi.meb.k12.tr/tema/iletisim.php" },
    { id: "merkez-istiklal", name: "İstiklal İlkokulu", district: "Merkez", level: "primary", students: 510, lat: 41.02355, lon: 40.52326, locationQuality: "MEB map pin", elevation: 28, slope: 5, risk: "moderate", source: "https://rizeistiklalilkokulu.meb.k12.tr/tema/iletisim.php" }
  ]
};

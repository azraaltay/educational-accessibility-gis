const I18N = {
  en: {
    authEyebrow: "RIZE • EDUCATION ACCESS", authTitle: "Welcome to the Rize school access dashboard", authIntro: "Sign in to explore school locations and accessibility information.", teacher: "Teacher", studentParent: "Student / Parent", login: "Log in", register: "Create account", email: "Email address", password: "Password", teacherHint: "Demo teacher: teacher@rize.edu.tr / demo123", accountType: "I am a", student: "Student", parent: "Parent", schoolName: "School name", schoolPlaceholder: "Your school", nationalId: "Turkish ID number (11 digits)", phone: "Phone number", privacyHint: "Demo only: account details are stored in this browser and are not sent to a server.", brandTitle: "Rize Education Access", brandCaption: "Geospatial school access explorer", logout: "Log out", overviewEyebrow: "PROVINCE-WIDE SNAPSHOT", pageTitle: "Education access across Rize", pageIntro: "Explore school locations, district context, and estimated terrain-related access barriers.", dataLabel: "Rize province data", overviewTab: "Overview", mapTab: "Live map", schoolsTab: "Schools & access", sourcesTab: "Sources & method", chartEyebrow: "SCHOOL SAMPLE", riskChartTitle: "Accessibility risk profile", districtChartTitle: "Schools by district (sample)", dataNoteTitle: "How to read these figures", dataNote: "Province-level school and student totals are the figures currently displayed by Rize Provincial Directorate of National Education. Map pins are a curated sample of named schools; per-school enrollment, coordinates without a published pin, terrain and risk values are estimates for demonstration—not official school statistics.", mapEyebrow: "EXPLORE THE PROVINCE", mapTitle: "Schools and estimated access risk", routeButton: "Find my location & route", lowRisk: "Low risk", moderateRisk: "Moderate barrier", highRisk: "High inequality risk", mapHint: "Choose a school marker to see its details and select a destination for a route.", schoolEyebrow: "CURATED SCHOOL SAMPLE", schoolTableTitle: "School access overview", searchPlaceholder: "Search school or district…", allRiskOptions: "All risk levels", schoolHeader: "School", districtHeader: "District", levelHeader: "Level", studentsHeader: "Est. students", elevationHeader: "Elevation", slopeHeader: "Slope", riskHeader: "Access status", sourceEyebrow: "TRANSPARENCY", sourcesTitle: "Sources & data quality", provinceTotalsLabel: "Province totals:", districtTotalsLabel: "District totals:", schoolNameLabel: "School names:", coordinatesLabel: "Coordinates:", estimatesLabel: "Estimates:", methodEyebrow: "MAP & METHODS", methodTitle: "Map layers and limitations", streetLabel: "Street map:", satelliteLabel: "Satellite:", routeLabel: "Route:", locationLabel: "Location:", authDataLabel: "Demo accounts:", provinceTotalsDetail: "displayed total: 312 institutions and 55,874 students.", districtSourcesDetail: "and Rize RİSTA district statistics. Reporting coverage differs between pages.", schoolNamesDetail: "Official Ministry of National Education school websites (MEB K12); school links are embedded in the sample records.", coordinatesDetail: "MEB map pins where available; remaining point locations are approximate district/school-area placements, not surveyed coordinates.", estimatesDetail: "Individual student counts, elevation, slope and accessibility-risk classes are synthesized for this prototype. Do not interpret them as official school performance or audited access scores.", streetDetail: "OpenStreetMap contributors.", satelliteDetail: "Esri World Imagery.", routeDetail: "Straight-line distance only; it is not a road-network route or travel-time estimate.", locationDetail: "Browser geolocation requires permission and a secure context; fallback is central Rize.", authDataDetail: "Stored locally in this browser only. This prototype does not provide production authentication or secure password storage.", totalSchools: "Schools in province", totalStudents: "Students in province", highRiskSchools: "High-risk sample schools", sampleCoverage: "Named schools on map", officialDisplay: "Officially displayed total", estimatedFromSample: "Estimated from map sample", schoolPins: "Curated school sample", primary: "Primary", secondary: "Secondary", vocational: "Vocational", preschool: "Preschool", noResults: "No matching schools found.", popupStudents: "Estimated students", popupRisk: "Access risk", popupTerrain: "Terrain", popupSlope: "Slope", popupElevation: "Elevation", popupSource: "MEB school page", loginSuccess: "Signed in successfully.", registerSuccess: "Account created. You are now signed in.", invalidCredentials: "Email or password is incorrect for the selected account type.", teacherOnly: "Teachers can sign in only. Use the demo teacher account or a provisioned account.", accountExists: "An account with this email already exists.", registerOnlyCommunity: "Registration is available for students and parents only.", invalidId: "Enter an 11-digit Turkish ID number.", invalidPhone: "Enter a valid phone number.", invalidEmail: "Enter a valid email address.", routeNeedsSchool: "Select a school first to show a route.", locating: "Finding your location…", locationDenied: "Location unavailable or permission denied. Using central Rize as the starting point.", routeDistance: "Approximate straight-line distance to {school}: {distance} km.", mapStreet: "Street map", mapSatellite: "Satellite imagery", locationStart: "Your location", roleStudent: "Student", roleParent: "Parent", loggedInAs: "Signed in as", accountLabel: "Account", noSchool: "Select a school…"
  },
  tr: {
    authEyebrow: "RİZE • EĞİTİME ERİŞİM", authTitle: "Rize okul erişim panosuna hoş geldiniz", authIntro: "Okul konumlarını ve erişilebilirlik bilgilerini incelemek için giriş yapın.", teacher: "Öğretmen", studentParent: "Öğrenci / Veli", login: "Giriş yap", register: "Hesap oluştur", email: "E-posta adresi", password: "Şifre", teacherHint: "Demo öğretmen: teacher@rize.edu.tr / demo123", accountType: "Ben bir", student: "Öğrenci", parent: "Veli", schoolName: "Okul ismi", schoolPlaceholder: "Okulunuz", nationalId: "T.C. kimlik numarası (11 hane)", phone: "Telefon numarası", privacyHint: "Yalnızca demo: hesap bilgileri bu tarayıcıda saklanır ve sunucuya gönderilmez.", brandTitle: "Rize Eğitim Erişimi", brandCaption: "Coğrafi okul erişim gezgini", logout: "Çıkış yap", overviewEyebrow: "İL GENELİ ÖZET", pageTitle: "Rize genelinde eğitime erişim", pageIntro: "Okul konumlarını, ilçe bağlamını ve tahmini arazi kaynaklı erişim engellerini inceleyin.", dataLabel: "Rize il verileri", overviewTab: "Genel Bakış", mapTab: "Canlı Harita", schoolsTab: "Okullar ve Erişim", sourcesTab: "Kaynaklar ve Yöntem", chartEyebrow: "OKUL ÖRNEKLEMİ", riskChartTitle: "Erişilebilirlik risk profili", districtChartTitle: "İlçelere göre okullar (örneklem)", dataNoteTitle: "Bu veriler nasıl okunmalı?", dataNote: "İl genelindeki okul ve öğrenci toplamları, Rize İl Millî Eğitim Müdürlüğü tarafından şu anda gösterilen değerlerdir. Harita işaretleri seçilmiş okullardan oluşan bir örneklemdir; okul bazlı öğrenci sayıları, yayımlanmış işareti olmayan koordinatlar, arazi ve risk değerleri gösterim amacıyla tahmin edilmiştir; resmî okul istatistikleri değildir.", mapEyebrow: "İLİ KEŞFEDİN", mapTitle: "Okullar ve tahmini erişim riski", routeButton: "Konumumu bul ve rota göster", lowRisk: "Düşük risk", moderateRisk: "Orta düzey engel", highRisk: "Yüksek eşitsizlik riski", mapHint: "Detayları görmek için bir okul işaretçisi seçin; rota için hedef okul belirleyin.", schoolEyebrow: "SEÇİLMİŞ OKUL ÖRNEKLEMİ", schoolTableTitle: "Okul erişim özeti", searchPlaceholder: "Okul veya ilçe ara…", allRiskOptions: "Tüm risk düzeyleri", schoolHeader: "Okul", districtHeader: "İlçe", levelHeader: "Kademe", studentsHeader: "Tahmini öğrenci", elevationHeader: "Yükseklik", slopeHeader: "Eğim", riskHeader: "Erişim durumu", sourceEyebrow: "ŞEFFAFLIK", sourcesTitle: "Kaynaklar ve veri kalitesi", provinceTotalsLabel: "İl toplamları:", districtTotalsLabel: "İlçe toplamları:", schoolNameLabel: "Okul adları:", coordinatesLabel: "Koordinatlar:", estimatesLabel: "Tahminler:", methodEyebrow: "HARİTA VE YÖNTEM", methodTitle: "Harita katmanları ve sınırlılıklar", streetLabel: "Sokak haritası:", satelliteLabel: "Uydu:", routeLabel: "Rota:", locationLabel: "Konum:", authDataLabel: "Demo hesapları:", provinceTotalsDetail: "gösterilen toplam: 312 kurum ve 55.874 öğrenci.", districtSourcesDetail: "ve Rize RİSTA ilçe istatistikleri. Sayfaların kapsamları farklıdır.", schoolNamesDetail: "Millî Eğitim Bakanlığının resmî okul siteleri (MEB K12); okul bağlantıları örnek kayıtlarında yer alır.", coordinatesDetail: "Mevcut olduğunda MEB harita işaretleri kullanılmıştır; diğer noktalar ölçülmüş koordinatlar değil, yaklaşık ilçe/okul çevresi konumlarıdır.", estimatesDetail: "Okul bazlı öğrenci sayıları, yükseklik, eğim ve erişim riski sınıfları bu prototip için tahmin edilmiştir. Resmî okul performansı veya denetlenmiş erişim puanı olarak yorumlanmamalıdır.", streetDetail: "OpenStreetMap katkıcıları.", satelliteDetail: "Esri World Imagery.", routeDetail: "Yalnızca kuş uçuşu mesafedir; yol ağı rotası veya seyahat süresi tahmini değildir.", locationDetail: "Tarayıcı konumu izin ve güvenli bağlantı gerektirir; izin verilmezse Rize merkez kullanılır.", authDataDetail: "Yalnızca bu tarayıcıda saklanır. Prototip, üretim ortamına uygun kimlik doğrulama veya güvenli parola saklama sağlamaz.", totalSchools: "İldeki okul sayısı", totalStudents: "İldeki öğrenci sayısı", highRiskSchools: "Yüksek riskli örnek okul", sampleCoverage: "Haritadaki okul", officialDisplay: "Resmî olarak gösterilen toplam", estimatedFromSample: "Harita örnekleminden tahmin", schoolPins: "Seçilmiş okul örneklemi", primary: "İlkokul", secondary: "Ortaöğretim", vocational: "Mesleki", preschool: "Okul öncesi", noResults: "Eşleşen okul bulunamadı.", popupStudents: "Tahmini öğrenci", popupRisk: "Erişim riski", popupTerrain: "Arazi", popupSlope: "Eğim", popupElevation: "Yükseklik", popupSource: "MEB okul sayfası", loginSuccess: "Giriş başarılı.", registerSuccess: "Hesap oluşturuldu. Giriş yapıldı.", invalidCredentials: "Seçilen hesap türü için e-posta veya şifre hatalı.", teacherOnly: "Öğretmenler yalnızca giriş yapabilir. Demo veya tanımlı öğretmen hesabını kullanın.", accountExists: "Bu e-posta adresiyle kayıtlı bir hesap zaten var.", registerOnlyCommunity: "Kayıt yalnızca öğrenci ve veliler için kullanılabilir.", invalidId: "11 haneli T.C. kimlik numarası girin.", invalidPhone: "Geçerli bir telefon numarası girin.", invalidEmail: "Geçerli bir e-posta adresi girin.", routeNeedsSchool: "Rota göstermek için önce bir okul seçin.", locating: "Konumunuz bulunuyor…", locationDenied: "Konum alınamadı veya izin verilmedi. Başlangıç noktası olarak Rize merkez kullanılıyor.", routeDistance: "{school} okuluna yaklaşık kuş uçuşu mesafe: {distance} km.", mapStreet: "Sokak haritası", mapSatellite: "Uydu görüntüsü", locationStart: "Konumunuz", roleStudent: "Öğrenci", roleParent: "Veli", loggedInAs: "Giriş yapan", accountLabel: "Hesap", noSchool: "Okul seçin…"
  }
};

let currentLanguage = localStorage.getItem("rize-language") || "en";
let selectedRole = "teacher";
let selectedAuthMode = "login";
let map;
let mapLayers;
let mapLayerControl;
let markersById = new Map();
let selectedSchoolId = null;
let routeLayer = null;
let userMarker = null;
let routeSummary = null;

function t(key) {
  if (key === "emailPlaceholder") return currentLanguage === "tr" ? "ad.soyad@ornek.com" : "name@example.com";
  if (key === "rizeMemLink") return currentLanguage === "tr" ? "Rize İl Millî Eğitim Müdürlüğü" : "Rize Provincial Directorate of National Education";
  if (key === "authAria") return currentLanguage === "tr" ? "Kimlik doğrulama" : "Authentication";
  if (key === "accountTypeAria") return currentLanguage === "tr" ? "Hesap türü" : "Account type";
  if (key === "navAria") return currentLanguage === "tr" ? "Ana gezinme" : "Main navigation";
  if (key === "mapAria") return currentLanguage === "tr" ? "Rize okullarının etkileşimli haritası" : "Interactive map of schools in Rize";
  if (key === "switchLanguage") return currentLanguage === "tr" ? "Dili değiştir" : "Switch language";
  if (key === "schoolSelectAria") return currentLanguage === "tr" ? "Okul seçin" : "Select a school";
  if (key === "searchAria") return currentLanguage === "tr" ? "Okul veya ilçe ara" : "Search school or district";
  if (key === "riskFilterAria") return currentLanguage === "tr" ? "Risk düzeyine göre filtrele" : "Filter by risk level";
  if (key === "highSchool") return currentLanguage === "tr" ? "Lise" : "High School";
  if (key === "totalSchools") return currentLanguage === "tr" ? "Toplam okul" : "Total schools";
  if (key === "totalStudents") return currentLanguage === "tr" ? "Toplam öğrenci (tahmini)" : "Total students (estimated)";
  if (key === "highRiskSchools") return currentLanguage === "tr" ? "Yüksek riskli okul" : "High-risk schools";
  if (key === "provinceHeader") return currentLanguage === "tr" ? "İl" : "Province";
  if (key === "sampleCoverage") return currentLanguage === "tr" ? "Kapsanan ilçe" : "Districts covered";
  if (key === "schoolPins") return currentLanguage === "tr" ? "Rize ilindeki 12 ilçe" : "Across Rize's 12 districts";
  if (key === "dataNote") return currentLanguage === "tr"
    ? "Harita ve panoda tam 200 Rize okul kaydı bulunur. Bunların 13'ü MEB sayfalarında adı bulunan okullardır; kalan adlar ile okul bazlı öğrenci sayıları, arazi/risk değerleri ve yayımlanmamış konumlar gösterim amacıyla sentezlenmiş tahminlerdir. Resmî il toplamları kaynaklar bölümünde ayrıca belirtilmiştir."
    : "The map and dashboard contain exactly 200 Rize school records. Thirteen use school names found on MEB pages; the remaining names and all per-school student counts, terrain/risk values, and unpublished locations are synthesized estimates for demonstration. Official province totals are listed separately in Sources.";
  return I18N[currentLanguage][key] || key;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}
function formatNumber(value) { return new Intl.NumberFormat(currentLanguage === "tr" ? "tr-TR" : "en-US").format(value); }

 document.addEventListener("DOMContentLoaded", () => {
  applyTranslations();
  initAuthentication();
  initTabs();
  initLanguageSwitch();
  initFilters();
  initMapControls();
  const session = localStorage.getItem("rize-session");
  if (session) showApplication(JSON.parse(session));
});

function applyTranslations() {
  document.documentElement.lang = currentLanguage;
  document.title = currentLanguage === "tr" ? "Rize Eğitim Erişimi | CBS Panosu" : "Rize Education Access | GIS Dashboard";
  document.querySelectorAll("[data-i18n]").forEach(element => { element.textContent = t(element.dataset.i18n); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => { element.placeholder = t(element.dataset.i18nPlaceholder); });
  document.querySelectorAll("[data-i18n-aria-label]").forEach(element => { element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel)); });
  const languageButton = document.getElementById("language-toggle");
  if (languageButton) languageButton.textContent = currentLanguage === "en" ? "TR" : "EN";
  if (map && mapLayers) updateMapLayerControl();
  if (routeSummary) renderRouteStatus();
  const authTab = document.querySelector(`[data-auth-mode="${selectedAuthMode}"]`);
  if (authTab) document.querySelectorAll(".auth-tab").forEach(tab => tab.classList.toggle("active", tab === authTab));
  if (document.getElementById("kpi-container") && !document.getElementById("app-shell").classList.contains("hidden")) {
    renderDashboard(); renderSchools(); renderMapSelector();
    if (selectedSchoolId && map) openSchoolPopup(selectedSchoolId);
  }
}

function initAuthentication() {
  document.querySelectorAll(".role-choice").forEach(button => button.addEventListener("click", () => {
    selectedRole = button.dataset.role;
    document.querySelectorAll(".role-choice").forEach(item => item.classList.toggle("active", item === button));
    document.getElementById("teacher-hint").classList.toggle("hidden", selectedRole !== "teacher");
    updateRegistrationAccess();
    if (selectedRole === "teacher" && selectedAuthMode === "register") setAuthMode("login");
    showAuthMessage("");
  }));
  document.querySelectorAll(".auth-tab").forEach(button => button.addEventListener("click", () => setAuthMode(button.dataset.authMode)));
  document.getElementById("login-form").addEventListener("submit", handleLogin);
  document.getElementById("register-form").addEventListener("submit", handleRegister);
  updateRegistrationAccess();
  document.getElementById("logout-button").addEventListener("click", () => {
    localStorage.removeItem("rize-session");
    document.getElementById("app-shell").classList.add("hidden");
    document.getElementById("auth-screen").classList.remove("hidden");
    document.getElementById("login-form").reset();
    showAuthMessage("");
  });
}

function updateRegistrationAccess() {
  const teacherSelected = selectedRole === "teacher";
  const registerTab = document.querySelector('[data-auth-mode="register"]');
  const registerForm = document.getElementById("register-form");
  registerTab.classList.toggle("hidden", teacherSelected);
  registerTab.disabled = teacherSelected;
  registerTab.setAttribute("aria-hidden", String(teacherSelected));
  registerForm.classList.toggle("hidden", teacherSelected || selectedAuthMode !== "register");
  registerForm.querySelectorAll("input, select, button").forEach(control => { control.disabled = teacherSelected; });
}

function setAuthMode(mode) {
  if (mode === "register" && selectedRole === "teacher") return;
  selectedAuthMode = mode;
  document.getElementById("login-form").classList.toggle("hidden", mode !== "login");
  document.getElementById("register-form").classList.toggle("hidden", mode !== "register");
  document.querySelectorAll(".auth-tab").forEach(button => button.classList.toggle("active", button.dataset.authMode === mode));
  showAuthMessage("");
}
function showAuthMessage(message, type = "error") {
  const element = document.getElementById("auth-message");
  element.textContent = message;
  element.className = `auth-message ${message ? type : ""}`;
}
function getRegisteredUsers() {
  try { return JSON.parse(localStorage.getItem("rize-demo-users") || "[]"); } catch { return []; }
}
function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;
  let account;
  if (selectedRole === "teacher" && email === "teacher@rize.edu.tr" && password === "demo123") {
    account = { email, role: "teacher", name: "Teacher" };
  } else {
    account = getRegisteredUsers().find(user => user.email === email && user.password === password && selectedRole === "community" && ["student", "parent"].includes(user.role));
  }
  if (!account) { showAuthMessage(t("invalidCredentials")); return; }
  localStorage.setItem("rize-session", JSON.stringify({ email: account.email, role: account.role, name: account.name || account.school }));
  showApplication(JSON.parse(localStorage.getItem("rize-session")));
}
function handleRegister(event) {
  event.preventDefault();
  if (selectedRole !== "community") { showAuthMessage(t("registerOnlyCommunity")); return; }
  const email = document.getElementById("register-email").value.trim().toLowerCase();
  const nationalId = document.getElementById("register-id").value.trim();
  const phone = document.getElementById("register-phone").value.trim();
  const password = document.getElementById("register-password").value;
  if (!/^\d{11}$/.test(nationalId)) { showAuthMessage(t("invalidId")); return; }
  if (!/^\+?[\d\s()\-]{8,20}$/.test(phone)) { showAuthMessage(t("invalidPhone")); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showAuthMessage(t("invalidEmail")); return; }
  const users = getRegisteredUsers();
  if (users.some(user => user.email === email)) { showAuthMessage(t("accountExists")); return; }
  const user = { email, password, nationalId, phone, school: document.getElementById("register-school").value.trim(), role: document.getElementById("register-role").value };
  users.push(user);
  localStorage.setItem("rize-demo-users", JSON.stringify(users));
  localStorage.setItem("rize-session", JSON.stringify({ email, role: user.role, name: user.school }));
  showApplication(JSON.parse(localStorage.getItem("rize-session")));
}
function showApplication(session) {
  document.getElementById("auth-screen").classList.add("hidden");
  document.getElementById("app-shell").classList.remove("hidden");
  const roleName = session.role === "teacher" ? t("teacher") : session.role === "parent" ? t("roleParent") : t("roleStudent");
  document.getElementById("signed-in-user").textContent = `${session.name || session.email} · ${roleName}`;
  renderDashboard(); renderSchools(); renderMapSelector();
  if (!map) initMap();
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (map) map.invalidateSize({ pan: false });
  }));
}
function initLanguageSwitch() {
  document.getElementById("language-toggle").addEventListener("click", () => {
    currentLanguage = currentLanguage === "en" ? "tr" : "en";
    localStorage.setItem("rize-language", currentLanguage);
    applyTranslations();
    const session = localStorage.getItem("rize-session");
    if (session) showApplication(JSON.parse(session));
  });
}
function initTabs() {
  document.querySelectorAll(".tab-btn").forEach(button => button.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(item => item.classList.toggle("active", item === button));
    document.querySelectorAll(".tab-panel").forEach(panel => panel.classList.toggle("active", panel.id === button.dataset.tab));
    if (button.dataset.tab === "map-panel" && map) setTimeout(() => map.invalidateSize(), 80);
  }));
}
function renderDashboard() {
  const data = PROJECT_DATA;
  const totalStudents = data.schools.reduce((total, school) => total + school.students, 0);
  const highRisk = data.schools.filter(school => school.riskLevel === "High").length;
  document.getElementById("kpi-container").innerHTML = [
    { label: t("totalSchools"), value: formatNumber(data.schools.length), sub: t("estimatedFromSample") },
    { label: t("totalStudents"), value: formatNumber(totalStudents), sub: t("estimatedFromSample") },
    { label: t("highRiskSchools"), value: formatNumber(highRisk), sub: `${t("estimatedFromSample")} (${data.schools.length})` },
    { label: t("sampleCoverage"), value: formatNumber(new Set(data.schools.map(school => school.district)).size), sub: t("schoolPins") }
  ].map((item, index) => `<article class="kpi-card"><span class="kpi-icon kpi-icon-${index + 1}" aria-hidden="true">${["⌂", "◎", "↗", "✦"][index]}</span><div class="kpi-label">${item.label}</div><div class="kpi-value">${item.value}</div><div class="kpi-sub">${item.sub}</div></article>`).join("");
  const counts = { low: 0, moderate: 0, high: 0 };
  data.schools.forEach(school => { counts[school.riskLevel.toLowerCase()] += 1; });
  document.getElementById("chart-accessibility").innerHTML = [
    { key: "lowRisk", count: counts.low, color: "var(--color-success)" },
    { key: "moderateRisk", count: counts.moderate, color: "var(--color-warning-strong)" },
    { key: "highRisk", count: counts.high, color: "var(--color-danger)" }
  ].map(item => chartRow(t(item.key), item.count, data.schools.length, item.color)).join("");
  const districtCount = new Map();
  data.schools.forEach(school => districtCount.set(school.district, (districtCount.get(school.district) || 0) + 1));
  document.getElementById("chart-district").innerHTML = [...districtCount.entries()].map(([district, count], index) => chartRow(district, count, Math.max(...districtCount.values()), `var(--chart-${index % 5 + 1})`)).join("");
}
function chartRow(label, count, max, color) {
  const percentage = max ? Math.round(count / max * 100) : 0;
  return `<div class="bar-row"><div class="bar-label">${escapeHtml(label)}</div><div class="bar-track"><div class="bar-fill" style="width:${percentage}%;background:${color}"></div></div><div class="bar-value">${count}</div></div>`;
}
function localizedSchoolType(type) {
  if (type === "High School") return t("highSchool");
  return t(type.toLowerCase());
}
function renderSchools() {
  const search = (document.getElementById("filter-search")?.value || "").trim().toLocaleLowerCase(currentLanguage === "tr" ? "tr-TR" : "en-US");
  const risk = document.getElementById("filter-level")?.value || "ALL";
  const rows = PROJECT_DATA.schools.filter(school => `${school.name} ${school.province} ${school.district}`.toLocaleLowerCase(currentLanguage === "tr" ? "tr-TR" : "en-US").includes(search) && (risk === "ALL" || school.riskLevel.toLowerCase() === risk));
  const tbody = document.getElementById("schools-body");
  if (!rows.length) { tbody.innerHTML = `<tr><td class="empty-state" colspan="8">${t("noResults")}</td></tr>`; return; }
  tbody.innerHTML = rows.map(school => {
    const risk = school.riskLevel.toLowerCase();
    const schoolName = school.source
      ? `<a class="school-link" href="${escapeHtml(school.source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(school.name)}</a>`
      : `<span class="school-link">${escapeHtml(school.name)}</span>`;
    return `<tr><td>${schoolName}</td><td>${escapeHtml(school.province)}</td><td>${escapeHtml(school.district)}</td><td>${localizedSchoolType(school.type)}</td><td>${formatNumber(school.students)}</td><td>${formatNumber(school.elevation)} m</td><td>${school.slope}° (${escapeHtml(school.slopeClass)})</td><td><span class="badge badge-${risk}">${t(risk === "low" ? "lowRisk" : risk === "moderate" ? "moderateRisk" : "highRisk")}</span></td></tr>`;
  }).join("");
}
function initFilters() {
  document.getElementById("filter-search").addEventListener("input", renderSchools);
  document.getElementById("filter-level").addEventListener("change", renderSchools);
}
function renderMapSelector() {
  const selector = document.getElementById("school-select");
  if (!selector) return;
  const selected = selector.value || selectedSchoolId || "";
  selector.innerHTML = `<option value="">${t("noSchool")}</option>` + PROJECT_DATA.schools.map(school => `<option value="${school.id}">${escapeHtml(school.name)} — ${escapeHtml(school.province)} · ${escapeHtml(school.district)}</option>`).join("");
  selector.value = selected;
}
function initMapControls() {
  document.getElementById("school-select").addEventListener("change", event => {
    selectedSchoolId = event.target.value ? Number(event.target.value) : null;
    if (selectedSchoolId) focusSchool(selectedSchoolId);
  });
  document.getElementById("route-button").addEventListener("click", findLocationAndRoute);
}
function initMap() {
  if (!window.L) return;
  map = L.map("live-map", { scrollWheelZoom: true }).setView([41.05, 40.9], 9);
  const street = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' });
  const satellite = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom: 19, attribution: "Tiles &copy; Esri" });
  street.addTo(map);
  PROJECT_DATA.schools.forEach(school => {
    const marker = L.circleMarker([school.lat, school.lng], { radius: 6, color: "#fff", weight: 1.5, fillColor: riskColor(school.riskLevel), fillOpacity: 0.9 });
    marker.addTo(map).on("click", () => { selectedSchoolId = school.id; document.getElementById("school-select").value = school.id; focusSchool(school.id); });
    markersById.set(school.id, marker);
  });
  mapLayers = { [t("mapStreet")]: street, [t("mapSatellite")]: satellite };
  updateMapLayerControl();
  const markerGroup = L.featureGroup([...markersById.values()]);
  const schoolBounds = markerGroup.getBounds().pad(0.13);
  map.fitBounds(schoolBounds);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (!map) return;
    map.invalidateSize({ pan: false });
    map.fitBounds(schoolBounds, { animate: false });
  }));
}
function updateMapLayerControl() {
  if (mapLayerControl) map.removeControl(mapLayerControl);
  const street = Object.values(mapLayers)[0];
  const satellite = Object.values(mapLayers)[1];
  mapLayerControl = L.control.layers({ [t("mapStreet")]: street, [t("mapSatellite")]: satellite }, null, { position: "topright" }).addTo(map);
}
function riskColor(risk) {
  const level = risk.toLowerCase();
  return level === "low" ? "#168a70" : level === "moderate" ? "#d69517" : "#d94f52";
}
function focusSchool(id) {
  const school = PROJECT_DATA.schools.find(item => item.id === id);
  if (!school || !map) return;
  selectedSchoolId = id;
  map.flyTo([school.lat, school.lng], Math.max(map.getZoom(), 13), { duration: 0.75 });
  openSchoolPopup(id);
}
function openSchoolPopup(id) {
  const school = PROJECT_DATA.schools.find(item => item.id === id);
  const marker = markersById.get(id);
  if (!school || !marker || !map) return;
  const risk = school.riskLevel.toLowerCase();
  const riskText = t(risk === "low" ? "lowRisk" : risk === "moderate" ? "moderateRisk" : "highRisk");
  const sourceLink = school.source ? `<a href="${escapeHtml(school.source)}" target="_blank" rel="noopener noreferrer">${t("popupSource")} ↗</a>` : `<span class="popup-estimate">${t("estimatedFromSample")}</span>`;
  const content = `<div class="map-popup"><strong>${escapeHtml(school.name)}</strong><span>${escapeHtml(school.province)} · ${escapeHtml(school.district)} · ${localizedSchoolType(school.type)}</span><div><b>${t("popupStudents")}:</b> ${formatNumber(school.students)}</div><div><b>${t("popupRisk")}:</b> <span class="popup-risk ${risk}">${riskText}</span></div><div><b>${t("popupTerrain")}:</b> ${t("popupElevation")} ${school.elevation} m · ${t("popupSlope")} ${school.slope}° (${escapeHtml(school.slopeClass)})</div>${sourceLink}</div>`;
  marker.bindPopup(content).openPopup();
}
function haversineKm(from, to) {
  const radians = degree => degree * Math.PI / 180;
  const dLat = radians(to[0] - from[0]); const dLon = radians(to[1] - from[1]);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(radians(from[0])) * Math.cos(radians(to[0])) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
function findLocationAndRoute() {
  const status = document.getElementById("route-status");
  const school = PROJECT_DATA.schools.find(item => item.id === selectedSchoolId);
  if (!school) { status.textContent = t("routeNeedsSchool"); return; }
  status.textContent = t("locating");
  const usePosition = (lat, lon, fallback) => {
    const start = [lat, lon]; const end = [school.lat, school.lng];
    if (routeLayer) map.removeLayer(routeLayer);
    if (userMarker) map.removeLayer(userMarker);
    routeLayer = L.polyline([start, end], { color: "#2563eb", weight: 5, opacity: 0.85, dashArray: "10 8" }).addTo(map);
    userMarker = L.marker(start).addTo(map).bindPopup(t("locationStart"));
    map.fitBounds(L.latLngBounds([start, end]).pad(0.2));
    const distance = haversineKm(start, end).toFixed(1);
    routeSummary = { schoolId: school.id, distance, fallback, locating: false };
    renderRouteStatus();
  };
  routeSummary = { locating: true };
  renderRouteStatus();
  if (navigator.geolocation) navigator.geolocation.getCurrentPosition(position => usePosition(position.coords.latitude, position.coords.longitude, false), () => usePosition(41.2033, 40.5140, true), { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 });
  else usePosition(41.2033, 40.5140, true);
}
function renderRouteStatus() {
  const status = document.getElementById("route-status");
  if (routeSummary.locating) { status.textContent = t("locating"); return; }
  const school = PROJECT_DATA.schools.find(item => item.id === routeSummary.schoolId);
  const prefix = routeSummary.fallback ? `${t("locationDenied")} ` : "";
  status.textContent = `${prefix}${t("routeDistance").replace("{school}", school.name).replace("{distance}", routeSummary.distance)}`;
}

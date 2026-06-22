const STORAGE_KEY = "ksp_mission_control_offline_v2";

const translations = {
  pt: {
    navDashboard: "Início", navMissions: "Missões", navVehicles: "Veículos", navAstronauts: "Astronautas", navAgency: "Agência", navSettings: "Configurações",
    offlineMode: "Modo offline", dashboardTitle: "Início", dashboardSubtitle: "Controle sua agência espacial localmente, sem internet e sem servidor.", openMissions: "Abrir missões",
    agencyProfile: "Perfil da Agência Espacial", shortName: "Sigla", country: "País", mainStation: "Estação principal", currentProgram: "Programa atual",
    totalMissions: "Total de missões", successes: "Sucessos", failures: "Falhas", uniqueVehicles: "Veículos únicos", recentMissions: "Missões recentes", latestArchive: "Últimos registros", manageMissions: "Gerenciar missões",
    missionManagement: "Gerenciamento de Missões", missionSubtitle: "Cadastre, selecione e edite os detalhes do programa.", newMission: "+ Nova missão", missionArchive: "Arquivo de Missões", archive: "Arquivo",
    noMissions: "Nenhuma missão registrada", noMissionsText: "Crie uma missão para começar o arquivo do programa.", selectMissionText: "Selecione uma missão no arquivo ou crie uma nova missão para começar.",
    technicalDetails: "Detalhes técnicos", program: "Programa", vehicle: "Veículo", missionType: "Tipo de missão", destination: "Destino", date: "Data", crew: "Tripulação", status: "Status",
    objective: "Objetivo da missão", result: "Resultado", notes: "Notas técnicas", deleteMission: "Apagar missão", confirmDeleteMission: "Apagar esta missão?", missionRegistration: "Registro de Missão", newMissionTitle: "Nova missão",
    missionName: "Nome da missão", missionPhoto: "Foto da missão", cancel: "Cancelar", saveMission: "Salvar missão", partial: "Parcial", success: "Sucesso", failure: "Falha", aborted: "Abortada",
    notDefined: "Não definido", noDescription: "Sem descrição.", vehicleRegistry: "Registro de Veículos", vehicleSubtitle: "Guarde foguetes, cápsulas, aviões e estágios reutilizáveis.", addVehicle: "Adicionar veículo",
    active: "Ativo", retired: "Aposentado", destroyed: "Destruído", crewRegistry: "Registro de Tripulação", crewSubtitle: "Registre kerbals, astronautas, status e funções.", addAstronaut: "Adicionar astronauta",
    inTraining: "Em treinamento", lost: "Perdido em missão", role: "Função", type: "Tipo", agencySettingsKicker: "Configurações da agência", editAgency: "Editar agência", agencySubtitle: "Personalize o centro de controle, logo e programa atual.",
    agencyName: "Nome da agência", agencyLogo: "Logo da agência", agencyDescription: "Descrição da agência", saveAgency: "Salvar agência", systemSettings: "System Settings", settingsSubtitle: "Tema, idioma e backup local do banco de dados offline.",
    appearance: "Aparência", themeText: "Escolha entre modo claro e modo escuro.", language: "Idioma", languageText: "Alterna toda a interface entre português e inglês.", backup: "Backup", backupText: "Exporte ou importe seu banco local em JSON.",
    exportData: "Exportar dados", importData: "Importar dados", dangerZone: "Zona de perigo", resetText: "Apaga todos os dados salvos neste navegador.", resetData: "Resetar dados", confirmReset: "Tem certeza? Isso apaga todos os dados salvos neste navegador.",
    importOk: "Dados importados com sucesso.", importFail: "Arquivo inválido.", agencySaved: "Agência salva.", vehicleNamePlaceholder: "SLS / Orion / Booster 12", vehicleTypePlaceholder: "Foguete / Cápsula / Booster",
    astronautNamePlaceholder: "Jebediah / Commander Davz", astronautRolePlaceholder: "Comandante / Piloto / Engenheiro", agencyNamePlaceholder: "NASA / ISA / Davz Space Agency", countryPlaceholder: "Brazil / United States / International",
    agencyDescriptionPlaceholder: "Descreva sua agência espacial...", missionNamePlaceholder: "Artemis I / Node One / Flash Test Flight", objectivePlaceholder: "Ex: lançar o Node One para expandir a ISS...", resultPlaceholder: "Resultado inicial da missão...",
    notesPlaceholder: "Perfil de reentrada, riscos, docking, RCS...", noVehicles: "Nenhum veículo registrado.", noAstronauts: "Nenhum astronauta registrado.", unnamedMission: "Missão sem nome", unknown: "Desconhecido", delete: "Apagar"
  },
  en: {
    navDashboard: "Dashboard", navMissions: "Missions", navVehicles: "Vehicles", navAstronauts: "Astronauts", navAgency: "Agency", navSettings: "Settings",
    offlineMode: "Offline mode", dashboardTitle: "Dashboard", dashboardSubtitle: "Control your space agency locally, with no internet and no server.", openMissions: "Open missions",
    agencyProfile: "Space Agency Profile", shortName: "Short name", country: "Country", mainStation: "Main station", currentProgram: "Current program",
    totalMissions: "Total missions", successes: "Successes", failures: "Failures", uniqueVehicles: "Unique vehicles", recentMissions: "Recent missions", latestArchive: "Latest records", manageMissions: "Manage missions",
    missionManagement: "Mission Management", missionSubtitle: "Register, select, and edit program details.", newMission: "+ New mission", missionArchive: "Mission Archive", archive: "Archive",
    noMissions: "No missions registered", noMissionsText: "Create a mission to start the program archive.", selectMissionText: "Select a mission from the archive or create a new mission to begin.",
    technicalDetails: "Technical details", program: "Program", vehicle: "Vehicle", missionType: "Mission type", destination: "Destination", date: "Date", crew: "Crew", status: "Status",
    objective: "Mission objective", result: "Result", notes: "Technical notes", deleteMission: "Delete mission", confirmDeleteMission: "Delete this mission?", missionRegistration: "Mission Registration", newMissionTitle: "New mission",
    missionName: "Mission name", missionPhoto: "Mission photo", cancel: "Cancel", saveMission: "Save mission", partial: "Partial", success: "Success", failure: "Failure", aborted: "Aborted",
    notDefined: "Not defined", noDescription: "No description.", vehicleRegistry: "Vehicle Registry", vehicleSubtitle: "Store rockets, capsules, aircraft, and reusable stages.", addVehicle: "Add vehicle",
    active: "Active", retired: "Retired", destroyed: "Destroyed", crewRegistry: "Crew Registry", crewSubtitle: "Register kerbals, astronauts, status, and roles.", addAstronaut: "Add astronaut",
    inTraining: "In training", lost: "Lost on mission", role: "Role", type: "Type", agencySettingsKicker: "Agency Settings", editAgency: "Edit agency", agencySubtitle: "Customize mission control, logo, and current program.",
    agencyName: "Agency name", agencyLogo: "Agency logo", agencyDescription: "Agency description", saveAgency: "Save agency", systemSettings: "System Settings", settingsSubtitle: "Theme, language, and local backup of the offline database.",
    appearance: "Appearance", themeText: "Choose between light mode and dark mode.", language: "Language", languageText: "Switch the whole interface between Portuguese and English.", backup: "Backup", backupText: "Export or import your local database as JSON.",
    exportData: "Export data", importData: "Import data", dangerZone: "Danger zone", resetText: "Deletes all data saved in this browser.", resetData: "Reset data", confirmReset: "Are you sure? This deletes all data saved in this browser.",
    importOk: "Data imported successfully.", importFail: "Invalid file.", agencySaved: "Agency saved.", vehicleNamePlaceholder: "SLS / Orion / Booster 12", vehicleTypePlaceholder: "Rocket / Capsule / Booster",
    astronautNamePlaceholder: "Jebediah / Commander Davz", astronautRolePlaceholder: "Commander / Pilot / Engineer", agencyNamePlaceholder: "NASA / ISA / Davz Space Agency", countryPlaceholder: "Brazil / United States / International",
    agencyDescriptionPlaceholder: "Describe your space agency...", missionNamePlaceholder: "Artemis I / Node One / Flash Test Flight", objectivePlaceholder: "Ex: launch Node One to expand the ISS...", resultPlaceholder: "Initial mission result...",
    notesPlaceholder: "Reentry profile, risks, docking, RCS...", noVehicles: "No vehicles registered.", noAstronauts: "No astronauts registered.", unnamedMission: "Unnamed mission", unknown: "Unknown", delete: "Delete"
  }
};

const defaultData = {
  agency: { name: "KSP Space Agency", shortName: "KSA", description: "Agência espacial offline do save no KSP.", country: "", mainStation: "", currentProgram: "", logo: "" },
  settings: { theme: "dark", language: "pt" },
  missions: [],
  vehicles: [],
  astronauts: []
};

let data = loadData();
let selectedMissionId = null;

function cloneDefault() { return JSON.parse(JSON.stringify(defaultData)); }

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return cloneDefault();
    const parsed = JSON.parse(saved);
    return {
      ...cloneDefault(), ...parsed,
      agency: { ...defaultData.agency, ...(parsed.agency || {}) },
      settings: { ...defaultData.settings, ...(parsed.settings || {}) },
      missions: Array.isArray(parsed.missions) ? parsed.missions : [],
      vehicles: Array.isArray(parsed.vehicles) ? parsed.vehicles : [],
      astronauts: Array.isArray(parsed.astronauts) ? parsed.astronauts : []
    };
  } catch (error) {
    console.error(error);
    return cloneDefault();
  }
}

function saveData() { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
function t(key) { return translations[data.settings.language]?.[key] || translations.pt[key] || key; }
function escapeHTML(value) { return String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;"); }
function readFileAsDataURL(file) { return new Promise(resolve => { if (!file) return resolve(""); const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = () => resolve(""); reader.readAsDataURL(file); }); }

function applyTheme() {
  const dark = data.settings.theme === "dark";
  document.body.classList.toggle("dark-ui", dark);
  document.getElementById("themeToggleBtn").textContent = dark ? "☀️" : "🌙";
  document.getElementById("settingsThemeBtn").textContent = dark ? "☀️ Light" : "🌙 Dark";
}

function applyLanguage() {
  const lang = data.settings.language || "pt";
  document.documentElement.lang = lang === "en" ? "en" : "pt-br";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => { el.placeholder = t(el.getAttribute("data-i18n-placeholder")); });
  const text = lang === "pt" ? "🌐 English" : "🌐 Português";
  document.getElementById("languageToggleBtn").textContent = text;
  document.getElementById("settingsLanguageBtn").textContent = text;
  document.title = `${t("dashboardTitle")} - KSP Mission Control`;
}

function setPage(pageName) {
  document.querySelectorAll(".page").forEach(page => page.classList.toggle("active", page.id === `page-${pageName}`));
  document.querySelectorAll(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.page === pageName));
  window.location.hash = pageName;
}

function renderAgency() {
  const a = data.agency;
  document.getElementById("agencyNameDisplay").textContent = a.name || "KSP Space Agency";
  document.getElementById("agencyDescriptionDisplay").textContent = a.description || t("noDescription");
  document.getElementById("agencyShortDisplay").textContent = a.shortName || "KSA";
  document.getElementById("agencyCountryDisplay").textContent = a.country || t("notDefined");
  document.getElementById("agencyStationDisplay").textContent = a.mainStation || t("notDefined");
  document.getElementById("agencyProgramDisplay").textContent = a.currentProgram || t("notDefined");
  document.getElementById("sidebarAgencyName").textContent = a.name || "KSP Agency";
  document.getElementById("sidebarAgencyShort").textContent = a.shortName || "Mission Control";
  const logo = document.getElementById("agencyLogoPreview");
  const sidebarLogo = document.getElementById("sidebarLogoPreview");
  if (a.logo) { logo.innerHTML = `<img src="${a.logo}" alt="Agency logo">`; sidebarLogo.innerHTML = `<img src="${a.logo}" alt="Agency logo">`; }
  else { logo.textContent = a.shortName || "KSP"; sidebarLogo.textContent = a.shortName || "KSP"; }
  document.getElementById("agencyName").value = a.name || "";
  document.getElementById("agencyShortName").value = a.shortName || "";
  document.getElementById("agencyCountry").value = a.country || "";
  document.getElementById("agencyMainStation").value = a.mainStation || "";
  document.getElementById("agencyCurrentProgram").value = a.currentProgram || "";
  document.getElementById("agencyDescription").value = a.description || "";
}

function renderStats() {
  const total = data.missions.length;
  const success = data.missions.filter(m => m.status === "Success").length;
  const failed = data.missions.filter(m => m.status === "Failure").length;
  const vehicles = new Set([...data.missions.map(m => m.vehicle).filter(Boolean), ...data.vehicles.map(v => v.name).filter(Boolean)]);
  document.getElementById("totalMissions").textContent = total;
  document.getElementById("successMissions").textContent = success;
  document.getElementById("failedMissions").textContent = failed;
  document.getElementById("vehicleCount").textContent = vehicles.size;
}

function getStatusLabel(status) {
  const map = { Partial: t("partial"), Success: t("success"), Failure: t("failure"), Aborted: t("aborted"), Active: t("active"), Retired: t("retired"), Destroyed: t("destroyed"), Lost: t("lost"), "In Training": t("inTraining") };
  return map[status] || status || t("unknown");
}
function getStatusClass(status) { return `status-${String(status || "").toLowerCase().replaceAll(" ", "-")}`; }

function renderRecentMissions() {
  const container = document.getElementById("recentMissions");
  const recent = data.missions.slice(0, 4);
  if (!recent.length) { container.innerHTML = `<div class="empty-note">${t("noMissionsText")}</div>`; return; }
  container.innerHTML = recent.map(m => `<article class="mini-card"><strong>${escapeHTML(m.name)}</strong><span>${escapeHTML(m.program || t("notDefined"))}</span><span class="status-pill ${getStatusClass(m.status)}">${escapeHTML(getStatusLabel(m.status))}</span></article>`).join("");
}

function missionThumb(m) {
  if (m.image) return `<div class="mission-thumb"><img src="${m.image}" alt=""></div>`;
  return `<div class="mission-placeholder">🚀</div>`;
}

function renderMissionList() {
  const container = document.getElementById("missionCards");
  if (!data.missions.length) {
    container.innerHTML = `<div class="empty-card"><p class="nasa-kicker">${t("missionArchive")}</p><h2>${t("noMissions")}</h2><p>${t("noMissionsText")}</p></div>`;
    selectedMissionId = null;
    renderMissionDetails();
    return;
  }
  container.innerHTML = data.missions.map(m => `<button class="mission-mini-card" type="button" data-mission-id="${m.id}">${missionThumb(m)}<span><strong>${escapeHTML(m.name)}</strong><span>${escapeHTML(m.destination || m.program || t("notDefined"))}</span></span></button>`).join("");
  container.querySelectorAll("[data-mission-id]").forEach(btn => btn.addEventListener("click", () => { selectedMissionId = btn.dataset.missionId; renderMissionDetails(); }));
  if (!selectedMissionId || !data.missions.some(m => m.id === selectedMissionId)) selectedMissionId = data.missions[0].id;
  renderMissionDetails();
}

function detailBox(label, value) { return `<div class="detail-box"><span>${escapeHTML(label)}</span><strong>${escapeHTML(value || t("notDefined"))}</strong></div>`; }

function renderMissionDetails() {
  const container = document.getElementById("missionDetails");
  const m = data.missions.find(item => item.id === selectedMissionId);
  if (!m) { container.innerHTML = `<div class="empty-card"><p class="nasa-kicker">${t("technicalDetails")}</p><h2>${t("noMissions")}</h2><p>${t("selectMissionText")}</p></div>`; return; }
  container.innerHTML = `<article class="full-mission-card">${m.image ? `<img class="mission-cover" src="${m.image}" alt="">` : ""}<p class="nasa-kicker">${t("technicalDetails")}</p><h2>${escapeHTML(m.name)}</h2><span class="status-pill ${getStatusClass(m.status)}">${escapeHTML(getStatusLabel(m.status))}</span><div class="details-grid">${detailBox(t("program"), m.program)}${detailBox(t("vehicle"), m.vehicle)}${detailBox(t("missionType"), m.missionType)}${detailBox(t("destination"), m.destination)}${detailBox(t("date"), m.date)}${detailBox(t("crew"), m.crew)}</div><div class="text-details"><p><b>${t("objective")}:</b> ${escapeHTML(m.objective || t("notDefined"))}</p><p><b>${t("result")}:</b> ${escapeHTML(m.result || t("notDefined"))}</p><p><b>${t("notes")}:</b> ${escapeHTML(m.notes || t("notDefined"))}</p></div><div class="modal-actions"><button class="danger-btn" type="button" id="deleteSelectedMissionBtn">${t("deleteMission")}</button></div></article>`;
  document.getElementById("deleteSelectedMissionBtn").addEventListener("click", () => {
    if (!confirm(t("confirmDeleteMission"))) return;
    data.missions = data.missions.filter(item => item.id !== m.id);
    saveData(); selectedMissionId = null; renderAll();
  });
}

function openMissionModal() { document.getElementById("missionModal").classList.remove("hidden"); }
function closeMissionModal() { document.getElementById("missionModal").classList.add("hidden"); document.getElementById("missionForm").reset(); }

async function createMission(event) {
  event.preventDefault();
  const image = await readFileAsDataURL(document.getElementById("missionImage").files[0]);
  const mission = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    name: document.getElementById("missionName").value.trim() || t("unnamedMission"),
    program: document.getElementById("missionProgram").value.trim(),
    vehicle: document.getElementById("missionVehicle").value.trim(),
    missionType: document.getElementById("missionType").value,
    destination: document.getElementById("missionDestination").value.trim(),
    status: document.getElementById("missionStatus").value,
    date: document.getElementById("missionDate").value,
    crew: document.getElementById("missionCrew").value.trim(),
    objective: document.getElementById("missionObjective").value.trim(),
    result: document.getElementById("missionResult").value.trim(),
    notes: document.getElementById("missionNotes").value.trim(),
    image
  };
  data.missions.unshift(mission); selectedMissionId = mission.id; saveData(); closeMissionModal(); setPage("missions"); renderAll();
}

async function saveAgency(event) {
  event.preventDefault();
  const logo = await readFileAsDataURL(document.getElementById("agencyLogoInput").files[0]);
  data.agency = { ...data.agency, name: document.getElementById("agencyName").value.trim() || "KSP Space Agency", shortName: document.getElementById("agencyShortName").value.trim() || "KSA", country: document.getElementById("agencyCountry").value.trim(), mainStation: document.getElementById("agencyMainStation").value.trim(), currentProgram: document.getElementById("agencyCurrentProgram").value.trim(), description: document.getElementById("agencyDescription").value.trim(), logo: logo || data.agency.logo };
  saveData(); renderAll(); alert(t("agencySaved"));
}

function renderVehicles() {
  const container = document.getElementById("vehiclesGrid");
  if (!data.vehicles.length) { container.innerHTML = `<div class="empty-note">${t("noVehicles")}</div>`; return; }
  container.innerHTML = data.vehicles.map(v => `<article class="mini-card"><strong>${escapeHTML(v.name)}</strong><span>${t("type")}: ${escapeHTML(v.type || t("notDefined"))}</span><span class="status-pill ${getStatusClass(v.status)}">${escapeHTML(getStatusLabel(v.status))}</span><div class="card-actions"><button class="small-danger" type="button" data-delete-vehicle="${v.id}">${t("delete")}</button></div></article>`).join("");
  container.querySelectorAll("[data-delete-vehicle]").forEach(btn => btn.addEventListener("click", () => { data.vehicles = data.vehicles.filter(v => v.id !== btn.dataset.deleteVehicle); saveData(); renderAll(); }));
}
function addVehicle(event) { event.preventDefault(); data.vehicles.unshift({ id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), name: document.getElementById("vehicleName").value.trim(), type: document.getElementById("vehicleType").value.trim(), status: document.getElementById("vehicleStatus").value }); event.target.reset(); saveData(); renderAll(); }

function renderAstronauts() {
  const container = document.getElementById("astronautsGrid");
  if (!data.astronauts.length) { container.innerHTML = `<div class="empty-note">${t("noAstronauts")}</div>`; return; }
  container.innerHTML = data.astronauts.map(a => `<article class="mini-card"><strong>${escapeHTML(a.name)}</strong><span>${t("role")}: ${escapeHTML(a.role || t("notDefined"))}</span><span class="status-pill ${getStatusClass(a.status)}">${escapeHTML(getStatusLabel(a.status))}</span><div class="card-actions"><button class="small-danger" type="button" data-delete-astronaut="${a.id}">${t("delete")}</button></div></article>`).join("");
  container.querySelectorAll("[data-delete-astronaut]").forEach(btn => btn.addEventListener("click", () => { data.astronauts = data.astronauts.filter(a => a.id !== btn.dataset.deleteAstronaut); saveData(); renderAll(); }));
}
function addAstronaut(event) { event.preventDefault(); data.astronauts.unshift({ id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), name: document.getElementById("astronautName").value.trim(), role: document.getElementById("astronautRole").value.trim(), status: document.getElementById("astronautStatus").value }); event.target.reset(); saveData(); renderAll(); }

function exportData() { const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }); const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = "ksp-mission-control-backup.json"; link.click(); URL.revokeObjectURL(url); }
function importData(file) { const reader = new FileReader(); reader.onload = () => { try { const imported = JSON.parse(reader.result); data = { ...cloneDefault(), ...imported, agency: { ...defaultData.agency, ...(imported.agency || {}) }, settings: { ...defaultData.settings, ...(imported.settings || {}) }, missions: Array.isArray(imported.missions) ? imported.missions : [], vehicles: Array.isArray(imported.vehicles) ? imported.vehicles : [], astronauts: Array.isArray(imported.astronauts) ? imported.astronauts : [] }; saveData(); renderAll(); alert(t("importOk")); } catch { alert(t("importFail")); } }; reader.readAsText(file); }
function resetData() { if (!confirm(t("confirmReset"))) return; localStorage.removeItem(STORAGE_KEY); data = cloneDefault(); selectedMissionId = null; renderAll(); }
function toggleTheme() { data.settings.theme = data.settings.theme === "dark" ? "light" : "dark"; saveData(); renderAll(); }
function toggleLanguage() { data.settings.language = data.settings.language === "pt" ? "en" : "pt"; saveData(); renderAll(); }

function renderAll() { applyTheme(); applyLanguage(); renderAgency(); renderStats(); renderRecentMissions(); renderMissionList(); renderVehicles(); renderAstronauts(); }

function bindEvents() {
  document.querySelectorAll("[data-page]").forEach(button => button.addEventListener("click", () => setPage(button.dataset.page)));
  document.querySelectorAll("[data-open-page]").forEach(button => button.addEventListener("click", () => setPage(button.dataset.openPage)));
  document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);
  document.getElementById("settingsThemeBtn").addEventListener("click", toggleTheme);
  document.getElementById("languageToggleBtn").addEventListener("click", toggleLanguage);
  document.getElementById("settingsLanguageBtn").addEventListener("click", toggleLanguage);
  document.getElementById("openMissionModalBtn").addEventListener("click", openMissionModal);
  document.getElementById("closeMissionModalBtn").addEventListener("click", closeMissionModal);
  document.getElementById("cancelMissionBtn").addEventListener("click", closeMissionModal);
  document.getElementById("missionModal").addEventListener("click", event => { if (event.target.id === "missionModal") closeMissionModal(); });
  document.getElementById("missionForm").addEventListener("submit", createMission);
  document.getElementById("agencyForm").addEventListener("submit", saveAgency);
  document.getElementById("vehicleForm").addEventListener("submit", addVehicle);
  document.getElementById("astronautForm").addEventListener("submit", addAstronaut);
  document.getElementById("exportDataBtn").addEventListener("click", exportData);
  document.getElementById("importDataBtn").addEventListener("click", () => document.getElementById("importDataInput").click());
  document.getElementById("importDataInput").addEventListener("change", event => { const file = event.target.files[0]; if (file) importData(file); event.target.value = ""; });
  document.getElementById("resetDataBtn").addEventListener("click", resetData);
}

function boot() {
  bindEvents();
  const initialHash = window.location.hash.replace("#", "");
  const validPages = ["dashboard", "missions", "vehicles", "astronauts", "agency", "settings"];
  setPage(validPages.includes(initialHash) ? initialHash : "dashboard");
  renderAll();
}

boot();

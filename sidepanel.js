// ======================================================
// eBird2Ornitho - sidepanel.js
// Teil 1: Hilfsfunktionen, Settings
// ======================================================

let strassentaubeEnabled = true;
let lastExtractedData = null;
let lastStatusKind = "ready";

function tr(key, fallback, ...args) {
  // Use centralized translation helper t() if available, otherwise fall back cleanly
  if (typeof t === "function") {
    const val = t(key, ...args);
    if (val && val !== key) return val;
  }
  return typeof fallback === "function" ? fallback(...args) : fallback;
}

// ------------------------------------------------------
// Kleine Hilfsfunktionen (Storage & UI)
// ------------------------------------------------------
function setStatus(html) {
  const el = document.getElementById("status");
  if (el) el.innerHTML = html;
}

function getStorage(keys) {
  return new Promise(resolve => chrome.storage.local.get(keys, resolve));
}

function setStorage(data) {
  return new Promise(resolve => chrome.storage.local.set(data, resolve));
}

async function clearEbirdSessionData() {
  await chrome.storage.local.remove(["ebirdData", "speciesData"]);
  console.log("[eBird2Ornitho] eBird-Session-Daten beim Öffnen des Sidepanels geleert.");
}

function hideOpenLocationButton() {
  const button = document.getElementById("openLocationBtn");
  if (button) button.style.display = "none";
}

// ------------------------------------------------------
// Sprachumschaltung im Settings-Menü (DE / EN)
// ------------------------------------------------------
function initMenuLanguageSwitch() {
  const btnDe = document.getElementById("langBtnDe");
  const btnEn = document.getElementById("langBtnEn");
  if (!btnDe && !btnEn) return;

  const applySelectedLanguage = async (lang) => {
    if (typeof setUiLanguage === "function") {
      await setUiLanguage(lang, true);
    } else if (typeof applyHtmlTranslations === "function") {
      applyHtmlTranslations(document, lang);
    }
    if (typeof syncLanguageButtons === "function") {
      syncLanguageButtons(lang);
    }
    // Refresh dynamic UI labels that depend on active UI language
    if (lastExtractedData) {
      showData(lastExtractedData);
    } else if (lastStatusKind === "ready") {
      setStatus(tr("statusReady", "Bereit"));
    }
    updateLinkButton();
    updateOpenLocationButton();
  };

  btnDe?.addEventListener("click", (event) => {
    event.stopPropagation();
    applySelectedLanguage("de");
  });

  btnEn?.addEventListener("click", (event) => {
    event.stopPropagation();
    applySelectedLanguage("en");
  });
}

// ------------------------------------------------------
// Settings Menü
// ------------------------------------------------------
function initSettingsMenu() {
  const settingsIcon = document.getElementById("settingsIcon");
  const settingsMenu = document.getElementById("settingsMenu");
  if (!settingsIcon || !settingsMenu) return;

  const closeSettings = () => {
    settingsMenu.style.display = "none";
    document.querySelectorAll(".settings-desc-box").forEach(box => {
      box.style.display = "none";
    });
  };

  settingsIcon.addEventListener("click", event => {
    event.stopPropagation();
    const isVisible = settingsMenu.style.display === "block";
    if (isVisible) {
      closeSettings();
    } else {
      settingsMenu.style.display = "block";
      refreshLibraryDisplay();
    }
  });

  document.addEventListener("click", event => {
    if (!settingsMenu.contains(event.target) && event.target !== settingsIcon) {
      closeSettings();
    }
  });
}

async function initVersionBubble() {
  const versionElement = document.getElementById("versionNumber");
  const bubbleElement = document.getElementById("newVersionBubble");
  const manifest = chrome.runtime.getManifest();

  if (versionElement && manifest) {
    // Render version number cleanly without wiping out #newVersionBubble
    versionElement.textContent = manifest.version;
  }

  if (!bubbleElement || !manifest) return;

  const currentVersion = manifest.version;
  const { installedVersion } = await getStorage("installedVersion");

  if (!installedVersion) {
    await setStorage({ installedVersion: currentVersion });
    bubbleElement.style.display = "none";
    return;
  }

  if (installedVersion !== currentVersion) {
    bubbleElement.style.display = "block";
    if (versionElement) {
      const wrapRect = bubbleElement.parentElement?.getBoundingClientRect();
      const verRect = versionElement.getBoundingClientRect();
      if (wrapRect && verRect) {
        const verCenterFromWrapRight = wrapRect.right - (verRect.left + verRect.width / 2);
        bubbleElement.style.right = `${Math.round(verCenterFromWrapRight)}px`;
        bubbleElement.style.left = "auto";
        bubbleElement.style.transform = "translateX(50%)";
      }
    }
    await setStorage({ installedVersion: currentVersion });

    // Hide bubble on the first click anywhere in the sidepanel
    document.addEventListener("click", () => {
      bubbleElement.style.display = "none";
    }, { once: true });
  } else {
    bubbleElement.style.display = "none";
  }
}

// ======================================================
// Teil 2: Settings Initialisierungen (Storage)
// ======================================================

function initStrassentaubeSetting() {
  const checkbox = document.getElementById("enableStrassentaube");
  if (!checkbox) return;

  getStorage({ enableStrassentaube: true }).then(async data => {
    const currentSetting = data.enableStrassentaube;

    const rawData = await getStorage("enableStrassentaube");
    if (rawData.enableStrassentaube === undefined) {
      await setStorage({ enableStrassentaube: currentSetting });
      console.log("[eBird2Ornitho] Strassentaube-Standardwert (true) initial im Storage hinterlegt.");
    }

    checkbox.checked = currentSetting;
    strassentaubeEnabled = currentSetting;

    checkbox.addEventListener("change", async () => {
      strassentaubeEnabled = checkbox.checked;
      await setStorage({ enableStrassentaube: checkbox.checked });
    });
  });
}

function initHighCountSetting() {
  const checkbox = document.getElementById("enableHighCountString");
  const input = document.getElementById("highCountString");
  if (!checkbox || !input) return;

  const updateState = () => { input.disabled = !checkbox.checked; };

  chrome.storage.local.get(["enableHighCountString", "highCountString"], rawData => {
    if (rawData.enableHighCountString === undefined || rawData.highCountString === undefined) {
      chrome.storage.local.set({
        enableHighCountString: rawData.enableHighCountString !== undefined ? rawData.enableHighCountString : false,
        highCountString: rawData.highCountString !== undefined ? rawData.highCountString : ""
      });
      console.log("[eBird2Ornitho] High Count Defaults initial im Storage hinterlegt.");
    }

    checkbox.checked = rawData.enableHighCountString !== undefined ? rawData.enableHighCountString : false;
    input.value = rawData.highCountString !== undefined ? rawData.highCountString : "";
    updateState();
  });

  checkbox.addEventListener("change", () => {
    updateState();
    chrome.storage.local.set({ enableHighCountString: checkbox.checked });
  });

  input.addEventListener("input", () => {
    chrome.storage.local.set({ highCountString: input.value });
  });
}

function initEbirdSettings() {
  const checkbox = document.getElementById("includeSubspecies");
  const languageRow = document.getElementById("languageRow");
  const select = document.getElementById("languageSelect");
  if (!checkbox || !languageRow || !select) return;

  chrome.storage.local.get({ includeSubspecies: false, ebirdLang: "de" }, data => {
    chrome.storage.local.get(["includeSubspecies", "ebirdLang"], rawData => {
      if (rawData.includeSubspecies === undefined || rawData.ebirdLang === undefined) {
        chrome.storage.local.set({
          includeSubspecies: rawData.includeSubspecies !== undefined ? rawData.includeSubspecies : false,
          ebirdLang: rawData.ebirdLang !== undefined ? rawData.ebirdLang : "de"
        });
        console.log("[eBird2Ornitho] eBird-Settings Defaults initial im Storage hinterlegt.");
      }
    });

    checkbox.checked = data.includeSubspecies;
    select.value = data.ebirdLang;
    languageRow.style.display = data.includeSubspecies ? "flex" : "none";
  });

  checkbox.addEventListener("change", () => {
    languageRow.style.display = checkbox.checked ? "flex" : "none";
    chrome.storage.local.set({ includeSubspecies: checkbox.checked });
  });

  select.addEventListener("change", () => {
    chrome.storage.local.set({ ebirdLang: select.value });
  });
}

function initBreedingSetting() {
  const checkbox = document.getElementById("enableBreedingCodes");
  if (!checkbox) return;

  chrome.storage.local.get("enableBreedingCodes", rawData => {
    if (rawData.enableBreedingCodes === undefined) {
      chrome.storage.local.set({ enableBreedingCodes: true });
      console.log("[eBird2Ornitho] Breeding Codes Default initial im Storage hinterlegt.");
    }
    checkbox.checked = rawData.enableBreedingCodes ?? true;
  });

  checkbox.addEventListener("change", () => {
    chrome.storage.local.set({ enableBreedingCodes: checkbox.checked });
  });
}

function initCommentsSetting() {
  const checkbox = document.getElementById("includeComments");
  if (!checkbox) return;

  chrome.storage.local.get({ includeComments: true }, data => {
    chrome.storage.local.get("includeComments", rawData => {
      if (rawData.includeComments === undefined) {
        chrome.storage.local.set({ includeComments: data.includeComments });
        console.log("[eBird2Ornitho] Comments Default initial im Storage hinterlegt.");
      }
    });
    checkbox.checked = data.includeComments;
  });

  checkbox.addEventListener("change", () => {
    chrome.storage.local.set({ includeComments: checkbox.checked });
  });
}

async function inituseAtlasCodesCTSetting() {
  const checkbox = document.getElementById("useAtlasCodesCT");
  if (!checkbox) return;

  const { useAtlasCodesCT = false } = await getStorage({ useAtlasCodesCT: false });
  checkbox.checked = useAtlasCodesCT;

  checkbox.addEventListener("change", async () => {
    await setStorage({ useAtlasCodesCT: checkbox.checked });
    console.log(`[eBird2Ornitho] Option 'Atlascodes C/T ignorieren' geändert auf: ${checkbox.checked}`);
  });
}

async function initEbirdLabelsSetting() {
  const checkbox = document.getElementById("enableEbirdLabels");
  if (!checkbox) return;

  // Initialize default value in storage if not set yet
  const { enableEbirdLabels } = await getStorage("enableEbirdLabels");
  const initialValue = enableEbirdLabels !== undefined ? enableEbirdLabels : true;
  if (enableEbirdLabels === undefined) {
    await setStorage({ enableEbirdLabels: initialValue });
  }

  checkbox.checked = initialValue;

  checkbox.addEventListener("change", async () => {
    await setStorage({ enableEbirdLabels: checkbox.checked });
  });
}

// ======================================================
// Teil 3: Location Library, Feedback & Buttons
// ======================================================

const libExportArea = document.getElementById("libExportArea");
const libImportArea = document.getElementById("libImportArea");
const libCopyBtn = document.getElementById("libCopyBtn");
const libAppendBtn = document.getElementById("libAppendBtn");
const libReplaceBtn = document.getElementById("libReplaceBtn");

async function refreshLibraryDisplay() {
  if (!libExportArea) return;
  chrome.storage.local.get({ locationLinks: {} }, (result) => {
    libExportArea.value = JSON.stringify(result.locationLinks || {});
  });
}

function showBtnFeedback(btn, feedbackText) {
  const resolvedText = feedbackText || tr("feedbackDone", "Erledigt!");
  const originalText = btn.textContent;
  const originalBg = btn.style.backgroundColor;
  const originalColor = btn.style.color;

  btn.textContent = resolvedText;
  btn.style.backgroundColor = "#2b8a3e";
  btn.style.color = "white";

  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.backgroundColor = originalBg;
    btn.style.color = originalColor;
  }, 4000);
}

libCopyBtn?.addEventListener("click", async () => {
  if (!libExportArea || !libExportArea.value) return;
  try {
    await navigator.clipboard.writeText(libExportArea.value);
    showBtnFeedback(libCopyBtn, tr("feedbackCopied", "✓ Kopiert!"));
  } catch (err) {
    console.error("Fehler beim Kopieren:", err);
    lastStatusKind = "other";
    setStatus(tr("statusCopyFailed", "Kopieren fehlgeschlagen"));
  }
});

libAppendBtn?.addEventListener("click", () => {
  if (!libImportArea) return;
  const inputStr = libImportArea.value.trim();
  if (!inputStr) return;

  try {
    const newData = JSON.parse(inputStr);
    chrome.storage.local.get({ locationLinks: {} }, (result) => {
      const mergedLinks = { ...newData, ...result.locationLinks };
      chrome.storage.local.set({ locationLinks: mergedLinks }, () => {
        libImportArea.value = "";
        refreshLibraryDisplay();
        showBtnFeedback(libAppendBtn, tr("feedbackAppended", "Angefügt!"));
        if (typeof updateLinkButton === "function") updateLinkButton();
      });
    });
  } catch (e) {
    alert(tr("alertInvalidJsonImport", "Fehler beim Importieren: Bitte JSON-Format prüfen."));
  }
});

libReplaceBtn?.addEventListener("click", () => {
  if (!libImportArea) return;
  const inputStr = libImportArea.value.trim();
  if (!inputStr) return;

  if (!confirm(tr("confirmReplaceLibrary", "Wirklich alle Verknüpfungen in der Location Library überschreiben?"))) return;

  try {
    const newData = JSON.parse(inputStr);
    chrome.storage.local.set({ locationLinks: newData }, () => {
      libImportArea.value = "";
      refreshLibraryDisplay();
      showBtnFeedback(libReplaceBtn, tr("feedbackReplaced", "Ersetzt!"));
      if (typeof updateLinkButton === "function") updateLinkButton();
    });
  } catch (e) {
    alert(tr("alertInvalidJsonImport", "Fehler beim Importieren: Bitte JSON-Format prüfen."));
  }
});

// ======================================================
// Teil 4: Datenanzeige, Extraktion & Mapping
// ======================================================

function showData(data) {
  if (!data) return;
  lastExtractedData = data;
  const start = new Date(data.start);
  const end = new Date(data.end);

  const locationEl = document.getElementById("locationDisplay");
  if (locationEl) {
    locationEl.textContent = data.location || "—";
  }

  const dateTimeEl = document.getElementById("dateTimeDisplay");
  if (dateTimeEl) {
    const activeLang = typeof resolveLanguage === "function" ? resolveLanguage() : "de";
    const locale = activeLang === "en" ? "en-GB" : "de-DE";
    const formattedDate = start.toLocaleDateString(locale, { day: "2-digit", month: "2-digit", year: "numeric" });
    const formatTime = d => `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    const formattedTime = `${formatTime(start)} - ${formatTime(end)}`;

    dateTimeEl.textContent = `${formattedDate}, ${formattedTime}`;
  }

  const comment = document.getElementById("commentText");
  const commentRow = document.getElementById("commentRow");
  if (comment && commentRow) {
    if (data.comment && data.comment.trim()) {
      comment.textContent = data.comment;
      comment.classList.remove("empty");
      comment.style.display = "block";
      commentRow.style.display = "flex";
    } else {
      commentRow.style.display = "none";
      comment.style.display = "none";
    }
  }

  const speciesList = Array.isArray(data.speciesList) ? data.speciesList : [];
  const useSubspecies = document.getElementById("includeSubspecies")?.checked ?? false;
  const recognized = speciesList.filter(s => (useSubspecies ? s.speciesCode_eigen : s.speciesCode) != null).length;

  const speciesEl = document.getElementById("speciesCombined");
  if (speciesEl) {
    speciesEl.innerHTML = `<span class="${recognized === speciesList.length && speciesList.length > 0 ? "green" : "red"}">${recognized}</span>`;
  }

  lastStatusKind = "other";
  if (recognized === 0 && speciesList.length > 0) {
    const noSpeciesMsg = tr("statusNoSpeciesFound", "Keine Art gefunden");
    const helpTitle = tr("statusHelpTitle", "Hinweis anzeigen");
    const helpAlert = tr("alertNoSpeciesFoundHelp", 'Keine Art gefunden: Häufige Ursache ist eine falsche Sprachauswahl bei "Unterarten extrahieren". Prüfe die Einstellung oder deaktiviere die ganze Unterarten-Option.');
    setStatus(`${noSpeciesMsg} <span id="statusHelp" style="cursor:pointer; font-weight:bold; margin-left:4px;" title="${helpTitle}">[?]</span>`);
    document.getElementById("statusHelp")?.addEventListener("click", () => {
      alert(helpAlert);
    });
  } else {
    setStatus(tr("statusDataExtracted", "Daten erfolgreich extrahiert"));
  }

  const debug = document.getElementById("speciesDebug");
  if (debug) debug.textContent = JSON.stringify(speciesList, null, 2);
}

let speciesMap = null;
function loadSpeciesMap() {
  if (speciesMap) return speciesMap;

  speciesMap = {};
  const text = typeof ebirdNamesCsvData !== "undefined" ? ebirdNamesCsvData : "";

  text.split(/\r?\n/).filter(line => line.trim() && !line.startsWith("DE;")).forEach(line => {
    const [de, en, fr, code] = line.split(";").map(v => v.trim());
    if (de) speciesMap[`de:${de}`] = code;
    if (en) speciesMap[`en:${en}`] = code;
    if (fr) speciesMap[`fr:${fr}`] = code;
  });

  return speciesMap;
}

function loadBirdIdMap() {
  return typeof birdIdMap !== "undefined" ? birdIdMap : {};
}

function getEbirdLanguage() {
  return new Promise(resolve => {
    chrome.storage.local.get({ ebirdLang: "de" }, ({ ebirdLang }) => resolve(ebirdLang));
  });
}

async function extractEbirdData() {
  lastStatusKind = "other";
  setStatus(tr("statusReadingEbird", "eBird wird ausgelesen..."));
  ["failedSpeciesList", "failedAtlasList"].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.style.display = "none"; }
  });

  ["failedSpeciesItems", "failedAtlasItems"].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.innerHTML = ""; }
  });

  try {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab) { setStatus(tr("statusNoActiveTab", "Kein aktiver Tab")); return; }

    let data;
    try {
      data = await chrome.tabs.sendMessage(tab.id, { action: "extractEbird" });
    } catch (e) {
      await chrome.tabs.reload(tab.id);

      await new Promise((resolve) => {
        const listener = (tabId, changeInfo) => {
          if (tabId === tab.id && changeInfo.status === "complete") {
            chrome.tabs.onUpdated.removeListener(listener);
            resolve();
          }
        };
        chrome.tabs.onUpdated.addListener(listener);
      });

      await new Promise((resolve) => setTimeout(resolve, 500));
      data = await chrome.tabs.sendMessage(tab.id, { action: "extractEbird" });
    }

    if (!data) { setStatus(tr("statusNoDataFound", "Keine Daten gefunden")); return; }

    const speciesList = await chrome.tabs.sendMessage(tab.id, { action: "extractSpecies" }) || [];
    const lang = await getEbirdLanguage();
    const map = await loadSpeciesMap();
    const birdMap = await loadBirdIdMap();
    const includeSubspecies = document.getElementById("includeSubspecies")?.checked ?? false;

    const speciesWithCodes = speciesList.map(species => {
      const mappedCode = map[`${lang}:${species.name}`] || null;
      const baseCode = includeSubspecies ? mappedCode : species.speciesCode;
      return { ...species, speciesCode_eigen: mappedCode, birdID: baseCode ? birdMap[baseCode] || null : null };
    });

    data.speciesList = speciesWithCodes;
    data.coordinates = data.coordinates || null;
    data.location = data.location || null;

    showData(data);
    await setStorage({ ebirdData: data, speciesData: speciesWithCodes });
    updateOpenLocationButton();
  } catch (error) {
    console.error("eBird Extraktion Fehler:", error);
    setStatus(tr("statusReadError", "Fehler beim Auslesen"));
  }
}

// ======================================================
// Teil 5: Polygon / Point-in-Polygon Hilfsfunktionen
// ======================================================

function isPointInPolygon(point, vs) {
  const x = point[0], y = point[1];
  let inside = false;
  for (let i = 0, j = vs.length - 1; i < vs.length; j = i++) {
    const xi = vs[i][0], yi = vs[i][1];
    const xj = vs[j][0], yj = vs[j][1];

    const intersect = ((yi > y) !== (yj > y)) &&
        (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function isPointInCountry(lat, lon, countryData) {
  if (!countryData.polygons) return false;
  return countryData.polygons.some(polygon => isPointInPolygon([lon, lat], polygon));
}

function loadCountryData() {
  return typeof countryDataCache !== "undefined" ? countryDataCache : {};
}

// ======================================================
// Teil 6: Ornitho Actions & Visibility Guards
// ======================================================

async function insertMetadata() {
  lastStatusKind = "other";
  setStatus(tr("statusInsertingMetadata", "Metadaten werden eingefügt..."));
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const result = await chrome.tabs.sendMessage(tab.id, { action: "fillFromStorage" });
    setStatus(
      result?.success
        ? tr("statusMetadataInserted", "Metadaten erfolgreich eingefügt")
        : tr("statusMetadataInsertFailed", "Metadaten einfügen fehlgeschlagen")
    );
  } catch (error) {
    const statusEl = document.getElementById("status");
    const transferringText = tr("statusTransferringSpecies", "Arten werden eingefügt...");
    if (statusEl?.textContent !== transferringText && statusEl?.textContent !== "Arten werden eingefügt...") {
      setStatus(tr("statusMetadataInsertError", "Fehler beim Einfügen der Metadaten"));
    }
  }
}

async function transferSpecies() {
  const filterCheckbox = document.getElementById("toggleEmptySpecies");
  if (filterCheckbox && filterCheckbox.checked) {
    filterCheckbox.checked = false;
    filterCheckbox.dispatchEvent(new Event("change"));
  }

  if (filterCheckbox) filterCheckbox.disabled = true;
  const switchLabel = document.querySelector('.switch-label');
  if (switchLabel) {
    switchLabel.style.color = '#888888';
  }

  lastStatusKind = "other";
  setStatus(tr("statusTransferringSpecies", "Arten werden eingefügt..."));
  const { speciesData = [] } = await getStorage({ speciesData: [] });

  ["failedSpeciesList", "failedAtlasList"].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.style.display = "none"; }
  });

  ["failedSpeciesItems", "failedAtlasItems"].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.innerHTML = ""; }
  });

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const result = await chrome.tabs.sendMessage(tab.id, { action: "transferSpeciesToOrnitho", speciesData });
    if (!result) { setStatus(tr("statusNoOrnithoResponse", "Keine Antwort von Ornitho")); return; }

    const failedCount = result.failed?.length || 0;
    const transferredCount = speciesData.length - failedCount;
    setStatus(
      tr(
        "statusSpeciesTransferredSummary",
        (done, total) => `${done} von ${total} Arten erfolgreich eingefügt`,
        transferredCount,
        speciesData.length
      )
    );

    if (failedCount > 0 && document.getElementById("failedSpeciesItems")) {
      document.getElementById("failedSpeciesItems").innerHTML = result.failed.map(s => `${s.name} (${s.count})`).join("<br>");
      document.getElementById("failedSpeciesList").style.display = "flex";
    }
    if (result.atlasFailed?.length && document.getElementById("failedAtlasItems")) {
      const fallbackErr = tr("fallbackErrorMessage", "Fehler");
      document.getElementById("failedAtlasItems").innerHTML = result.atlasFailed.map(item => item.name && item.code ? `${item.name} (${item.code})` : item.message || fallbackErr).join("<br>");
      document.getElementById("failedAtlasList").style.display = "flex";
    }
  } catch (error) {
    setStatus(tr("statusTransferSpeciesFailed", "Arten einfügen fehlgeschlagen"));
  }

  if (filterCheckbox) filterCheckbox.disabled = false;
  if (switchLabel) {
    switchLabel.style.color = '#111111';
  }
}

async function updateLinkButton(forcedUrl = null) {
  const button = document.getElementById("linkBtn");
  if (!button) return;

  try {
    let url = forcedUrl || (await chrome.tabs.query({ active: true, lastFocusedWindow: true }))[0]?.url;

    if (url && url.includes("index.php?m_id=1423&wizard_target=daily")) {
      button.style.display = "block";
      const { ebirdData, locationLinks = {} } = await getStorage(["ebirdData", "locationLinks"]);
      if (ebirdData?.location && locationLinks[ebirdData.location] === url) {
        button.textContent = tr("btnUnlinkLocation", "Verknüpfung mit eBird Location aufheben");
        button.dataset.mode = "unlink";
      } else {
        button.textContent = tr("btnLinkOrnithoLocation", "Ornitho Location mit eBird verknüpfen");
        button.dataset.mode = "link";
      }
    } else {
      console.log("not ornitho");
      button.style.display = "none";
    }
  } catch (error) {
    console.log("Error");
    button.style.display = "none";
  }
}

async function updateTransferButton(forcedUrl = null) {
  const transferButton = document.getElementById("transferSpeciesBtn");
  const emptySpeciesCard = document.getElementById("toggleEmptySpeciesCard");
  const failedAtlasList = document.getElementById("failedAtlasList");
  const failedSpeciesList = document.getElementById("failedSpeciesList");

  if (!transferButton && !emptySpeciesCard) return;

  try {
    let url = forcedUrl || (await chrome.tabs.query({ active: true, lastFocusedWindow: true }))[0]?.url || "";
    if (!url || url.startsWith("chrome://") || url.startsWith("edge://") || url === "about:blank") {
      if (transferButton) transferButton.style.display = "none";
      if (emptySpeciesCard) emptySpeciesCard.style.display = "none";
      if (failedAtlasList) failedAtlasList.style.display = "none";
      if (failedSpeciesList) failedSpeciesList.style.display = "none";
      return;
    }

    const isOldPattern = url.includes("index.php?m_id=1423&wizard_current_state=daily");
    const isNewPattern = /wizard_id=\d+.*wizard_target=daily_list/.test(url);
    const isValid = isOldPattern || isNewPattern;
    const displayStyle = isValid ? "flex" : "none";

    if (transferButton) transferButton.style.display = isValid ? "block" : "none";
    if (emptySpeciesCard) emptySpeciesCard.style.display = displayStyle;

    if (!isValid) {
      if (failedAtlasList) failedAtlasList.style.display = "none";
      if (failedSpeciesList) failedSpeciesList.style.display = "none";
    }
  } catch (error) {
    console.error(error);
  }
}

async function linkLocation() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const button = document.getElementById("linkBtn");
    const { ebirdData } = await getStorage("ebirdData");

    if (!ebirdData?.location) {
      alert(tr("alertMissingEbirdLocation", "Keine eBird-Location vorhanden. Bitte zuerst eBird-Daten auslesen."));
      return;
    }

    const location = ebirdData.location;
    const { locationLinks = {} } = await getStorage("locationLinks");

    lastStatusKind = "other";
    if (button && button.dataset.mode === "unlink") {
      delete locationLinks[location];
      await setStorage({ locationLinks });
      setStatus(tr("statusLinkDeleted", (loc) => `Verknüpfung gelöscht: ${loc}`, location));
    } else {
      locationLinks[location] = tab?.url;
      await setStorage({ locationLinks });
      setStatus(tr("statusLinkCreated", (loc) => `Verknüpfung erstellt: ${loc}`, location));
    }

    await updateLinkButton(tab?.url);
    updateOpenLocationButton();
  } catch (error) {
    console.error(error);
  }
}

async function updateOpenLocationButton() {
  const openButton = document.getElementById("openLocationBtn");
  const mapBtnContainer = document.getElementById("ornithoMapBtnContainer");

  const { ebirdData, locationLinks = {} } = await getStorage(["ebirdData", "locationLinks"]);
  const hasLink = ebirdData?.location && locationLinks[ebirdData.location];
  const hasCoordinates = !!ebirdData?.coordinates?.lat && !!ebirdData?.coordinates?.lon;

  if (openButton) openButton.style.display = hasLink ? "flex" : "none";

  if (mapBtnContainer) {
    mapBtnContainer.innerHTML = "";

    if (hasCoordinates) {
      const lat = ebirdData.coordinates.lat;
      const lon = ebirdData.coordinates.lon;
      const countries = await loadCountryData();

      const matchedCodes = Object.keys(countries).filter(code => {
        return isPointInCountry(lat, lon, countries[code]);
      });

      matchedCodes.forEach(code => {
        const countryInfo = countries[code];
        const btn = document.createElement("button");
        btn.className = "ornitho-map-btn";

        let domain = code;
        try {
          domain = new URL(countryInfo.url).hostname.replace(/^www\./, '');
        } catch (e) {
          console.warn(`Ungültige URL für ${code}:`, countryInfo.url);
        }

        btn.title = tr("btnOpenMapTitle", (dom) => `Karte in ${dom} öffnen`, domain);
        btn.textContent = code;

        btn.addEventListener("click", () => {
          const targetUrl = `${countryInfo.url}${lat},${lon}`;
          chrome.tabs.create({ url: targetUrl });
        });

        mapBtnContainer.appendChild(btn);
      });
    }
  }
}

async function openLocation() {
  const { ebirdData, locationLinks = {} } = await getStorage(["ebirdData", "locationLinks"]);
  const url = locationLinks[ebirdData?.location];
  if (!url) return;

  lastStatusKind = "other";
  setStatus(tr("statusLoadingOrnitho", "Ornitho laden..."));
  chrome.tabs.create({ url }, (tab) => {
    chrome.tabs.onUpdated.addListener(function listenForLoad(tabId, changeInfo) {
      if (tabId === tab.id && changeInfo.status === "complete") {
        chrome.tabs.onUpdated.removeListener(listenForLoad);
        setStatus(tr("statusTabLoadedInsertingMetadata", "Tab geladen. Füge Metadaten automatisch ein..."));
        setTimeout(async () => {
          try {
            const result = await chrome.tabs.sendMessage(tab.id, { action: "fillFromStorage" });
            setStatus(
              result?.success
                ? tr("statusOpenedAndInserted", "Erfolgreich geöffnet und Metadaten eingefügt")
                : tr("statusAutoInsertFailed", "Automatisch einfügen fehlgeschlagen.")
            );
          } catch (error) {
            setStatus(tr("statusAutoInsertError", "Fehler beim automatischen Einfügen"));
          }
        }, 200);
      }
    });
  });
}

function getAtlasMap(country) {
  try {
    const text = typeof breedingCodeCsvData !== "undefined" ? breedingCodeCsvData : "";
    const lines = text.split(/\r?\n/).filter(line => line.trim());
    if (!lines.length) return {};

    const headers = lines[0].split(";").map(h => h.trim());
    const countryIndex = headers.indexOf(country);
    const ebirdIndex = headers.indexOf("ebirdEU");
    if (countryIndex === -1 || ebirdIndex === -1) return {};

    const map = {};
    lines.slice(1).forEach(line => {
      const parts = line.split(";").map(x => x.trim());
      const ebirdCode = parts[ebirdIndex];
      const atlasCode = parts[countryIndex];
      if (ebirdCode && atlasCode && atlasCode !== "-") map[ebirdCode] = atlasCode;
    });
    return map;
  } catch (error) {
    return {};
  }
}

function initSpeciesFilter() {
  const checkbox = document.getElementById("toggleEmptySpecies");
  if (!checkbox) return;
  checkbox.addEventListener("change", event => {
    chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
      if (tabs[0]) chrome.tabs.sendMessage(tabs[0].id, { action: "toggleYellow", checked: event.target.checked });
    });
  });
}

document.querySelectorAll(".help-circle-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-target");
    const descBox = document.getElementById(targetId);
    if (!descBox) return;

    const isVisible = descBox.style.display === "block";

    document.querySelectorAll(".settings-desc-box").forEach(box => {
      box.style.display = "none";
    });

    descBox.style.display = isVisible ? "none" : "block";
  });
});

function initActionButtons() {
  document.getElementById("extractBtn")?.addEventListener("click", extractEbirdData);
  document.getElementById("insertBtn")?.addEventListener("click", insertMetadata);
  document.getElementById("transferSpeciesBtn")?.addEventListener("click", transferSpecies);
  document.getElementById("linkBtn")?.addEventListener("click", linkLocation);
  document.getElementById("openLocationBtn")?.addEventListener("click", openLocation);
}

// ======================================================
// Teil 7: Initialisierung & Main Loop
// ======================================================

async function init() {
  console.log("[eBird2Ornitho] Sidepanel geladen: init() startet.");

  if (typeof loadSavedUiLanguage === "function") {
    await loadSavedUiLanguage();
  }

  const manifest = chrome.runtime.getManifest();
  const versionElement = document.getElementById('extensionVersion');
  if (versionElement && manifest) {
    versionElement.textContent = `ebird2ornitho ${manifest.version}\t`;
    versionElement.style.whiteSpace = "pre";
  }

  hideOpenLocationButton();
  await clearEbirdSessionData();

  initMenuLanguageSwitch();
  initSettingsMenu();
  await initStrassentaubeSetting();
  await inituseAtlasCodesCTSetting();
  await initEbirdLabelsSetting();
  initHighCountSetting();
  initEbirdSettings();
  initBreedingSetting();
  initCommentsSetting();
  await initVersionBubble();

  initActionButtons();
  initSpeciesFilter();

  const card = document.getElementById("toggleEmptySpeciesCard");
  if (card) card.style.display = "none";
  document.getElementById("transferSpeciesBtn")?.addEventListener("click", () => { if (card) card.style.display = "flex"; });

  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "getAtlasMap" && message.country) {
      const result = getAtlasMap(message.country);
      sendResponse(result);
    }
  });

  updateLinkButton();
  updateTransferButton();

  async function refreshActiveTabState() {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (tab?.url) {
        updateLinkButton(tab.url);
        updateTransferButton(tab.url);
      }
    } catch (e) {
      console.error(e);
    }
  }

  chrome.tabs.onActivated.addListener(async () => {
    setTimeout(refreshActiveTabState, 50);
  });

  chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (tab.active && (changeInfo.url || changeInfo.status === "complete")) {
      if (tab.url) {
        updateLinkButton(tab.url);
        updateTransferButton(tab.url);
      }
    }
  });

  chrome.windows.onFocusChanged.addListener((windowId) => {
    if (windowId !== chrome.windows.WINDOW_ID_NONE) {
      refreshActiveTabState();
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

document.addEventListener('DOMContentLoaded', () => {
  const zoomInBtn = document.getElementById('zoomInBtn');
  const zoomOutBtn = document.getElementById('zoomOutBtn');

  const zoomSteps = [0.8, 0.9, 1.0, 1.1, 1.25];

  function getCurrentZoomIndex(currentVal) {
    const num = parseFloat(currentVal);
    let closestIdx = 2;
    let minDiff = Infinity;
    zoomSteps.forEach((step, idx) => {
      const diff = Math.abs(step - num);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    return closestIdx;
  }

  function applyZoom(val) {
    const roundedVal = Math.round(val * 100) / 100;
    document.documentElement.style.setProperty('--zoom-factor', roundedVal);
    localStorage.setItem('panelZoom', roundedVal);
  }

  const savedZoom = localStorage.getItem('panelZoom');
  if (savedZoom) {
    applyZoom(savedZoom);
  }

  if (zoomInBtn) {
    zoomInBtn.addEventListener('click', () => {
      const currentVal = getComputedStyle(document.documentElement).getPropertyValue('--zoom-factor').trim() || '1.0';
      let idx = getCurrentZoomIndex(currentVal);
      if (idx < zoomSteps.length - 1) {
        idx++;
        applyZoom(zoomSteps[idx]);
      }
    });
  }

  if (zoomOutBtn) {
    zoomOutBtn.addEventListener('click', () => {
      const currentVal = getComputedStyle(document.documentElement).getPropertyValue('--zoom-factor').trim() || '1.0';
      let idx = getCurrentZoomIndex(currentVal);
      if (idx > 0) {
        idx--;
        applyZoom(zoomSteps[idx]);
      }
    });
  }
});




function translateAllSidepanelElements(lang) {
  // Directly translate every element carrying data-i18n* attributes in the sidepanel document
  // Normalize target UI language ("de", "en", or "fr"), defaulting to "de"
  const normalized = (lang === "en" || lang === "fr") ? lang : "de";
  const dict = (typeof TRANSLATIONS !== "undefined" && TRANSLATIONS[normalized]) ? TRANSLATIONS[normalized] : null;
  const fallback = (typeof TRANSLATIONS !== "undefined" && TRANSLATIONS.de) ? TRANSLATIONS.de : null;

  const getStr = (key) => {
    if (!key) return null;
    if (dict && typeof dict[key] === "string") return dict[key];
    if (fallback && typeof fallback[key] === "string") return fallback[key];
    return null;
  };

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const str = getStr(el.getAttribute("data-i18n"));
    if (str !== null) el.textContent = str;
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const str = getStr(el.getAttribute("data-i18n-html"));
    if (str !== null) el.innerHTML = str;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const str = getStr(el.getAttribute("data-i18n-placeholder"));
    if (str !== null) el.setAttribute("placeholder", str);
  });

  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const str = getStr(el.getAttribute("data-i18n-title"));
    if (str !== null) {
      el.setAttribute("title", str);
      if (el.hasAttribute("alt")) el.setAttribute("alt", str);
    }
  });
}

function triggerUiLanguageSwitch(lang) {
  // Switch UI language ("de" or "en"), persist preference, and translate all DOM elements
  // Normalize target UI language ("de", "en", or "fr"), defaulting to "de"
  const normalized = (lang === "en" || lang === "fr") ? lang : "de";
  if (typeof currentUiLanguage !== "undefined") {
    currentUiLanguage = normalized;
  }

  try {
    localStorage.setItem("uiLanguage", normalized);
  } catch (_) {}

  try {
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ uiLanguage: normalized });
    }
  } catch (_) {}

  if (typeof applyHtmlTranslations === "function") {
    applyHtmlTranslations(document, normalized);
  }
  translateAllSidepanelElements(normalized);

  if (document.documentElement) {
    document.documentElement.lang = normalized;
  }

  syncAllLangButtons(normalized);

  if (typeof lastExtractedData !== "undefined" && lastExtractedData) {
    showData(lastExtractedData);
  } else if (typeof lastStatusKind !== "undefined" && lastStatusKind === "ready") {
    const readyText = (typeof TRANSLATIONS !== "undefined" && TRANSLATIONS[normalized]?.statusReady)
      ? TRANSLATIONS[normalized].statusReady
      : (normalized === "en" ? "Ready" : (normalized === "fr" ? "Prêt" : "Bereit"));
    setStatus(readyText);
  }
  if (typeof updateLinkButton === "function") updateLinkButton();
  if (typeof updateOpenLocationButton === "function") updateOpenLocationButton();
}


function initAccordionSections() {
  // Toggle accordion sections inside the settings menu
  const sections = document.querySelectorAll("#settingsMenu .accordion-section");
  sections.forEach((section) => {
    const header = section.querySelector(".accordion-header");
    if (!header || header.dataset.accordionBound) return;
    header.dataset.accordionBound = "1";

    header.addEventListener("click", (event) => {
      event.stopPropagation();
      const willOpen = !section.classList.contains("open");
      section.classList.toggle("open", willOpen);
      header.setAttribute("aria-expanded", String(willOpen));
      if (willOpen && section.dataset.accordion === "library" && typeof refreshLibraryDisplay === "function") {
        refreshLibraryDisplay();
      }
    });
  });
}

function syncAllLangButtons(normalizedLang) {
  // Sync active state across both header and accordion language buttons
  document.querySelectorAll("[data-lang], [data-lang-menu]").forEach((btn) => {
    const btnLang = btn.getAttribute("data-lang") || btn.getAttribute("data-lang-menu");
    const isActive = btnLang === normalizedLang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

function bindLanguageSwitcherButtonsNow() {
  // Bind DE/EN/FR buttons immediately and apply default German ("de") when no language is stored
  const btnDe = document.getElementById("langBtnDe");
  const btnEn = document.getElementById("langBtnEn");
  const btnFr = document.getElementById("langBtnFr");

  if (btnDe && !btnDe.dataset.langBound) {
    btnDe.dataset.langBound = "1";
    btnDe.addEventListener("click", (e) => {
      e.stopPropagation();
      triggerUiLanguageSwitch("de");
    });
  }
  if (btnEn && !btnEn.dataset.langBound) {
    btnEn.dataset.langBound = "1";
    btnEn.addEventListener("click", (e) => {
      e.stopPropagation();
      triggerUiLanguageSwitch("en");
    });
  }
  if (btnFr && !btnFr.dataset.langBound) {
    btnFr.dataset.langBound = "1";
    btnFr.addEventListener("click", (e) => {
      e.stopPropagation();
      triggerUiLanguageSwitch("fr");
    });
  }

  let initialLang = "de";
  try {
    const stored = localStorage.getItem("uiLanguage");
    if (stored === "en" || stored === "fr" || stored === "de") {
      initialLang = stored;
    }
  } catch (_) {}

  document.querySelectorAll("[data-lang-menu]").forEach((btn) => {
    if (btn.dataset.langMenuBound) return;
    btn.dataset.langMenuBound = "1";
    const targetLang = btn.getAttribute("data-lang-menu");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      triggerUiLanguageSwitch(targetLang);
    });
  });

  initAccordionSections();

  if (btnDe || btnEn || btnFr) {
    triggerUiLanguageSwitch(initialLang);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bindLanguageSwitcherButtonsNow);
} else {
  bindLanguageSwitcherButtonsNow();
}
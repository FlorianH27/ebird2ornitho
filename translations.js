// Central translation dictionary for extension UI and content scripts
const TRANSLATIONS = {
    de: {
        // content_check.js
        softBlockWarning: "Wurden alle erforderlichen Brutzeitcodes ausgefüllt? Nochmaliges Speichern ignoriert diese Warnung",
        hardBlockWarning: "Bitte alle erforderlichen Atlas-/Brutzeitcodes ausfüllen!",
        missingChecklistIdLog: "[eBird2Ornitho] Keine verknüpfte Checklisten-ID im Formular gefunden. Keine Speicherung.",
        checklistSavedLog: "[eBird2Ornitho] Checklisten-ID erfolgreich und tab-sicher zur Speicherliste hinzugefügt:",

        // content_ebird.js
        noDateFallback: "(kein Datum)",

        // content_imported.js
        removeLabelTitle: "Label entfernen",
        savedBadgeText: "VON EBIRD2ORNITHO ÜBERTRAGEN",
        markTransferredTitle: "Als übertragen markieren",
        unsavedBadgeText: "EBIRD2ORNITHO",

        // content_map.js
        zoomVicinity: (location) => `[auf Umgebung von ${location} zoomen]`,
        zoomCoordinates: (location) => `[auf Koordinaten von ${location} zoomen]`,

        // content_species.js
        ambiguousSpeciesTitle: (speciesName) => `Die Art <strong style="font-weight: bold;">${speciesName}</strong> ist mehrdeutig`,
        ambiguousSpeciesPrompt: "Wähle die passende Art aus, die eingefügt werden soll.",
        atlasNotImplemented: "Atlascodes für dieses Portal nicht implementiert",
        transferredSpeciesCount: (count) => `${count} Arten übertragen`
    },
    en: {
        // content_check.js
        softBlockWarning: "Have all required breeding codes been filled in? Saving again will ignore this warning",
        hardBlockWarning: "Please fill in all required atlas/breeding codes!",
        missingChecklistIdLog: "[eBird2Ornitho] No linked checklist ID found in the form. Skipping save.",
        checklistSavedLog: "[eBird2Ornitho] Checklist ID successfully and tab-safely added to saved list:",

        // content_ebird.js
        noDateFallback: "(no date)",

        // content_imported.js
        removeLabelTitle: "Remove label",
        savedBadgeText: "TRANSFERRED BY EBIRD2ORNITHO",
        markTransferredTitle: "Mark as transferred",
        unsavedBadgeText: "EBIRD2ORNITHO",

        // content_map.js
        zoomVicinity: (location) => `[zoom to vicinity of ${location}]`,
        zoomCoordinates: (location) => `[zoom to coordinates of ${location}]`,

        // content_species.js
        ambiguousSpeciesTitle: (speciesName) => `The species <strong style="font-weight: bold;">${speciesName}</strong> is ambiguous`,
        ambiguousSpeciesPrompt: "Select the matching species to insert.",
        atlasNotImplemented: "Atlas codes not implemented for this portal",
        transferredSpeciesCount: (count) => `${count} species transferred`
    }
};

function resolveLanguage(overrideLang) {
    // Normalize language tag (e.g. "en-US" -> "en") and fall back to "en"
    const rawLang = overrideLang ||
        (typeof chrome !== "undefined" && chrome.i18n?.getUILanguage ? chrome.i18n.getUILanguage() : navigator.language) ||
        "en";
    const normalized = String(rawLang).toLowerCase().split("-")[0];
    return TRANSLATIONS[normalized] ? normalized : "en";
}

function t(key, ...args) {
    const lang = resolveLanguage();
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    const fallbackDict = TRANSLATIONS.en;
    const template = dict[key] ?? fallbackDict[key] ?? key;

    if (typeof template === "function") {
        return template(...args);
    }
    return template;
}
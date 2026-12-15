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
        transferredSpeciesCount: (count) => `${count} Arten übertragen`,

        // sidepanel.html
        settingsLanguageSection: "Sprache",
        statusReady: "Bereit",
        settingsTitle: "Einstellungen",
        settingsAdvancedSection: "Erweiterte Einstellungen",
        settingEbirdLabelsTitle: "Übertragene Checklisten markieren",
        settingEbirdLabelsDesc: "Zeigt auf eBird ein Label an, ob die Checkliste bereits mit ebird2ornitho übertragen wurde.",
        settingStrassentaubeTitle: "Felsen- immer als Straßentaube erfassen",
        settingStrassentaubeDesc: 'Dadurch wird Felsentaube (Straßentaube) auch bei deaktiviertem "Unterarten extrahieren" als Straßentaube erfasst.',
        settingAtlasCTTitle: "Brutzeitcodes C und T übernehmen",
        settingAtlasCTDescHtml: 'Je nach Ornitho-Portal sollte diese Option nur aktiviert sein, wenn die <a href="https://support.ebird.org/de/support/solutions/articles/48000837520-brutzeit-und-verhaltenscodes-in-ebird#anchorDefinitions" target="_blank" title="Definitionen ansehen" class="external-link-icon" style="color: blue; text-decoration: underline;">Codes C und T</a> für das Verhalten von PAAREN verwendet werden.',
        highCountPlaceholder: "Standard High-Count Text",
        settingHighCountDesc: 'Kommentare, die diesen Text enthalten, werden trotz aktiviertem "Kommentare extrahieren" NICHT erfasst. Durch Komma separiert können mehrere Texte verwendet werden. Ein Text in Anführungszeichen muss dem Kommentar exakt entsprechen. z.B. "Normal", Minimum',
        settingsLocationLibrarySection: "Location Library",
        libExistingLinks: "Bestehende Verknüpfungen:",
        libCopyBtn: "Location Library kopieren",
        libImportLinks: "Verknüpfungen importieren:",
        libImportPlaceholder: '{"eBird Ort": "Ornitho URL"}',
        libAppendBtn: "An Library anfügen",
        libReplaceBtn: "Library Ersetzen",
        optIncludeSubspecies: "Unterarten extrahieren",
        optSpeciesLanguageLabel: "Sprache eBird-Artnamen:",
        langGerman: "Deutsch",
        langEnglish: "Englisch",
        langFrench: "Französisch",
        optIncludeComments: "Kommentare extrahieren",
        optEnableBreedingCodes: "Atlas-/Brutzeitcodes extrahieren",
        btnExtractData: "Daten von eBird erfassen",
        lblLocation: "Ort:",
        lblDateTime: "Datum & Zeit:",
        lblChecklistComment: "Checklisten-Kommentar:",
        txtNoChecklistComment: "(Kein Checklisten-Kommentar)",
        lblTaxaCount: "Anzahl Taxa gefunden:",
        btnInsertMetadata: "Metadaten einfügen",
        btnOpenLocationTitle: "Benutzerdefinierte Ornitho-Seite öffnen",
        btnLinkLocation: "Aktuellen Ort mit eBird Location verknüpfen",
        btnTransferSpecies: "Arten in Ornitho einfügen",
        switchHideEmptySpecies: "Leere Arten ausblenden",
        failedSpeciesHeader: "Manuell einzufügende Arten:",
        failedAtlasHeader: "Manuell einzufügende Atlas-/Brutzeitcodes:",
        footerChangelogTitle: "Änderungsprotokoll",
        footerNewVersion: "Neue Version",
        footerZoomOutTitle: "Verkleinern",
        footerZoomInTitle: "Vergrößern",
        footerBugReportTitle: "Bug melden",

        // sidepanel.js
        feedbackDone: "Erledigt!",
        feedbackCopied: "✓ Kopiert!",
        statusCopyFailed: "Kopieren fehlgeschlagen",
        feedbackAppended: "Angefügt!",
        feedbackReplaced: "Ersetzt!",
        alertInvalidJsonImport: "Fehler beim Importieren: Bitte JSON-Format prüfen.",
        confirmReplaceLibrary: "Wirklich alle Verknüpfungen in der Location Library überschreiben?",
        statusNoSpeciesFound: "Keine Art gefunden",
        statusHelpTitle: "Hinweis anzeigen",
        alertNoSpeciesFoundHelp: 'Keine Art gefunden: Häufige Ursache ist eine falsche Sprachauswahl bei "Unterarten extrahieren". Prüfe die Einstellung oder deaktiviere die ganze Unterarten-Option.',
        statusDataExtracted: "Daten erfolgreich extrahiert",
        statusReadingEbird: "eBird wird ausgelesen...",
        statusNoActiveTab: "Kein aktiver Tab",
        statusNoDataFound: "Keine Daten gefunden",
        statusReadError: "Fehler beim Auslesen",
        statusInsertingMetadata: "Metadaten werden eingefügt...",
        statusMetadataInserted: "Metadaten erfolgreich eingefügt",
        statusMetadataInsertFailed: "Metadaten einfügen fehlgeschlagen",
        statusMetadataInsertError: "Fehler beim Einfügen der Metadaten",
        statusTransferringSpecies: "Arten werden eingefügt...",
        statusNoOrnithoResponse: "Keine Antwort von Ornitho",
        statusSpeciesTransferredSummary: (transferred, total) => `${transferred} von ${total} Arten erfolgreich eingefügt`,
        fallbackErrorMessage: "Fehler",
        statusTransferSpeciesFailed: "Arten einfügen fehlgeschlagen",
        btnUnlinkLocation: "Verknüpfung mit eBird Location aufheben",
        btnLinkOrnithoLocation: "Ornitho Location mit eBird verknüpfen",
        alertMissingEbirdLocation: "Keine eBird-Location vorhanden. Bitte zuerst eBird-Daten auslesen.",
        statusLinkDeleted: (location) => `Verknüpfung gelöscht: ${location}`,
        statusLinkCreated: (location) => `Verknüpfung erstellt: ${location}`,
        btnOpenMapTitle: (domain) => `Karte in ${domain} öffnen`,
        statusLoadingOrnitho: "Ornitho laden...",
        statusTabLoadedInsertingMetadata: "Tab geladen. Füge Metadaten automatisch ein...",
        statusOpenedAndInserted: "Erfolgreich geöffnet und Metadaten eingefügt",
        statusAutoInsertFailed: "Automatisch einfügen fehlgeschlagen.",
        statusAutoInsertError: "Fehler beim automatischen Einfügen"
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
        transferredSpeciesCount: (count) => `${count} species transferred`,

        // sidepanel.html
        settingsLanguageSection: "Language",
        statusReady: "Ready",
        settingsTitle: "Settings",
        settingsAdvancedSection: "Advanced Settings",
        settingEbirdLabelsTitle: "Mark transferred checklists",
        settingEbirdLabelsDesc: "Displays a badge on eBird indicating whether the checklist has already been transferred with ebird2ornitho.",
        settingStrassentaubeTitle: "Always record Rock Pigeon as Feral Pigeon",
        settingStrassentaubeDesc: 'Records Rock Pigeon (Feral Pigeon) as Feral Pigeon even when "Extract subspecies" is disabled.',
        settingAtlasCTTitle: "Include breeding codes C and T",
        settingAtlasCTDescHtml: 'Depending on the Ornitho portal, only enable this option if <a href="https://support.ebird.org/en/support/solutions/articles/48000837520-ebird-breeding-and-behavior-codes#anchorDefinitions" target="_blank" title="View definitions" class="external-link-icon" style="color: blue; text-decoration: underline;">codes C and T</a> are used for the behavior of PAIRS.',
        highCountPlaceholder: "Default high-count text",
        settingHighCountDesc: 'Comments containing this text will NOT be recorded even when "Extract comments" is enabled. Multiple terms can be separated by commas. Text in quotes must match the comment exactly, e.g. "Normal", Minimum',
        settingsLocationLibrarySection: "Location Library",
        libExistingLinks: "Existing links:",
        libCopyBtn: "Copy Location Library",
        libImportLinks: "Import links:",
        libImportPlaceholder: '{"eBird Location": "Ornitho URL"}',
        libAppendBtn: "Append to Library",
        libReplaceBtn: "Replace Library",
        optIncludeSubspecies: "Extract subspecies",
        optSpeciesLanguageLabel: "eBird species name language:",
        langGerman: "German",
        langEnglish: "English",
        langFrench: "French",
        optIncludeComments: "Extract comments",
        optEnableBreedingCodes: "Extract atlas/breeding codes",
        btnExtractData: "Extract data from eBird",
        lblLocation: "Location:",
        lblDateTime: "Date & Time:",
        lblChecklistComment: "Checklist comment:",
        txtNoChecklistComment: "(No checklist comment)",
        lblTaxaCount: "Taxa found:",
        btnInsertMetadata: "Insert metadata",
        btnOpenLocationTitle: "Open custom Ornitho page",
        btnLinkLocation: "Link current location with eBird location",
        btnTransferSpecies: "Insert species into Ornitho",
        switchHideEmptySpecies: "Hide empty species",
        failedSpeciesHeader: "Species to insert manually:",
        failedAtlasHeader: "Atlas/breeding codes to insert manually:",
        footerChangelogTitle: "Changelog",
        footerNewVersion: "New version",
        footerZoomOutTitle: "Zoom out",
        footerZoomInTitle: "Zoom in",
        footerBugReportTitle: "Report a bug",

        // sidepanel.js
        feedbackDone: "Done!",
        feedbackCopied: "✓ Copied!",
        statusCopyFailed: "Copy failed",
        feedbackAppended: "Appended!",
        feedbackReplaced: "Replaced!",
        alertInvalidJsonImport: "Import error: Please check the JSON format.",
        confirmReplaceLibrary: "Really overwrite all links in the Location Library?",
        statusNoSpeciesFound: "No species found",
        statusHelpTitle: "Show hint",
        alertNoSpeciesFoundHelp: 'No species found: A common cause is an incorrect language selection under "Extract subspecies". Check the setting or disable the subspecies option completely.',
        statusDataExtracted: "Data extracted successfully",
        statusReadingEbird: "Reading eBird...",
        statusNoActiveTab: "No active tab",
        statusNoDataFound: "No data found",
        statusReadError: "Error while reading",
        statusInsertingMetadata: "Inserting metadata...",
        statusMetadataInserted: "Metadata inserted successfully",
        statusMetadataInsertFailed: "Failed to insert metadata",
        statusMetadataInsertError: "Error while inserting metadata",
        statusTransferringSpecies: "Inserting species...",
        statusNoOrnithoResponse: "No response from Ornitho",
        statusSpeciesTransferredSummary: (transferred, total) => `${transferred} of ${total} species inserted successfully`,
        fallbackErrorMessage: "Error",
        statusTransferSpeciesFailed: "Failed to insert species",
        btnUnlinkLocation: "Unlink eBird location",
        btnLinkOrnithoLocation: "Link Ornitho location with eBird",
        alertMissingEbirdLocation: "No eBird location available. Please extract eBird data first.",
        statusLinkDeleted: (location) => `Link removed: ${location}`,
        statusLinkCreated: (location) => `Link created: ${location}`,
        btnOpenMapTitle: (domain) => `Open map in ${domain}`,
        statusLoadingOrnitho: "Loading Ornitho...",
        statusTabLoadedInsertingMetadata: "Tab loaded. Automatically inserting metadata...",
        statusOpenedAndInserted: "Opened successfully and metadata inserted",
        statusAutoInsertFailed: "Automatic insertion failed.",
        statusAutoInsertError: "Error during automatic insertion"
    },
    fr: {
        // content_check.js
        softBlockWarning: "Tous les codes de nidification requis ont-ils été remplis ? Enregistrer à nouveau ignorera cet avertissement",
        hardBlockWarning: "Veuillez remplir tous les codes d'atlas / de nidification requis !",
        missingChecklistIdLog: "[eBird2Ornitho] Aucun identifiant de liste associé trouvé dans le formulaire. Enregistrement ignoré.",
        checklistSavedLog: "[eBird2Ornitho] Identifiant de liste ajouté avec succès et en toute sécurité par onglet à la liste enregistrée :",

        // content_ebird.js
        noDateFallback: "(sans date)",

        // content_imported.js
        removeLabelTitle: "Supprimer le badge",
        savedBadgeText: "TRANSFÉRÉ PAR EBIRD2ORNITHO",
        markTransferredTitle: "Marquer comme transféré",
        unsavedBadgeText: "EBIRD2ORNITHO",

        // content_map.js
        zoomVicinity: (location) => `[zoomer sur les environs de ${location}]`,
        zoomCoordinates: (location) => `[zoomer sur les coordonnées de ${location}]`,

        // content_species.js
        ambiguousSpeciesTitle: (speciesName) => `L'espèce <strong style="font-weight: bold;">${speciesName}</strong> est ambiguë`,
        ambiguousSpeciesPrompt: "Sélectionnez l'espèce correspondante à insérer.",
        atlasNotImplemented: "Codes d'atlas non implémentés pour ce portail",
        transferredSpeciesCount: (count) => `${count} espèces transférées`,

        // sidepanel.html
        settingsLanguageSection: "Langue",
        statusReady: "Prêt",
        settingsTitle: "Paramètres",
        settingsAdvancedSection: "Paramètres avancés",
        settingEbirdLabelsTitle: "Marquer les listes transférées",
        settingEbirdLabelsDesc: "Affiche un badge sur eBird indiquant si la liste a déjà été transférée avec ebird2ornitho.",
        settingStrassentaubeTitle: "Toujours enregistrer le Pigeon biset comme Pigeon biset domestique",
        settingStrassentaubeDesc: "Enregistre le Pigeon biset (forme domestique) comme Pigeon biset domestique même lorsque l'option « Extraire les sous-espèces » est désactivée.",
        settingAtlasCTTitle: "Inclure les codes de nidification C et T",
        settingAtlasCTDescHtml: "Selon le portail Ornitho, n'activez cette option que si les <a href=\"https://support.ebird.org/en/support/solutions/articles/48000837520-ebird-breeding-and-behavior-codes#anchorDefinitions\" target=\"_blank\" title=\"Voir les définitions\" class=\"external-link-icon\" style=\"color: blue; text-decoration: underline;\">codes C et T</a> sont utilisés pour le comportement des COUPLES.",
        highCountPlaceholder: "Texte standard High-Count",
        settingHighCountDesc: "Les commentaires contenant ce texte ne seront PAS enregistrés même si « Extraire les commentaires » est activé. Plusieurs termes peuvent être séparés par des virgules. Un texte entre guillemets doit correspondre exactement au commentaire, p. ex. \"Normal\", Minimum",
        settingsLocationLibrarySection: "Bibliothèque de lieux",
        libExistingLinks: "Liens existants :",
        libCopyBtn: "Copier la bibliothèque de lieux",
        libImportLinks: "Importer des liens :",
        libImportPlaceholder: "{\"Lieu eBird\": \"URL Ornitho\"}",
        libAppendBtn: "Ajouter à la bibliothèque",
        libReplaceBtn: "Remplacer bibliothèque",
        optIncludeSubspecies: "Extraire les sous-espèces",
        optSpeciesLanguageLabel: "Langue des noms d'espèces eBird :",
        langGerman: "Allemand",
        langEnglish: "Anglais",
        langFrench: "Français",
        optIncludeComments: "Extraire les commentaires",
        optEnableBreedingCodes: "Extraire les codes d'atlas / de reproduction",
        btnExtractData: "Extraire les données d'eBird",
        lblLocation: "Lieu :",
        lblDateTime: "Date et heure :",
        lblChecklistComment: "Commentaire de liste :",
        txtNoChecklistComment: "(Aucun commentaire de liste)",
        lblTaxaCount: "Taxons trouvés :",
        btnInsertMetadata: "Insérer les métadonnées",
        btnOpenLocationTitle: "Ouvrir la page Ornitho personnalisée",
        btnLinkLocation: "Associer le lieu actuel au lieu eBird",
        btnTransferSpecies: "Insérer les espèces dans Ornitho",
        switchHideEmptySpecies: "Masquer les espèces vides",
        failedSpeciesHeader: "Espèces à insérer manuellement :",
        failedAtlasHeader: "Codes d'atlas / de nidification à insérer manuellement :",
        footerChangelogTitle: "Journal des modifications",
        footerNewVersion: "Nouvelle version",
        footerZoomOutTitle: "Zoom arrière",
        footerZoomInTitle: "Zoom avant",
        footerBugReportTitle: "Signaler un bug",

        // sidepanel.js
        feedbackDone: "Terminé !",
        feedbackCopied: "✓ Copié !",
        statusCopyFailed: "Échec de la copie",
        feedbackAppended: "Ajouté !",
        feedbackReplaced: "Remplacé !",
        alertInvalidJsonImport: "Erreur d'importation : veuillez vérifier le format JSON.",
        confirmReplaceLibrary: "Voulez-vous vraiment écraser tous les liens de la bibliothèque de lieux ?",
        statusNoSpeciesFound: "Aucune espèce trouvée",
        statusHelpTitle: "Afficher l'aide",
        alertNoSpeciesFoundHelp: "Aucune espèce trouvée : une cause fréquente est un mauvais choix de langue dans « Extraire les sous-espèces ». Vérifiez le paramètre ou désactivez complètement l'option des sous-espèces.",
        statusDataExtracted: "Données extraites avec succès",
        statusReadingEbird: "Lecture d'eBird en cours...",
        statusNoActiveTab: "Aucun onglet actif",
        statusNoDataFound: "Aucune donnée trouvée",
        statusReadError: "Erreur lors de la lecture",
        statusInsertingMetadata: "Insertion des métadonnées...",
        statusMetadataInserted: "Métadonnées insérées avec succès",
        statusMetadataInsertFailed: "Échec de l'insertion des métadonnées",
        statusMetadataInsertError: "Erreur lors de l'insertion des métadonnées",
        statusTransferringSpecies: "Insertion des espèces...",
        statusNoOrnithoResponse: "Aucune réponse d'Ornitho",
        statusSpeciesTransferredSummary: (transferred, total) => `${transferred} espèces sur ${total} insérées avec succès`,
        fallbackErrorMessage: "Erreur",
        statusTransferSpeciesFailed: "Échec de l'insertion des espèces",
        btnUnlinkLocation: "Dissocier le lieu eBird",
        btnLinkOrnithoLocation: "Associer le lieu Ornitho à eBird",
        alertMissingEbirdLocation: "Aucun lieu eBird disponible. Veuillez d'abord extraire les données eBird.",
        statusLinkDeleted: (location) => `Lien supprimé : ${location}`,
        statusLinkCreated: (location) => `Lien créé : ${location}`,
        btnOpenMapTitle: (domain) => `Ouvrir la carte dans ${domain}`,
        statusLoadingOrnitho: "Chargement d'Ornitho...",
        statusTabLoadedInsertingMetadata: "Tab chargé. Insertion automatique des métadonnées...",
        statusOpenedAndInserted: "Ouvert avec succès et métadonnées insérées",
        statusAutoInsertFailed: "L'insertion automatique a échoué.",
        statusAutoInsertError: "Erreur lors de l'insertion automatique"
    }
};
const UI_LANGUAGE_STORAGE_KEY = "uiLanguage";
let currentUiLanguage = null;

function normalizeUiLanguage(rawLang) {
    // Normalize language tag (e.g. "en-US" -> "en") and restrict to "de" or "en"
    if (!rawLang) return null;
    const normalized = String(rawLang).toLowerCase().split("-")[0];
    if (normalized === "de" || normalized === "en" || normalized === "fr") {
        return normalized;
    }
    return null;
}

function resolveLanguage(overrideLang) {
    // Default UI language is German ("de") unless explicitly overridden or stored as "en"
    const direct = normalizeUiLanguage(overrideLang) || normalizeUiLanguage(currentUiLanguage);
    if (direct) return direct;

    let savedLocal = null;
    try {
        savedLocal = normalizeUiLanguage(localStorage.getItem(UI_LANGUAGE_STORAGE_KEY));
    } catch (_) {}
    if (savedLocal) return savedLocal;

    return "de";
}

function t(key, ...args) {
    // Resolve translation for active UI language ("de", "en", or "fr") with fallback to German
    const lang = resolveLanguage();
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.de;
    const fallbackDict = TRANSLATIONS.de;
    const template = dict[key] ?? fallbackDict[key] ?? key;

    if (typeof template === "function") {
        return template(...args);
    }
    return template;
}

function syncLanguageButtons(activeLang) {
    // Sync active state and aria-pressed across DE, EN, and FR buttons
    const normalized = resolveLanguage(activeLang);
    const btnDe = document.getElementById("langBtnDe");
    const btnEn = document.getElementById("langBtnEn");
    const btnFr = document.getElementById("langBtnFr");
    if (btnDe) {
        const isDe = normalized === "de";
        btnDe.classList.toggle("active", isDe);
        btnDe.setAttribute("aria-pressed", String(isDe));
    }
    if (btnEn) {
        const isEn = normalized === "en";
        btnEn.classList.toggle("active", isEn);
        btnEn.setAttribute("aria-pressed", String(isEn));
    }
    if (btnFr) {
        const isFr = normalized === "fr";
        btnFr.classList.toggle("active", isFr);
        btnFr.setAttribute("aria-pressed", String(isFr));
    }
}

function applyHtmlTranslations(root = document, overrideLang) {
    // Translate text content, HTML content, placeholders, and title/alt attributes for target language
    const targetDoc = (typeof document !== "undefined") ? document : root;
    const scope = (root && typeof root.querySelectorAll === "function") ? root : targetDoc;
    const lang = (overrideLang === "de" || overrideLang === "en" || overrideLang === "fr")
        ? overrideLang
        : resolveLanguage(overrideLang);

    if (typeof currentUiLanguage !== "undefined") {
        currentUiLanguage = lang;
    }
    if (typeof document !== "undefined" && document.documentElement) {
        document.documentElement.lang = lang;
    }

    const dict = (typeof TRANSLATIONS !== "undefined" && TRANSLATIONS[lang]) ? TRANSLATIONS[lang] : {};
    const fallbackDict = (typeof TRANSLATIONS !== "undefined" && TRANSLATIONS.de) ? TRANSLATIONS.de : {};

    const lookup = (key) => {
        if (!key) return "";
        const val = dict[key] ?? fallbackDict[key];
        return typeof val === "string" ? val : (typeof t === "function" ? t(key) : key);
    };

    scope.querySelectorAll("[data-i18n]").forEach((el) => {
        el.textContent = lookup(el.getAttribute("data-i18n"));
    });

    scope.querySelectorAll("[data-i18n-html]").forEach((el) => {
        el.innerHTML = lookup(el.getAttribute("data-i18n-html"));
    });

    scope.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        el.setAttribute("placeholder", lookup(el.getAttribute("data-i18n-placeholder")));
    });

    scope.querySelectorAll("[data-i18n-title]").forEach((el) => {
        const translated = lookup(el.getAttribute("data-i18n-title"));
        el.setAttribute("title", translated);
        if (el.hasAttribute("alt")) {
            el.setAttribute("alt", translated);
        }
    });

    if (typeof syncLanguageButtons === "function") {
        syncLanguageButtons(lang);
    }
}

async function setUiLanguage(lang, persist = true) {
    // Update active UI language, persist selection, and refresh DOM translations
    const normalized = normalizeUiLanguage(lang) || "de";
    currentUiLanguage = normalized;

    try {
        localStorage.setItem(UI_LANGUAGE_STORAGE_KEY, normalized);
    } catch (_) {}

    if (persist && typeof chrome !== "undefined" && chrome.storage?.local) {
        try {
            await new Promise((resolve) => chrome.storage.local.set({ [UI_LANGUAGE_STORAGE_KEY]: normalized }, resolve));
        } catch (_) {}
    }

    if (typeof document !== "undefined") {
        applyHtmlTranslations(document, normalized);
    }
    return normalized;
}

async function loadSavedUiLanguage() {
    // Load saved language from chrome.storage.local or localStorage
    let saved = null;
    try {
        saved = normalizeUiLanguage(localStorage.getItem(UI_LANGUAGE_STORAGE_KEY));
    } catch (_) {}

    if (typeof chrome !== "undefined" && chrome.storage?.local) {
        try {
            const res = await new Promise((resolve) => chrome.storage.local.get([UI_LANGUAGE_STORAGE_KEY], resolve));
            const fromStorage = normalizeUiLanguage(res?.[UI_LANGUAGE_STORAGE_KEY]);
            if (fromStorage) {
                saved = fromStorage;
            }
        } catch (_) {}
    }

    const chosen = saved || resolveLanguage() || "de";
    currentUiLanguage = chosen;
    if (typeof document !== "undefined") {
        applyHtmlTranslations(document, chosen);
    }
    return chosen;
}

if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => {
            loadSavedUiLanguage();
        });
    } else {
        loadSavedUiLanguage();
    }
}
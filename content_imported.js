(function() {
    let ebirdLabelsEnabled = true;
    let currentUiLang = "de";

    function resolveBadgeLanguage(rawLang) {
        // Normalize language code ("de", "en", or "fr"), defaulting to "de"
        if (!rawLang) return null;
        const normalized = String(rawLang).toLowerCase().split("-")[0];
        if (normalized === "de" || normalized === "en" || normalized === "fr") {
            return normalized;
        }
        return null;
    }

    function getBadgeText(key) {
        // Look up localized label text in TRANSLATIONS with fallback to German
        const dict = (typeof TRANSLATIONS !== "undefined" && TRANSLATIONS[currentUiLang])
            ? TRANSLATIONS[currentUiLang]
            : null;
        const fallback = (typeof TRANSLATIONS !== "undefined" && TRANSLATIONS.de)
            ? TRANSLATIONS.de
            : null;

        if (dict && typeof dict[key] === "string") return dict[key];
        if (fallback && typeof fallback[key] === "string") return fallback[key];
        return key;
    }

    function hasShareChecklistLink() {
        // Check whether the current DOM contains a share-checklist anchor
        return Boolean(document.querySelector('[href="#share-checklist"]'));
    }

    function removeBadge() {
        const existingBadge = document.querySelector('#ebird2ornitho-badge');
        if (existingBadge) {
            existingBadge.remove();
        }
    }

    function syncEbirdLabelsSetting(enabled) {
        // Toggle badge visibility immediately when setting changes
        ebirdLabelsEnabled = enabled;
        if (!ebirdLabelsEnabled) {
            removeBadge();
            return;
        }
        tryInsert();
    }

    function updateSavedChecklistState(checklistId, shouldSave) {
        // Update local cache immediately for responsive UI
        const cachedList = localStorage.getItem('ebird2ornitho_saved_cache');
        const savedList = cachedList ? JSON.parse(cachedList) : [];
        const nextCachedList = shouldSave
            ? Array.from(new Set([...savedList, checklistId]))
            : savedList.filter((id) => id !== checklistId);
        localStorage.setItem('ebird2ornitho_saved_cache', JSON.stringify(nextCachedList));

        // Persist change in extension storage
        chrome.storage.local.get(['savedChecklists'], (data) => {
            const currentList = Array.isArray(data.savedChecklists) ? data.savedChecklists : [];
            const nextStorageList = shouldSave
                ? Array.from(new Set([...currentList, checklistId]))
                : currentList.filter((id) => id !== checklistId);
            chrome.storage.local.set({ savedChecklists: nextStorageList });
        });

        // Re-render badge immediately
        removeBadge();
        tryInsert();
    }

    function createRemoveSvg() {
        // Create compact SVG cross centered independently of font baseline
        const svgNs = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(svgNs, 'svg');
        svg.setAttribute('viewBox', '0 0 16 16');
        svg.setAttribute('width', '10');
        svg.setAttribute('height', '10');
        svg.setAttribute('aria-hidden', 'true');
        svg.style.cssText = `
            display: block !important;
            flex-shrink: 0 !important;
        `;

        const path = document.createElementNS(svgNs, 'path');
        path.setAttribute('d', 'M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.75.75 0 1 1 1.06 1.06L9.06 8l3.22 3.22a.75.75 0 1 1-1.06 1.06L8 9.06l-3.22 3.22a.75.75 0 0 1-1.06-1.06L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06z');
        path.setAttribute('fill', 'currentColor');

        svg.appendChild(path);
        return svg;
    }

    function createRemoveButton(onClick) {
        const button = document.createElement('button');
        button.type = 'button';
        const removeLabel = getBadgeText('removeLabelTitle');
        button.setAttribute('aria-label', removeLabel);
        button.title = removeLabel;
        button.style.cssText = `
            background: transparent !important;
            border: none !important;
            color: #137333 !important;
            cursor: pointer !important;
            padding: 0 !important;
            margin: 0 !important;
            width: 0.85rem !important;
            height: 0.85rem !important;
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            flex-shrink: 0 !important;
            opacity: 0.75 !important;
        `;

        button.appendChild(createRemoveSvg());

        button.addEventListener('mouseenter', () => {
            button.style.opacity = '1';
        });
        button.addEventListener('mouseleave', () => {
            button.style.opacity = '0.75';
        });
        button.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            onClick();
        });

        return button;
    }

    function tryInsert() {
        // Require both the setting toggle and the share-checklist link in the DOM
        if (!ebirdLabelsEnabled || !hasShareChecklistLink()) {
            removeBadge();
            return false;
        }

        const match = window.location.pathname.match(/\/checklist\/([A-Z]\d+)/);
        if (!match) return false;
        const currentChecklistId = match[1];

        const h1Element = document.querySelector('h1#content');
        if (!h1Element) return false;

        // Synchronous access to local cache
        const cachedList = localStorage.getItem('ebird2ornitho_saved_cache');
        const savedList = cachedList ? JSON.parse(cachedList) : [];
        const isSaved = savedList.includes(currentChecklistId);
        const targetState = isSaved ? 'saved' : 'unsaved';

        const existingBadge = h1Element.querySelector('#ebird2ornitho-badge');
        if (existingBadge) {
            if (existingBadge.dataset.state === targetState && existingBadge.dataset.lang === currentUiLang) {
                return true;
            }
            existingBadge.remove();
        }

        // Balanced inline pill with even top/bottom text spacing
        const sharedPillStyle = `
            box-sizing: border-box !important;
            height: 1.35rem !important;
            padding: 0 0.45rem !important;
            border-radius: 3px !important;
            font-size: 0.7rem !important;
            line-height: normal !important;
            font-weight: 700 !important;
            letter-spacing: 0.03em !important;
            text-transform: uppercase !important;
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            gap: 0.3rem !important;
            vertical-align: middle !important;
            white-space: nowrap !important;
            overflow: hidden !important;
        `;

        const labelStyle = `
            display: inline-flex !important;
            align-items: center !important;
            line-height: normal !important;
            margin: 0 !important;
            padding: 0 !important;
        `;

        const badge = document.createElement('span');
        badge.id = 'ebird2ornitho-badge';
        badge.dataset.state = targetState;
        badge.dataset.lang = currentUiLang;
        badge.style.cssText = `
            margin-left: 0.55rem !important;
            display: inline-flex !important;
            align-items: center !important;
            vertical-align: middle !important;
            line-height: normal !important;
        `;

        if (isSaved) {
            const pill = document.createElement('span');
            pill.style.cssText = `
                ${sharedPillStyle}
                color: #137333 !important;
                background-color: #e6f4ea !important;
                border: 1px solid #ceead6 !important;
            `;

            const labelText = document.createElement('span');
            labelText.textContent = getBadgeText('savedBadgeText');
            labelText.style.cssText = labelStyle;

            const removeButton = createRemoveButton(() => {
                updateSavedChecklistState(currentChecklistId, false);
            });

            pill.appendChild(labelText);
            pill.appendChild(removeButton);
            badge.appendChild(pill);
        } else {
            const confirmButton = document.createElement('button');
            confirmButton.type = 'button';
            const markTitle = getBadgeText('markTransferredTitle');
            confirmButton.setAttribute('aria-label', markTitle);
            confirmButton.title = markTitle;
            confirmButton.style.cssText = `
                ${sharedPillStyle}
                color: #5f6368 !important;
                background-color: #f1f3f4 !important;
                border: 1px solid #dadce0 !important;
                cursor: pointer !important;
                margin: 0 !important;
            `;

            confirmButton.addEventListener('mouseenter', () => {
                confirmButton.style.backgroundColor = '#e8eaed';
            });
            confirmButton.addEventListener('mouseleave', () => {
                confirmButton.style.backgroundColor = '#f1f3f4';
            });
            confirmButton.addEventListener('click', (event) => {
                event.preventDefault();
                event.stopPropagation();
                updateSavedChecklistState(currentChecklistId, true);
            });

            const labelText = document.createElement('span');
            labelText.textContent = getBadgeText('unsavedBadgeText');
            labelText.style.cssText = labelStyle;

            // Render label text without checkmark icon
            confirmButton.appendChild(labelText);
            badge.appendChild(confirmButton);
        }

        h1Element.appendChild(badge);
        return true;
    }

    // Background synchronization for local cache, label toggle setting, and UI language
    chrome.storage.local.get(['savedChecklists', 'enableEbirdLabels', 'uiLanguage'], (data) => {
        const savedList = Array.isArray(data.savedChecklists) ? data.savedChecklists : [];
        localStorage.setItem('ebird2ornitho_saved_cache', JSON.stringify(savedList));
        ebirdLabelsEnabled = data.enableEbirdLabels !== undefined ? data.enableEbirdLabels : true;
        currentUiLang = resolveBadgeLanguage(data.uiLanguage) || "de";
        tryInsert();
    });

    chrome.storage.onChanged.addListener((changes, area) => {
        if (area === 'local') {
            if (changes.enableEbirdLabels) {
                const nextEnabled = changes.enableEbirdLabels.newValue !== undefined
                    ? changes.enableEbirdLabels.newValue
                    : true;
                syncEbirdLabelsSetting(nextEnabled);
            }
            if (changes.savedChecklists) {
                const newList = Array.isArray(changes.savedChecklists.newValue) ? changes.savedChecklists.newValue : [];
                localStorage.setItem('ebird2ornitho_saved_cache', JSON.stringify(newList));
                removeBadge();
                tryInsert();
            }
            if (changes.uiLanguage) {
                currentUiLang = resolveBadgeLanguage(changes.uiLanguage.newValue) || "de";
                removeBadge();
                tryInsert();
            }
        }
    });

    // Immediate insertion attempt
    if (tryInsert()) return;

    // Observer that disconnects as soon as the badge is inserted
    const observer = new MutationObserver((mutations, obs) => {
        if (tryInsert()) {
            obs.disconnect();
        }
    });

    observer.observe(document.documentElement, {
        childList: true,
        subtree: true
    });
})();
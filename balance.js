
// =================================================
// TERRABIOME 2.1 — ECOLOGICAL BALANCE
// BY M.A. KROMAH
// =================================================

(() => {
    "use strict";

    // 1. GRADUAL HABITAT RECOVERY

    const fungalSite = sites.find(
        site => site.id === "mycorrhiza"
    );

    const wormSite = sites.find(
        site => site.id === "earthworms"
    );

    fungalSite.effect = function () {
        s.pendingFungi = 4;
        s.completed.add("fungi");
    };

    fungalSite.result =
        "Fungal habitat protected. " +
        "Existing fungal networks will recover gradually " +
        "under suitable environmental conditions.";

    wormSite.effect = function () {
        s.pendingWorms = 4;
        s.completed.add("worms");
    };

    wormSite.result =
        "Earthworm habitat protected. " +
        "Soil aggregation and pore development " +
        "will improve gradually under suitable conditions.";

    // 2. PREVENT REPETITIVE EXPLOITATION

    function blockedAction(site) {

        if (
            site.id === "mycorrhiza" &&
            s.completed.has("fungi")
        ) {
            return "Fungal habitat is already protected. Allow time for recovery.";
        }

        if (
            site.id === "earthworms" &&
            s.completed.has("worms")
        ) {
            return "Earthworm habitat is already protected.";
        }

        if (
            site.id === "rhizobia" &&
            s.legumes > 0
        ) {
            return "A legume partnership is already established.";
        }

        if (
            site.id === "litter" &&
            s.mulch > 0
        ) {
            return "Protective mulch is still active for " +
                s.mulch + " more days.";
        }

        return "";
    }

    const previousAction = performAction;

    performAction = function (site) {

        const reason = blockedAction(site);

        if (reason) {
            observe(reason);
            return;
        }

        previousAction(site);
    };

    // 3. IMPROVED BIOLENS DISCOVERY WINDOW

    const previousShowSite = showSite;

    showSite = function (site) {

        previousShowSite(site);

        document.querySelector(
            "#inventoryDialog h2"
        ).textContent = "BioLens — Scientific Discovery";

        const reason = blockedAction(site);

        if (reason) {

            const content = $("inventoryContent");
            const button = content.querySelector("button");

            if (button) {
                button.disabled = true;
                button.textContent = "Already established";
            }

            const note = document.createElement("p");

            note.textContent = reason;
            note.style.color = "#e5c78b";

            content.appendChild(note);
        }

        if (site.id === "water" && s.water >= 65) {

            const warning = document.createElement("p");

            warning.style.color = "#e5c78b";

            warning.textContent =
                "Caution: Moisture is already high. " +
                "Excessive watering may cause waterlogging.";

            $("inventoryContent").appendChild(warning);
        }
    };

    $("inventoryBtn").addEventListener("click", () => {

        document.querySelector(
            "#inventoryDialog h2"
        ).textContent = "Inventory";

    }, true);

    // 4. DELAYED BIOLOGICAL RECOVERY

    const previousNextDay = nextDay;

    nextDay = function () {

        if (s.ended) return;

        let projectedWater = s.water;

        projectedWater -= s.mulch > 0 ? 2 : 5;

        if (s.day === 4) {
            projectedWater -= 17;
        }

        if (s.day === 8) {
            projectedWater += 24;
        }

        projectedWater = clamp(projectedWater);

        const suitableMoisture =
            projectedWater >= 30 &&
            projectedWater <= 80;

        if (suitableMoisture) {

            if (
                (s.pendingFungi || 0) > 0 &&
                s.plant >= 25
            ) {
                s.fungi = clamp(s.fungi + 4);
                s.pendingFungi--;
            }

            if (
                (s.pendingWorms || 0) > 0 &&
                s.carbon >= 15
            ) {
                s.structure = clamp(s.structure + 5);
                s.pendingWorms--;
            }
        }

        previousNextDay();
    };

    $("nextDayBtn").removeEventListener(
        "click",
        previousNextDay
    );

    $("nextDayBtn").addEventListener(
        "click",
        nextDay
    );

    // 5. RESILIENCE REQUIREMENTS

    function stormCompleted() {

        return s.day > 8 ||
            (
                s.day === 8 &&
                s.weather === "Heavy rain"
            );
    }

    const previousChapterThree = chapterThree;

    chapterThree = function () {

        return previousChapterThree() &&
            stormCompleted() &&
            s.carbon >= 25 &&
            s.microbes >= 45 &&
            s.fungi >= 40 &&
            s.nitrogen >= 32 &&
            s.phosphorus >= 25;
    };

    // 6. UPDATED MISSION OBJECTIVES

    const previousMission = updateMission;

    updateMission = function () {

        previousMission();

        if (chapterOne() && chapterTwo()) {

            $("missionObjectives").innerHTML +=

                objective(
                    "Survive heavy rainfall",
                    stormCompleted()
                ) +

                objective(
                    "Maintain active decomposers",
                    s.microbes >= 45 && s.carbon >= 25
                ) +

                objective(
                    "Maintain fungal networks",
                    s.fungi >= 40
                ) +

                objective(
                    "Maintain nitrogen and phosphorus",
                    s.nitrogen >= 32 &&
                    s.phosphorus >= 25
                );
        }
    };

    // 7. WEATHER FORECAST

    const forecast = document.createElement("small");

    forecast.style.cssText =
        "display:block;color:#e5c78b;" +
        "margin-top:6px;font-size:10px;";

    $("weatherValue").parentElement.appendChild(
        forecast
    );

    const previousUI = updateUI;

    updateUI = function () {

        previousUI();

        if (s.day <= 4) {

            forecast.textContent =
                "Forecast: Drought, Day 4";

        } else if (!stormCompleted()) {

            forecast.textContent =
                "Forecast: Heavy rain, Day 8";

        } else {

            forecast.textContent =
                "Major weather events completed.";
        }
    };

    updateUI();

    console.log(
        "TerraBiome 2.1 ecological balance enabled."
    );

})();

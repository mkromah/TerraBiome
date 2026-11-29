
"use strict";

// TerraBiome 2.0
// By M.A. Kromah

const $ = id => document.getElementById(id);
const canvas = $("worldCanvas");
const ctx = canvas.getContext("2d");

const world = document.createElement("canvas");
world.width = 320;
world.height = 180;

const g = world.getContext("2d");

ctx.imageSmoothingEnabled = false;
g.imageSmoothingEnabled = false;

const clamp = n => Math.max(0, Math.min(100, n));

const reducedMotion = matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

// =================================================
// 1. GAME STATE
// =================================================

function initialState() {
    return {
        day: 1,
        energy: 100,
        water: 40,
        carbon: 28,
        microbes: 25,
        fungi: 18,
        nitrogen: 28,
        phosphorus: 20,
        structure: 32,
        plant: 30,
        mulch: 0,
        legumes: 0,
        weather: "Clear",
        lens: false,
        sound: false,
        ended: false,
        won: false,
        discovered: new Set(),
        completed: new Set()
    };
}

let s = initialState();

let player = {
    x: 28,
    y: 49,
    facing: 1,
    walking: false
};

const keys = new Set();
let destination = null;
let audioContext = null;

const metrics = [
    "water",
    "carbon",
    "microbes",
    "fungi",
    "nitrogen",
    "phosphorus",
    "structure",
    "plant"
];

const resources = {
    compost: 3,
    water: 5,
    mulch: 3,
    seeds: 2
};

// =================================================
// 2. SCIENTIFIC DISCOVERIES
// =================================================

const sites = [
    {
        id: "decomposers",
        name: "Decomposer Community",
        x: 61,
        y: 96,
        color: "#b4df78",
        fact:
            "Soil bacteria and fungi decompose organic residues. This releases nutrients, supports microbial biomass and returns some carbon to the atmosphere as carbon dioxide.",
        action: "Add compost",
        cost: 25,
        resource: "compost",
        effect() {
            s.carbon += 20;
            s.completed.add("compost");
        },
        result:
            "Organic residues are now available to support decomposer activity."
    },
    {
        id: "mycorrhiza",
        name: "Mycorrhizal Partnership",
        x: 150,
        y: 99,
        color: "#d5a6ef",
        fact:
            "Many plants exchange photosynthetically derived carbon with mycorrhizal fungi. The fungi can improve access to phosphorus and other soil resources.",
        action: "Protect fungal habitat",
        cost: 25,
        effect() {
            s.fungi += 16;
            s.structure += 4;
            s.completed.add("fungi");
        },
        result:
            "Reduced disturbance supports the recovery of existing fungal networks."
    },
    {
        id: "rhizobia",
        name: "Nitrogen-Fixing Partnership",
        x: 246,
        y: 83,
        color: "#a5d8a0",
        fact:
            "Compatible rhizobia form root nodules with legumes. They fix atmospheric nitrogen into biologically usable forms. Some of this nitrogen may later enter the soil through turnover and decomposition.",
        action: "Establish legumes",
        cost: 30,
        resource: "seeds",
        effect() {
            s.legumes = 1;
            s.completed.add("legumes");
        },
        result:
            "A legume partnership is established. Nitrogen benefits develop over time."
    },
    {
        id: "earthworms",
        name: "Earthworm Habitat",
        x: 240,
        y: 144,
        color: "#e7a28b",
        fact:
            "Earthworm burrowing and feeding can improve soil aggregation, water infiltration and organic matter redistribution. Their effects depend on species and ecosystem conditions.",
        action: "Protect worm habitat",
        cost: 25,
        effect() {
            s.structure += 17;
            s.completed.add("worms");
        },
        result:
            "Protected habitat supports soil fauna and the development of soil pores."
    },
    {
        id: "water",
        name: "Soil Pore Network",
        x: 86,
        y: 143,
        color: "#87d0ed",
        fact:
            "Soil pores hold water and air. Drought limits biological activity, while excessive water can reduce oxygen availability and restrict root and microbial respiration.",
        action: "Water gently",
        cost: 20,
        resource: "water",
        effect() {
            s.water += 24;
            s.completed.add("water");
        },
        result:
            "Water enters the soil. Avoid excessive watering, which can reduce aeration."
    },
    {
        id: "litter",
        name: "Organic Surface Cover",
        x: 105,
        y: 48,
        color: "#e3c58a",
        fact:
            "Plant litter protects soil against erosion, reduces evaporation and supplies organic material for decomposers.",
        action: "Apply mulch",
        cost: 20,
        resource: "mulch",
        effect() {
            s.mulch = 5;
            s.carbon += 8;
            s.completed.add("mulch");
        },
        result:
            "Surface cover now protects soil against moisture loss and erosion."
    }
];

// =================================================
// 3. PLAYER INTERFACE
// =================================================

function observe(message) {
    $("observationText").textContent = message;
}

function soilHealth() {
    const moisture = Math.max(
        0,
        100 - Math.abs(s.water - 55) * 2
    );

    return Math.round(
        (
            moisture +
            s.carbon +
            s.microbes +
            s.fungi +
            s.nitrogen +
            s.phosphorus +
            s.structure +
            s.plant
        ) / 8
    );
}

function objective(text, complete) {
    return `<div class="objective"
        style="color:${complete ? "#b5df8b" : "#e8efdf"}">
        ${complete ? "✓" : "○"} ${text}
        </div>`;
}

function chapterOne() {
    return (
        s.discovered.has("decomposers") &&
        s.completed.has("compost") &&
        s.microbes >= 35
    );
}

function chapterTwo() {
    return (
        s.discovered.has("mycorrhiza") &&
        s.discovered.has("rhizobia") &&
        s.completed.has("fungi") &&
        s.completed.has("legumes")
    );
}

function chapterThree() {
    return (
        s.discovered.size === sites.length &&
        s.completed.has("worms") &&
        s.completed.has("mulch") &&
        s.water >= 35 &&
        s.water <= 80 &&
        s.plant >= 65 &&
        s.structure >= 50
    );
}

function updateMission() {
    const label = document.querySelector(".chapter-label");

    if (!chapterOne()) {
        label.textContent = "CHAPTER I";
        $("missionTitle").textContent = "The Silent Soil";

        $("missionDescription").textContent =
            "Discover the organisms that recycle organic matter and restore microbial activity.";

        $("missionObjectives").innerHTML =
            objective(
                "Discover decomposers",
                s.discovered.has("decomposers")
            ) +
            objective(
                "Add organic material",
                s.completed.has("compost")
            ) +
            objective(
                "Microbial activity reaches 35",
                s.microbes >= 35
            );

    } else if (!chapterTwo()) {
        label.textContent = "CHAPTER II";
        $("missionTitle").textContent = "The Hidden Alliance";

        $("missionDescription").textContent =
            "Restore partnerships between plant roots, fungi and nitrogen-fixing bacteria.";

        $("missionObjectives").innerHTML =
            objective(
                "Discover mycorrhizal fungi",
                s.discovered.has("mycorrhiza")
            ) +
            objective(
                "Discover nitrogen fixation",
                s.discovered.has("rhizobia")
            ) +
            objective(
                "Protect fungal habitat",
                s.completed.has("fungi")
            ) +
            objective(
                "Establish legumes",
                s.completed.has("legumes")
            );

    } else {
        label.textContent = "CHAPTER III";
        $("missionTitle").textContent = "The Living Earth";

        $("missionDescription").textContent =
            "Build a resilient ecosystem and help the meadow recover before day twelve.";

        $("missionObjectives").innerHTML =
            objective(
                "Discover all six processes",
                s.discovered.size === sites.length
            ) +
            objective(
                "Protect worm habitat",
                s.completed.has("worms")
            ) +
            objective(
                "Apply protective mulch",
                s.completed.has("mulch")
            ) +
            objective(
                "Maintain balanced moisture",
                s.water >= 35 && s.water <= 80
            ) +
            objective(
                "Soil structure reaches 50",
                s.structure >= 50
            ) +
            objective(
                "Plant vitality reaches 65",
                s.plant >= 65
            );
    }
}

function updateUI() {
    metrics.forEach(k => {
        s[k] = clamp(s[k]);

        $(k + "Text").textContent =
            Math.round(s[k]);

        $(k + "Bar").style.width =
            s[k] + "%";
    });

    $("dayValue").textContent =
        String(s.day).padStart(2, "0") + " / 12";

    $("energyValue").textContent = s.energy + "%";
    $("weatherValue").textContent = s.weather;

    $("discoveryValue").textContent =
        s.discovered.size + " / " + sites.length;

    $("healthValue").textContent = soilHealth() + "%";

    $("lensStatus").textContent =
        s.lens ? "BioLens: Active" : "BioLens: Inactive";

    $("lensBtn").style.background =
        s.lens ? "#426c78" : "#25414a";

    $("zoneName").textContent =
        player.y < 56
            ? "The Forgotten Meadow"
            : player.y < 120
            ? "The Rhizosphere"
            : "The Deep Soil";

    $("nextDayBtn").disabled = s.ended;
    $("interactBtn").disabled = s.ended;

    updateMission();
}

// =================================================
// 4. MOVEMENT AND EXPLORATION
// =================================================

const movement = {
    ArrowLeft: "left",
    a: "left",
    ArrowRight: "right",
    d: "right",
    ArrowUp: "up",
    w: "up",
    ArrowDown: "down",
    s: "down"
};

function dialogOpen() {
    return !!document.querySelector("dialog[open]");
}

window.addEventListener("keydown", e => {
    if (dialogOpen()) {
        keys.clear();
        return;
    }

    const key = e.key.length === 1
        ? e.key.toLowerCase()
        : e.key;

    if (movement[key]) {
        e.preventDefault();
        keys.add(movement[key]);
        destination = null;
    }

    if (key === "e" && !e.repeat) {
        interact();
    }

    if (key === "b" && !e.repeat) {
        toggleLens();
    }
});

window.addEventListener("keyup", e => {
    const key = e.key.length === 1
        ? e.key.toLowerCase()
        : e.key;

    if (movement[key]) {
        keys.delete(movement[key]);
    }
});

window.addEventListener("blur", () => keys.clear());

document.querySelectorAll("[data-move]")
    .forEach(button => {
        const direction = button.dataset.move;

        button.addEventListener("pointerdown", e => {
            e.preventDefault();
            button.setPointerCapture(e.pointerId);
            destination = null;
            keys.add(direction);
        });

        ["pointerup", "pointercancel",
         "lostpointercapture"].forEach(event => {
            button.addEventListener(event, () => {
                keys.delete(direction);
            });
        });
    });

canvas.addEventListener("pointerdown", e => {
    if (s.ended) return;

    const bounds = canvas.getBoundingClientRect();

    destination = {
        x: (e.clientX - bounds.left) *
            world.width / bounds.width,
        y: (e.clientY - bounds.top) *
            world.height / bounds.height
    };

    canvas.focus();
});

function movePlayer(dt) {
    if (s.ended || dialogOpen()) return;

    let dx = 0;
    let dy = 0;

    if (keys.has("left")) dx--;
    if (keys.has("right")) dx++;
    if (keys.has("up")) dy--;
    if (keys.has("down")) dy++;

    if (destination && !dx && !dy) {
        const x = destination.x - player.x;
        const y = destination.y - player.y;
        const distance = Math.hypot(x, y);

        if (distance < 2) {
            destination = null;
        } else {
            dx = x / distance;
            dy = y / distance;
        }
    }

    const length = Math.hypot(dx, dy) || 1;
    const speed = 50;

    player.x += dx / length * speed * dt;
    player.y += dy / length * speed * dt;

    player.x = Math.max(8, Math.min(312, player.x));
    player.y = Math.max(43, Math.min(169, player.y));

    player.walking = !!(dx || dy);

    if (dx) player.facing = Math.sign(dx);
}

function nearestSite() {
    return sites
        .map(site => ({
            site,
            distance: Math.hypot(
                player.x - site.x,
                player.y - site.y
            )
        }))
        .sort((a, b) => a.distance - b.distance)[0];
}

// =================================================
// 5. BIOLENS
// =================================================

function toggleLens() {
    if (s.ended) return;

    s.lens = !s.lens;

    playSound(620);

    observe(
        s.lens
            ? "BioLens activated. Approach a glowing discovery marker and press E to investigate."
            : "BioLens deactivated. Continue exploring the meadow."
    );

    updateUI();
}

function interact() {
    if (s.ended || dialogOpen()) return;

    const nearest = nearestSite();

    if (nearest.distance > 22) {
        observe(
            "Move closer to a discovery marker before interacting."
        );
        return;
    }

    const site = nearest.site;

    if (!s.discovered.has(site.id)) {
        if (!s.lens) {
            observe(
                "Something is hidden here. Activate the BioLens using B."
            );
            return;
        }

        s.discovered.add(site.id);

        playSound(880);
        updateUI();

        observe("New discovery: " + site.name);
    }

    showSite(site);
}

function showSite(site) {
    const content = $("inventoryContent");

    content.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = site.name;

    const fact = document.createElement("p");
    fact.textContent = site.fact;

    const button = document.createElement("button");

    button.textContent =
        site.action + " — " + site.cost + " energy";

    const available =
        !site.resource || resources[site.resource] > 0;

    button.disabled =
        s.energy < site.cost || !available;

    button.addEventListener("click", () => {
        performAction(site);
        $("inventoryDialog").close();
    });

    content.append(heading, fact, button);

    if (!available) {
        const note = document.createElement("p");
        note.textContent = "This resource is depleted.";
        content.append(note);
    }

    if (s.energy < site.cost) {
        const note = document.createElement("p");
        note.textContent = "Not enough energy. End the day to recover.";
        content.append(note);
    }

    $("inventoryDialog").showModal();
}

function performAction(site) {
    if (s.ended || s.energy < site.cost) return;

    if (site.resource) {
        if (resources[site.resource] <= 0) return;
        resources[site.resource]--;
    }

    s.energy -= site.cost;

    site.effect();

    playSound(460);
    observe(site.result);
    updateUI();
}

// =================================================
// 6. ECOLOGICAL SIMULATION
// =================================================

function nextDay() {
    if (s.ended) return;

    let notes = [];

    s.weather = "Clear";

    // Evaporation and surface protection

    s.water -= s.mulch > 0 ? 2 : 5;

    if (s.mulch > 0) s.mulch--;

    // Environmental disturbances

    if (s.day === 4) {
        s.weather = "Drought";
        s.water -= 17;

        notes.push(
            "Drought reduced soil moisture."
        );
    }

    if (s.day === 8) {
        s.weather = "Heavy rain";
        s.water += 24;

        if (s.structure < 45) {
            s.carbon -= 6;
            s.nitrogen -= 6;

            notes.push(
                "Poor soil structure allowed erosion and nutrient loss."
            );
        } else {
            notes.push(
                "Improved soil structure helped protect against erosion."
            );
        }
    }

    s.water = clamp(s.water);

    const moist =
        s.water >= 30 && s.water <= 80;

    // Decomposition and nutrient mineralization

    if (moist && s.carbon >= 15) {
        s.carbon -= 3;
        s.microbes += 4;
        s.nitrogen += 3;
        s.phosphorus += 2;

        notes.push(
            "Decomposers mineralized organic nutrients."
        );
    } else {
        s.microbes -= 3;

        notes.push(
            s.water > 80
                ? "Waterlogging reduced soil aeration."
                : "Decomposer activity was limited."
        );
    }

    // Plant-fungal relationships

    if (moist && s.plant >= 25) {
        s.fungi += 2;
    } else {
        s.fungi -= 2;
    }

    // Delayed nitrogen contribution from legumes

    if (s.legumes > 0 && moist) {
        s.legumes++;

        if (s.legumes >= 3) {
            s.nitrogen += 3;

            notes.push(
                "Legume-associated nitrogen inputs contributed to nutrient cycling."
            );
        }
    }

    // Plant nutrient uptake and growth

    if (
        moist &&
        s.nitrogen >= 28 &&
        s.phosphorus >= 20
    ) {
        const fungalBenefit = s.fungi >= 40 ? 3 : 0;

        s.plant += 4 + fungalBenefit;

        s.nitrogen -= 2;
        s.phosphorus -= 1;

        if (s.fungi >= 40) {
            notes.push(
                "Mycorrhizal partnerships supported plant nutrient acquisition."
            );
        }
    } else {
        s.plant -= 3;
    }

    // Roots and soil biological activity

    if (s.fungi >= 45 && s.microbes >= 45) {
        s.structure += 2;
    }

    metrics.forEach(k => s[k] = clamp(s[k]));

    s.energy = 100;

    updateUI();

    if (
        chapterOne() &&
        chapterTwo() &&
        chapterThree()
    ) {
        finishGame(true);
        return;
    }

    if (s.day >= 12) {
        finishGame(false);
        return;
    }

    s.day++;

    observe(notes.join(" "));
    playSound(340);
    updateUI();
}

function finishGame(won) {
    s.ended = true;
    s.won = won;

    observe(
        won
            ? "The Living Earth! You restored the hidden ecological relationships that sustain the meadow."
            : "Your mission has ended. The meadow still needs care. Review your discoveries and try another strategy."
    );

    playSound(won ? 960 : 220);
    updateUI();
}

// =================================================
// 7. PIXEL ART GRAPHICS
// =================================================

function rect(x, y, w, h, color) {
    g.fillStyle = color;

    g.fillRect(
        Math.floor(x),
        Math.floor(y),
        Math.ceil(w),
        Math.ceil(h)
    );
}

function line(points, color, width = 1) {
    g.strokeStyle = color;
    g.lineWidth = width;

    g.beginPath();

    points.forEach(([x, y], i) => {
        if (i === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
    });

    g.stroke();
}

function circle(x, y, r, color) {
    g.fillStyle = color;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
}

function noise(n) {
    const a = Math.sin(n * 127.1 + 311.7) * 43758.5453;

    return a - Math.floor(a);
}

function label(text, x, y, color = "#f0ead5") {
    g.font = "6px monospace";
    g.textAlign = "left";
    g.fillStyle = color;
    g.fillText(text, x, y);
}

function drawSky(t) {
    rect(0, 0, 320, 53, "#91b8aa");

    rect(0, 0, 320, 18, "#7ca9ae");

    circle(279, 16, 10, "#f6e1a0");

    // Clouds

    for (let i = 0; i < 4; i++) {
        const x = ((i * 91 + t * 1.2) % 350) - 20;

        rect(x, 8 + i % 2 * 8, 23, 4, "#dbe5cf");
        rect(x + 5, 5 + i % 2 * 8, 13, 4, "#dbe5cf");
    }

    // Distant mountains

    g.fillStyle = "#6b927b";
    g.beginPath();
    g.moveTo(0, 45);
    g.lineTo(44, 20);
    g.lineTo(90, 44);
    g.lineTo(145, 15);
    g.lineTo(205, 44);
    g.lineTo(264, 23);
    g.lineTo(320, 44);
    g.lineTo(320, 55);
    g.lineTo(0, 55);
    g.fill();

    // Meadow

    rect(
        0, 49, 320, 7,
        s.plant > 55 ? "#6f9e50" : "#89834d"
    );

    for (let i = 0; i < 100; i++) {
        const x = noise(i + 90) * 320;
        const h = 2 + noise(i + 20) * 5;

        rect(
            x, 49 - h, 1, h,
            s.plant > 55 ? "#8fbd65" : "#a39a61"
        );
    }
}

function drawSoil() {
    rect(0, 56, 320, 124, "#59402f");
    rect(0, 91, 320, 89, "#493329");
    rect(0, 131, 320, 49, "#332a23");

    for (let i = 0; i < 1200; i++) {
        const x = noise(i + 20) * 320;
        const y = 56 + noise(i + 3000) * 124;

        rect(
            x, y,
            i % 3 + 1,
            1,
            i % 3 === 0 ? "#8d694b" : "#654a35"
        );
    }

    // Traversal paths

    line(
        [[25, 55], [36, 80], [61, 96],
         [110, 110], [150, 99], [204, 111],
         [246, 83], [285, 55]],
        "#75563c",
        9
    );

    line(
        [[61, 96], [86, 143], [155, 156],
         [240, 144], [246, 83]],
        "#6b503b",
        8
    );

    // Stones

    for (let i = 0; i < 42; i++) {
        const x = noise(i + 900) * 310;
        const y = 65 + noise(i + 2000) * 105;

        rect(x, y, 5, 3, "#846e55");
        rect(x + 1, y - 1, 3, 1, "#a48a6b");
        rect(x, y + 3, 4, 1, "#47392d");
    }

    // Surface mulch

    if (s.mulch > 0) {
        for (let i = 0; i < 65; i++) {
            rect(
                noise(i + 100) * 320,
                54 + i % 3,
                4, 1,
                "#d5b17a"
            );
        }
    }
}

function drawPlants(t) {
    [58, 150, 246, 292].forEach((x, i) => {

        const h = 9 + s.plant * 0.19;
        const top = 50 - h;
        const sway = Math.sin(t + i) * 1.2;

        line(
            [[x, 51], [x + sway, top]],
            "#4e7838",
            2
        );

        const color =
            s.plant >= 50 ? "#90c56a" : "#a5a05f";

        for (let k = 0; k < 4; k++) {
            const y = top + k * h / 5;

            rect(x - 6, y, 6, 2, color);
            rect(x + 2, y - 2, 5, 2, color);
        }

        // Flowers appear as vitality improves

        if (s.plant >= 65) {
            const c = i % 2 ? "#f0ce7a" : "#e9a9bb";

            rect(x - 3, top - 3, 6, 3, c);
            rect(x - 1, top - 5, 2, 7, c);
            rect(x, top - 2, 2, 2, "#f3e69a");
        }

        // Root systems

        const depth = 30 + s.plant * 0.35;

        line(
            [[x, 56], [x - 3, 70],
             [x + 4, 85], [x, 56 + depth]],
            "#d1ad7d",
            2
        );

        for (let k = 0; k < 5; k++) {
            const y = 66 + k * depth / 6;
            const direction = k % 2 ? 1 : -1;

            line(
                [
                    [x, y],
                    [x + direction * 8, y + 7],
                    [x + direction * 15, y + 13]
                ],
                "#b4936a"
            );
        }

        // Legume root nodules

        if (s.legumes && i === 2) {
            for (let k = 0; k < 5; k++) {
                circle(
                    x + (k % 2 ? -4 : 5),
                    68 + k * 5,
                    2,
                    "#d5a8a2"
                );
            }
        }
    });
}

function drawFungi(t) {
    const count = Math.floor(s.fungi / 3);

    for (let i = 0; i < count; i++) {
        const x = 40 + noise(i + 70) * 240;
        const y = 72 + noise(i + 600) * 63;

        line(
            [[x, y], [x + 8, y - 5],
             [x + 15, y + 3], [x + 23, y - 8]],
            s.lens ? "#ddafe9" : "#91758e"
        );

        line(
            [[x + 8, y - 5], [x + 4, y - 14]],
            "#b092b2"
        );

        if (s.lens) {
            const p = (t * 8 + i * 7) % 23;

            rect(
                x + p,
                y + Math.sin(p / 3) * 3,
                2, 2,
                "#e8ceff"
            );
        }
    }
}

function drawMicrobes(t) {
    if (!s.lens) return;

    for (let i = 0; i < s.microbes; i++) {
        const x =
            12 + noise(i + 300) * 296 +
            Math.sin(t + i) * 2;

        const y =
            62 + noise(i + 500) * 106 +
            Math.cos(t + i) * 2;

        const color =
            i % 2 ? "#b9df84" : "#e1c671";

        rect(x, y, 3, 2, color);
        rect(x + 1, y, 1, 1, "#e4efb7");
    }
}

function drawWorms(t) {
    const count = Math.max(
        1,
        Math.floor(s.structure / 20)
    );

    for (let i = 0; i < count; i++) {
        const x = 26 + i * 55;
        const y = 136 + noise(i + 20) * 28;

        const points = [];

        for (let k = 0; k < 10; k++) {
            points.push([
                x + k * 2,
                y + Math.sin(k + t + i) * 2
            ]);
        }

        line(points, "#b97768", 3);
        line(points, "#e6a690", 1);
    }
}

function drawWater(t) {
    if (!s.lens) return;

    for (let i = 0; i < s.water / 3; i++) {
        const x = 10 + noise(i + 77) * 300;
        const y = 61 + (noise(i + 800) * 100 + t * 2) % 100;

        rect(x, y, 2, 3, "#80c6e2");
        rect(x, y, 1, 1, "#c4e7ec");
    }
}

function drawSites(t) {
    const nearest = nearestSite();

    sites.forEach(site => {
        const found = s.discovered.has(site.id);

        const pulse = reducedMotion
            ? 0
            : Math.sin(t * 3) * 1.5;

        if (s.lens || found) {
            circle(
                site.x, site.y,
                7 + pulse,
                "#d9edbd33"
            );
        }

        rect(site.x - 4, site.y - 7, 8, 8, "#26352a");
        rect(site.x - 3, site.y - 6, 6, 6, site.color);

        label(
            found ? "+" : "?",
            site.x - 2,
            site.y - 1,
            "#1c2a20"
        );

        if (
            nearest.site.id === site.id &&
            nearest.distance <= 22
        ) {
            const x = Math.max(
                3,
                Math.min(235, site.x - 30)
            );

            rect(x, site.y - 23, 82, 10, "#17291f");

            label(
                "E: " + (found ? "Interact" : "Investigate"),
                x + 4,
                site.y - 16
            );
        }
    });
}

// =================================================
// 8. PLAYER SPRITE
// =================================================

function drawPlayer(t) {
    const x = Math.round(player.x);
    const y = Math.round(player.y);

    const step = player.walking
        ? Math.floor(t * 8) % 2
        : 0;

    // Shadow

    rect(x - 5, y + 2, 10, 2, "#211d1a66");

    // Boots and legs

    rect(x - 3, y - 2 - step, 2, 5, "#384856");
    rect(x + 1, y - 2 + step, 2, 5, "#384856");

    // Body

    rect(x - 4, y - 10, 8, 8, "#58845d");
    rect(x - 2, y - 9, 4, 5, "#86ac71");

    // Backpack

    rect(
        x - player.facing * 5,
        y - 10,
        3, 6,
        "#b88e58"
    );

    // Face and hair

    rect(x - 3, y - 16, 6, 6, "#b87d51");
    rect(x - 3, y - 17, 6, 3, "#43382e");

    rect(
        x + player.facing,
        y - 13,
        1, 1,
        "#29231f"
    );

    // Explorer's hat

    rect(x - 5, y - 17, 10, 2, "#d1ad75");
    rect(x - 3, y - 20, 6, 3, "#bc965e");

    // BioLens glow

    if (s.lens) {
        g.strokeStyle = "#a4e5db88";
        g.lineWidth = 1;

        g.beginPath();
        g.arc(x, y - 7, 24, 0, Math.PI * 2);
        g.stroke();
    }
}

// =================================================
// 9. FIELD JOURNAL AND INVENTORY
// =================================================

function showJournal() {
    const content = $("journalContent");
    content.innerHTML = "";

    sites.forEach(site => {
        const entry = document.createElement("section");

        entry.style.cssText =
            "border-bottom:1px solid #3d5944;padding:12px 0";

        const heading = document.createElement("strong");
        const description = document.createElement("p");

        const found = s.discovered.has(site.id);

        heading.textContent = found
            ? site.name
            : "Undiscovered ecological process";

        heading.style.color = found
            ? site.color
            : "#8b9d90";

        description.textContent = found
            ? site.fact
            : "Explore the world using your BioLens.";

        entry.append(heading, description);
        content.append(entry);
    });

    const note = document.createElement("p");

    note.textContent =
        "The ecosystem is represented at mixed scales for educational gameplay. Numerical values and ecological timescales are simplified.";

    content.append(note);

    $("journalDialog").showModal();
}

function showInventory() {
    $("inventoryContent").innerHTML = `
        <p>Compost supplies: ${resources.compost}</p>
        <p>Water supplies: ${resources.water}</p>
        <p>Mulch supplies: ${resources.mulch}</p>
        <p>Legume seeds: ${resources.seeds}</p>
        <p>Remaining energy: ${s.energy}%</p>
        <p>Use resources wisely. They are limited throughout the mission.</p>
    `;

    $("inventoryDialog").showModal();
}

// =================================================
// 10. SOUND
// =================================================

function playSound(frequency) {
    if (!s.sound) return;

    try {
        audioContext ||= new AudioContext();

        audioContext.resume().catch(() => {});

        const oscillator = audioContext.createOscillator();
        const volume = audioContext.createGain();

        oscillator.type = "sine";
        oscillator.frequency.value = frequency;

        volume.gain.setValueAtTime(
            0.045,
            audioContext.currentTime
        );

        volume.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime + 0.18
        );

        oscillator.connect(volume);
        volume.connect(audioContext.destination);

        oscillator.start();

        oscillator.stop(
            audioContext.currentTime + 0.2
        );
    } catch (error) {
        console.warn("Audio unavailable", error);
    }
}

// =================================================
// 11. GAME CONTROLS
// =================================================

$("lensBtn").addEventListener("click", toggleLens);
$("interactBtn").addEventListener("click", interact);
$("nextDayBtn").addEventListener("click", nextDay);
$("journalBtn").addEventListener("click", showJournal);
$("inventoryBtn").addEventListener("click", showInventory);

$("helpBtn").addEventListener("click", () => {
    $("helpDialog").showModal();
});

$("soundBtn").addEventListener("click", () => {
    s.sound = !s.sound;

    $("soundBtn").textContent =
        s.sound ? "Sound: On" : "Sound: Off";

    $("soundBtn").setAttribute(
        "aria-pressed",
        String(s.sound)
    );

    playSound(600);
});

$("restartBtn").addEventListener("click", () => {
    if (confirm("Start a new restoration mission?")) {
        location.reload();
    }
});

document.querySelectorAll("[data-close]")
    .forEach(button => {
        button.addEventListener("click", () => {
            $(button.dataset.close).close();
        });
    });

// =================================================
// 12. RENDERING ENGINE
// =================================================

let lastTime = 0;

function render(ms) {
    const dt = Math.min(
        (ms - lastTime) / 1000,
        0.05
    );

    lastTime = ms;

    const t = reducedMotion ? 0 : ms / 1000;

    movePlayer(dt);

    g.clearRect(0, 0, 320, 180);

    drawSky(t);
    drawSoil();
    drawPlants(t);
    drawFungi(t);
    drawMicrobes(t);
    drawWorms(t);
    drawWater(t);
    drawSites(t);
    drawPlayer(t);

    if (s.ended) {
        rect(0, 0, 320, 180, "#102319bb");
        rect(35, 57, 250, 65, "#203b2b");

        g.textAlign = "center";
        g.fillStyle = "#d0efa6";
        g.font = "bold 14px monospace";

        g.fillText(
            s.won ? "THE LIVING EARTH" : "MISSION COMPLETE",
            160,
            80
        );

        g.font = "8px monospace";
        g.fillStyle = "#e8e9d2";

        g.fillText(
            s.won
                ? "You restored the hidden ecosystem!"
                : "The meadow still needs your care.",
            160,
            96
        );

        g.fillText("BY M.A. KROMAH", 160, 110);
    }

    ctx.imageSmoothingEnabled = false;

    ctx.drawImage(
        world,
        0, 0,
        canvas.width,
        canvas.height
    );

    $("zoneName").textContent =
        player.y < 56
            ? "The Forgotten Meadow"
            : player.y < 120
            ? "The Rhizosphere"
            : "The Deep Soil";

    requestAnimationFrame(render);
}

updateUI();

observe(
    "Welcome, Soil Guardian. Move using WASD, the arrow keys or by clicking the landscape. Activate the BioLens with B and investigate nearby discoveries with E."
);

requestAnimationFrame(render);


// =================================================
// 13. AUTOMATIC SAVE AND RECOVERY SYSTEM
// =================================================

const SAVE_KEY = "terrabiome_v2_save_01";

let resettingGame = false;

function saveProgress() {
    if (resettingGame) return;

    try {
        const saveData = {
            version: 1,
            state: {
                ...s,
                discovered: [...s.discovered],
                completed: [...s.completed]
            },
            player: { ...player },
            resources: { ...resources },
            savedAt: new Date().toISOString()
        };

        localStorage.setItem(
            SAVE_KEY,
            JSON.stringify(saveData)
        );

    } catch (error) {
        console.warn("Unable to save progress:", error);
    }
}

function loadProgress() {
    try {
        const raw = localStorage.getItem(SAVE_KEY);

        if (!raw) return false;

        const saved = JSON.parse(raw);

        if (
            saved.version !== 1 ||
            !saved.state ||
            !saved.player ||
            !saved.resources
        ) {
            return false;
        }

        s = {
            ...initialState(),
            ...saved.state,
            discovered: new Set(
                saved.state.discovered
            ),
            completed: new Set(
                saved.state.completed
            )
        };

        Object.assign(player, saved.player);
        Object.assign(resources, saved.resources);

        player.walking = false;
        destination = null;

        return true;

    } catch (error) {
        console.warn("Unable to restore progress:", error);
        return false;
    }
}

// Save whenever the game interface updates.

const originalUpdateUI = updateUI;

updateUI = function () {
    originalUpdateUI();
    saveProgress();
};

// Preserve progress when closing or refreshing.

window.addEventListener("pagehide", saveProgress);

document.addEventListener("visibilitychange", () => {
    if (document.hidden) saveProgress();
});


if (loadProgress()) {

    updateUI();

    observe(
        "Welcome back, Soil Guardian. " +
        "Your previous progress has been restored."
    );

} else {

    saveProgress();
}

// Restore sound button appearance.

$("soundBtn").textContent =
    s.sound ? "Sound: On" : "Sound: Off";

$("soundBtn").setAttribute(
    "aria-pressed",
    String(s.sound)
);

// Restart with a clean save.

$("restartBtn").addEventListener("click", event => {

    event.stopImmediatePropagation();

    if (confirm(
        "Start a new mission? Your saved progress will be erased."
    )) {

        resettingGame = true;

        try {
            localStorage.removeItem(SAVE_KEY);
        } catch (error) {
            console.warn(error);
        }

        location.reload();
    }

}, true);

console.log("TerraBiome automatic saving enabled.");

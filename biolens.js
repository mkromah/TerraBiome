
// =================================================
// TERRABIOME — ADVANCED BIOLENS
// BY M.A. KROMAH
// =================================================

(() => {
    "use strict";

    const style = document.createElement("style");

    style.textContent = `
        .bio-inspection {
            background: #0d211c;
            border: 1px solid #527761;
            border-radius: 12px;
            padding: 14px;
            margin: 16px 0;
        }

        .bio-heading {
            color: #9ed9c7;
            font-size: 11px;
            font-weight: bold;
            letter-spacing: 2px;
            margin-bottom: 12px;
        }

        .bio-inspection svg {
            display: block;
            width: 100%;
            height: auto;
            border-radius: 8px;
        }

        .bio-reading {
            background: #203c30;
            border-left: 3px solid #e5c78b;
            padding: 10px;
            margin-top: 12px;
            font-size: 13px;
            line-height: 1.6;
        }

        .bio-scale {
            color: #9aaf9e;
            font-size: 10px;
            margin-top: 8px;
        }

        .bio-inspection text {
            font-family: system-ui, sans-serif;
        }

        #inventoryDialog {
            width: min(730px, 94vw);
        }

        #inventoryDialog h3 {
            color: #e5c78b;
        }
    `;

    document.head.appendChild(style);

    // =================================================
    // 1. ILLUSTRATION HELPERS
    // =================================================

    function text(x, y, value, color = "#e6efdc") {
        return `
            <text x="${x}" y="${y}"
                  font-size="11"
                  fill="${color}">
                ${value}
            </text>
        `;
    }

    function particle(path, color, duration, x, y) {

        if (reducedMotion) {
            return `
                <circle cx="${x}" cy="${y}"
                        r="4" fill="${color}"/>
            `;
        }

        return `
            <circle r="4" fill="${color}">
                <animateMotion
                    dur="${duration}s"
                    repeatCount="indefinite"
                    path="${path}"/>
            </circle>
        `;
    }

    function bacterium(x, y, angle, color) {

        return `
            <g transform="translate(${x} ${y})
                          rotate(${angle})">

                <rect x="-12" y="-5"
                      width="24" height="10"
                      rx="5"
                      fill="${color}"
                      stroke="#d7e9a9"
                      stroke-width="0.8"/>

                <circle cx="-5" cy="0"
                        r="1.4" fill="#355940"/>

                <circle cx="5" cy="0"
                        r="1.4" fill="#355940"/>

                <path d="M12 0 Q23 -9 26 1 T36 2"
                      fill="none"
                      stroke="${color}"/>
            </g>
        `;
    }

    function frame(art) {

        return `
            <svg viewBox="0 0 400 210"
                 role="img"
                 aria-label="Illustration of a soil ecological process">

                <defs>
                    <radialGradient id="bioBG">
                        <stop stop-color="#29483c"/>
                        <stop offset="1"
                              stop-color="#101c19"/>
                    </radialGradient>

                    <marker id="bioArrow"
                            markerWidth="6"
                            markerHeight="6"
                            refX="5"
                            refY="3"
                            orient="auto">
                        <path d="M0 0 L6 3 L0 6 Z"
                              fill="#c9d8b6"/>
                    </marker>
                </defs>

                <rect width="400" height="210"
                      fill="url(#bioBG)"/>

                ${art}

            </svg>
        `;
    }

    // =================================================
    // 2. DECOMPOSER COMMUNITY
    // =================================================

    function decomposition() {

        let cells = "";

        for (let i = 0; i < 9; i++) {

            cells += bacterium(
                115 + noise(i + 51) * 160,
                46 + noise(i + 81) * 108,
                i * 43,
                i % 2 ? "#a9d778" : "#dbbd72"
            );
        }

        return frame(`

            <path d="M24 65 L92 49 L119 92
                     L77 146 L32 123 Z"
                  fill="#b38c57"
                  stroke="#d9bb82"
                  stroke-width="3"/>

            <path d="M35 80 L89 109 M53 63 L71 136"
                  stroke="#765b3a"
                  stroke-width="3"/>

            ${cells}

            <path d="M110 100 Q200 185 315 115"
                  stroke="#a7c6a0"
                  stroke-dasharray="5 4"
                  fill="none"
                  marker-end="url(#bioArrow)"/>

            ${particle(
                "M110 100 Q200 185 315 115",
                "#e0ce79", 4, 200, 145
            )}

            <circle cx="330" cy="93"
                    r="16" fill="#8bbd69"/>

            <circle cx="357" cy="125"
                    r="13" fill="#bfa0df"/>

            ${text(326, 97, "N", "#17271e")}
            ${text(353, 129, "P", "#17271e")}

            ${text(15, 25, "Organic residues")}
            ${text(150, 25, "Decomposers")}
            ${text(285, 174, "Mineral nutrients")}
            ${text(20, 193, "Organic matter → biomass, nutrients and CO₂")}

        `);
    }

    // =================================================
    // 3. MYCORRHIZAL PARTNERSHIP
    // =================================================

    function mycorrhiza() {

        return frame(`

            <path d="M80 0 Q62 70 85 120
                     T85 210"
                  stroke="#8f7653"
                  stroke-width="37"
                  fill="none"/>

            <path d="M80 0 Q62 70 85 120
                     T85 210"
                  stroke="#cfb58c"
                  stroke-width="25"
                  fill="none"/>

            <g fill="none"
               stroke="#cfa6eb"
               stroke-width="2.5">

                <path d="M100 75 L152 48
                         L200 91 L260 57 L360 85"/>

                <path d="M95 118 L153 137
                         L205 110 L268 153 L365 120"/>

                <path d="M152 48 L165 20
                         M200 91 L225 35
                         M260 57 L298 25
                         M153 137 L165 182
                         M268 153 L310 186"/>

            </g>

            <path d="M95 65 Q190 5 310 57"
                  stroke="#e5c78b"
                  stroke-dasharray="5 3"
                  fill="none"
                  marker-end="url(#bioArrow)"/>

            <path d="M320 150 Q205 205 95 135"
                  stroke="#d9b2f4"
                  stroke-dasharray="5 3"
                  fill="none"
                  marker-end="url(#bioArrow)"/>

            ${particle(
                "M95 65 Q190 5 310 57",
                "#ffe08a", 3, 200, 34
            )}

            ${particle(
                "M320 150 Q205 205 95 135",
                "#ddafff", 3, 205, 174
            )}

            ${text(18, 25, "Plant root")}
            ${text(125, 26, "Carbon →", "#ffe08a")}
            ${text(205, 198, "← Phosphorus", "#ddafff")}
            ${text(283, 105, "Fungal hyphae")}

        `);
    }

    // =================================================
    // 4. NITROGEN FIXATION
    // =================================================

    function nitrogenFixation() {

        let bacteria = "";

        for (let i = 0; i < 8; i++) {

            bacteria += bacterium(
                210 + noise(i + 90) * 85,
                75 + noise(i + 140) * 65,
                i * 36,
                "#cce29a"
            );
        }

        return frame(`

            <path d="M95 0 Q65 90 100 210"
                  stroke="#c6a879"
                  stroke-width="25"
                  fill="none"/>

            <path d="M85 95 L175 105"
                  stroke="#b59b70"
                  stroke-width="12"/>

            <ellipse cx="253" cy="105"
                     rx="65" ry="58"
                     fill="#805b61"
                     stroke="#e0b1a9"
                     stroke-width="5"/>

            ${bacteria}

            <path d="M350 35 L296 70"
                  stroke="#9ed9c7"
                  stroke-dasharray="4 3"
                  fill="none"
                  marker-end="url(#bioArrow)"/>

            ${particle(
                "M350 35 L296 70",
                "#a9dff0", 2.5, 320, 50
            )}

            <path d="M197 110 L96 95"
                  stroke="#e5d98b"
                  stroke-dasharray="4 3"
                  fill="none"
                  marker-end="url(#bioArrow)"/>

            ${particle(
                "M197 110 L96 95",
                "#d7e68e", 3, 145, 102
            )}

            ${text(16, 24, "Legume root")}
            ${text(320, 25, "N₂")}
            ${text(204, 180, "Root nodule")}
            ${text(198, 193, "Compatible rhizobia")}
            ${text(110, 77, "Fixed nitrogen", "#d7e68e")}

        `);
    }

    // =================================================
    // 5. EARTHWORMS AND SOIL STRUCTURE
    // =================================================

    function earthworms() {

        let aggregates = "";

        for (let i = 0; i < 34; i++) {

            const x = noise(i + 100) * 400;
            const y = noise(i + 200) * 210;

            aggregates += `
                <ellipse cx="${x}" cy="${y}"
                         rx="${6 + i % 7}"
                         ry="${4 + i % 5}"
                         fill="${i % 2 ?
                             "#826343" : "#a1845b"}"/>
            `;
        }

        return frame(`

            ${aggregates}

            <path d="M178 0 Q145 70 205 117
                     T210 210"
                  stroke="#131d19"
                  stroke-width="40"
                  fill="none"/>

            <path d="M185 45 Q130 70 195 95
                     T245 152"
                  stroke="#975e59"
                  stroke-width="21"
                  stroke-linecap="round"
                  fill="none"/>

            <path d="M185 45 Q130 70 195 95
                     T245 152"
                  stroke="#e5a18f"
                  stroke-width="13"
                  stroke-linecap="round"
                  fill="none"/>

            ${particle(
                "M179 0 Q145 70 205 117 T210 210",
                "#8dcce7", 4, 180, 20
            )}

            ${text(15, 22, "Soil aggregates")}
            ${text(255, 65, "Earthworm")}
            ${text(250, 190, "Burrow / macropore")}
            ${text(15, 193, "Water and air")}

        `);
    }

    // =================================================
    // 6. WATER AND SOIL PORES
    // =================================================

    function waterNetwork() {

        let aggregates = "";

        for (let i = 0; i < 36; i++) {

            aggregates += `
                <ellipse
                    cx="${noise(i + 140) * 400}"
                    cy="${noise(i + 320) * 210}"
                    rx="${10 + i % 7}"
                    ry="${7 + i % 5}"
                    fill="#917451"/>
            `;
        }

        const wet = s.water > 80;

        return frame(`

            ${aggregates}

            <path d="M120 0 Q90 75 165 120
                     T130 210"
                  stroke="${wet ? "#417d9c" : "#162621"}"
                  stroke-width="30"
                  fill="none"/>

            <path d="M285 0 Q245 80 288 135
                     T300 210"
                  stroke="${wet ? "#417d9c" : "#162621"}"
                  stroke-width="35"
                  fill="none"/>

            ${particle(
                "M120 0 Q90 75 165 120 T130 210",
                "#96d7f4", 3, 120, 25
            )}

            ${particle(
                "M285 0 Q245 80 288 135 T300 210",
                "#96d7f4", 4, 280, 30
            )}

            ${text(12, 22, "Soil particles")}
            ${text(165, 85, "Pore space")}
            ${text(16, 190, "Water movement", "#96d7f4")}
            ${text(
                230, 190,
                wet ? "Oxygen restricted" : "Air-filled pores"
            )}

        `);
    }

    // =================================================
    // 7. ORGANIC SURFACE COVER
    // =================================================

    function surfaceCover() {

        let leaves = "";

        for (let i = 0; i < 14; i++) {

            leaves += `
                <ellipse
                    cx="${15 + i * 29}"
                    cy="${55 + i % 3 * 7}"
                    rx="17" ry="5"
                    transform="rotate(${i % 2 ? 12 : -12}
                        ${15 + i * 29} 60)"
                    fill="${i % 2 ?
                        "#b58c53" : "#c4a36b"}"/>
            `;
        }

        return frame(`

            <rect width="400" height="48"
                  fill="#6f9382"/>

            <rect y="65" width="400" height="145"
                  fill="#634a33"/>

            ${leaves}

            <g stroke="#b5d6df"
               stroke-dasharray="4 3"
               fill="none">

                <path d="M80 30 L80 135"/>
                <path d="M190 30 L190 155"/>
                <path d="M310 30 L310 135"/>

            </g>

            ${particle(
                "M80 30 L80 135",
                "#92d4eb", 3, 80, 90
            )}

            ${particle(
                "M310 30 L310 135",
                "#92d4eb", 4, 310, 90
            )}

            ${bacterium(130, 110, 30, "#b5d67f")}
            ${bacterium(245, 150, -25, "#c6d985")}

            ${text(15, 23, "Rainfall")}
            ${text(145, 50, "Protective litter")}
            ${text(15, 190, "Reduced moisture loss")}
            ${text(240, 190, "Decomposition")}

        `);
    }

    // =================================================
    // 8. LIVE ECOLOGICAL OBSERVATIONS
    // =================================================

    const inspections = {

        decomposers: {
            draw: decomposition,
            reading: () =>
                "Microbial activity: " + s.microbes +
                "/100. Organic carbon: " + s.carbon +
                "/100. Decomposition depends on substrate, " +
                "moisture and other environmental conditions."
        },

        mycorrhiza: {
            draw: mycorrhiza,
            reading: () =>
                "Fungal networks: " + s.fungi +
                "/100. Available phosphorus: " +
                s.phosphorus +
                "/100. Healthy partnerships can support " +
                "plant nutrient acquisition."
        },

        rhizobia: {
            draw: nitrogenFixation,
            reading: () =>
                "Available nitrogen: " + s.nitrogen +
                "/100. Legume partnership: " +
                (s.legumes > 0 ?
                    "Established." : "Not established.") +
                " Fixed nitrogen initially supports the " +
                "host plant; soil inputs develop over time."
        },

        earthworms: {
            draw: earthworms,
            reading: () =>
                "Soil structure: " + s.structure +
                "/100. Habitat: " +
                (s.completed.has("worms") ?
                    "Protected." : "Needs protection.") +
                " Soil fauna contribute to pore development."
        },

        water: {
            draw: waterNetwork,
            reading: () =>
                "Moisture: " + s.water +
                "/100. Status: " +
                (s.water < 35 ? "Dry." :
                 s.water > 80 ? "Waterlogging risk." :
                 "Within the game target range.")
        },

        litter: {
            draw: surfaceCover,
            reading: () =>
                "Protective mulch: " +
                (s.mulch > 0 ?
                    s.mulch + " days remaining." :
                    "Inactive.") +
                " Surface cover helps conserve moisture."
        }
    };

    // =================================================
    // 9. CONNECT TO DISCOVERY WINDOWS
    // =================================================

    const previousShowSite = showSite;

    showSite = function (site) {

        previousShowSite(site);

        const inspection = inspections[site.id];

        if (!inspection) return;

        const panel = document.createElement("section");

        panel.className = "bio-inspection";

        panel.innerHTML = `
            <div class="bio-heading">
                BIOLENS / ECOLOGICAL INSPECTION
            </div>

            ${inspection.draw()}

            <div class="bio-reading">
                <strong>Current ecosystem observation</strong>
                <br>
                ${inspection.reading()}
            </div>

            <div class="bio-scale">
                Stylized scientific illustration.
                Organisms, processes and timescales
                are simplified and not to scale.
            </div>
        `;

        const content = $("inventoryContent");
        const heading = content.querySelector("h3");

        if (heading) {
            heading.after(panel);
        } else {
            content.prepend(panel);
        }
    };

    console.log("TerraBiome advanced BioLens enabled.");

})();

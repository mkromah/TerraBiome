
// =================================================
// TERRABIOME — SCIENTIFIC REFERENCES AND CREDITS
// BY M.A. KROMAH
// =================================================

(() => {
    "use strict";

    const dialog = document.createElement("dialog");

    dialog.id = "scienceDialog";

    dialog.style.cssText = `
        width:min(750px,94vw);
        max-height:88vh;
        padding:24px;
    `;

    const style = document.createElement("style");

    style.textContent = `
        .science-section {
            background:#20352a;
            border:1px solid #3d5944;
            border-radius:9px;
            padding:16px;
            margin:14px 0;
        }

        .science-section h3 {
            color:#b5df8b;
            margin-top:0;
        }

        .science-reference {
            border-bottom:1px solid #3d5944;
            padding:12px 0;
        }

        .science-reference:last-child {
            border-bottom:none;
        }

        .science-reference a {
            color:#b5df8b;
            text-decoration:none;
            line-height:1.6;
            font-weight:600;
        }

        .science-reference a:hover {
            text-decoration:underline;
        }

        .science-reference p {
            color:#bdcdbd;
            font-size:13px;
            margin:6px 0;
        }

        .science-credit {
            text-align:center;
            color:#e5c78b;
            letter-spacing:3px;
            font-weight:bold;
            margin:22px 0;
        }
    `;

    document.head.appendChild(style);

    dialog.innerHTML = `

        <button class="dialog-close"
                id="closeScience">
            Close
        </button>

        <h2>Science & Credits</h2>

        <p style="color:#e5c78b">
            TERRABIOME — The Invisible Kingdom
        </p>

        <section class="science-section">

            <h3>Why Soil Matters</h3>

            <p>
                Soil is a living ecosystem containing
                microorganisms, fungi, plant roots and
                diverse soil animals. Their interactions
                contribute to nutrient cycling, water
                regulation, organic matter decomposition
                and ecosystem resilience.
            </p>

            <p>
                TerraBiome makes these often invisible
                ecological relationships accessible
                through exploration, interactive
                illustrations and strategic restoration.
            </p>

        </section>

        <section class="science-section">

            <h3>Scientific Foundations</h3>

            <div class="science-reference">

                <a href="https://www.fao.org/interactive/soil-biodiversity/en/"
                   target="_blank"
                   rel="noopener noreferrer">

                    FAO (2020) — The State of Knowledge
                    of Soil Biodiversity

                </a>

                <p>
                    Soil biodiversity, ecosystem functions,
                    decomposition and soil conservation.
                </p>

            </div>

            <div class="science-reference">

                <a href="https://www.nrcs.usda.gov/conservation-basics/soil/soil-health/soil-health-management"
                   target="_blank"
                   rel="noopener noreferrer">

                    USDA NRCS — Soil Health Management

                </a>

                <p>
                    Soil protection, biological activity,
                    living roots, soil cover and reduced
                    disturbance.
                </p>

            </div>

            <div class="science-reference">

                <a href="https://doi.org/10.1146/annurev-arplant-042110-103846"
                   target="_blank"
                   rel="noopener noreferrer">

                    Smith & Smith (2011) — Roles of
                    Arbuscular Mycorrhizas in Plant
                    Nutrition and Growth

                </a>

                <p>
                    Annual Review of Plant Biology.
                    Plant-fungal partnerships and
                    nutrient acquisition.
                </p>

            </div>

            <div class="science-reference">

                <a href="https://extension.psu.edu/inoculation-of-forage-and-grain-legumes"
                   target="_blank"
                   rel="noopener noreferrer">

                    Penn State Extension — Inoculation
                    of Forage and Grain Legumes

                </a>

                <p>
                    Rhizobia, root nodules and
                    symbiotic nitrogen fixation.
                </p>

            </div>

            <div class="science-reference">

                <a href="https://doi.org/10.1038/s41559-023-01986-1"
                   target="_blank"
                   rel="noopener noreferrer">

                    Karst et al. (2023) — Positive
                    Citation Bias and Overinterpreted
                    Results Lead to Misinformation on
                    Common Mycorrhizal Networks in Forests

                </a>

                <p>
                    Nature Ecology & Evolution.
                    Scientific caution when interpreting
                    underground fungal relationships.
                </p>

            </div>

        </section>

        <section class="science-section">

            <h3>Understanding the Simulation</h3>

            <p>
                TerraBiome is a scientifically informed
                educational game, not a validated
                quantitative soil model.
            </p>

            <p>
                Ecological indicators ranging from 0 to 100
                are fictional gameplay indices rather than
                measured percentages or laboratory values.
                Biological timescales are compressed, and
                organism sizes are not represented to scale.
            </p>

            <p>
                Real ecological outcomes depend on soil type,
                climate, organism species, plant species
                and environmental conditions.
            </p>

        </section>

        <section class="science-section">

            <h3>Development Credits</h3>

            <p>
                <strong>Project developer:</strong>
                M.A. Kromah
            </p>

            <p>
                <strong>Development technologies:</strong>
                HTML5, CSS, JavaScript, Canvas API,
                SVG and Web Audio API.
            </p>

            <p>
                <strong>Creative inspiration:</strong>
                Stardew Valley — cozy exploration,
                rewarding progression, environmental
                storytelling and resource management.
            </p>

            <p>
                TerraBiome is an independent project.
                No Stardew Valley sprites, characters,
                music or other game assets are used.
            </p>

            <p>
    <strong>Artificial intelligence disclosure:</strong>
    OpenAI ChatGPT was used to assist with
    brainstorming ideas, identifying relevant
    scientific content and code debugging.
</p>
        

        </section>

        <section class="science-section">

            <h3>About the Hackathon</h3>

            <p>
                Created during the SOILSCAPE
                Game Hackathon 2026.
            </p>

            <p>
                <strong>Theme:</strong>
                UNDERGROUND — Design the Invisible
            </p>

            <p>
                <a href="https://soilscape.eu/"
                   target="_blank"
                   rel="noopener noreferrer"
                   style="color:#b5df8b">

                    Learn more about SOILSCAPE

                </a>
            </p>

        </section>

        <div class="science-credit">
            BY M.A. KROMAH
        </div>

        <p style="text-align:center;color:#9aaf9e">
            Explore the unseen. Restore the living.
        </p>

    `;

    document.body.appendChild(dialog);

    const button = document.createElement("button");

    button.textContent = "Science & Credits";

    button.addEventListener("click", () => {

        if (document.querySelector("dialog[open]")) {
            return;
        }

        keys.clear();
        destination = null;

        dialog.showModal();
    });

    document.querySelector(
        ".header-controls"
    ).appendChild(button);

    $("closeScience").addEventListener(
        "click",
        () => dialog.close()
    );

    console.log(
        "TerraBiome scientific references and credits enabled."
    );

})();

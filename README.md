# TerraBiome — The Invisible Kingdom

*Explore the unseen. Restore the living.*

[![Play on itch.io](https://img.shields.io/badge/Play%20on-itch.io-FA5C5C?logo=itch.io&logoColor=white)](https://mkromah.itch.io/terrabiome)
![HTML5](https://img.shields.io/badge/HTML5-Browser%20Game-E34F26)
![Version](https://img.shields.io/badge/Game-v2.0-527A48)
![Hackathon](https://img.shields.io/badge/SOILSCAPE-2026-89743E)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Play TerraBiome for free:** [Itch.io](https://mkromah.itch.io/terrabiome) · [GitHub Pages](https://mkromah.github.io/TerraBiome/) · [Download v2.0.0](https://github.com/mkromah/TerraBiome/releases/tag/v2.0.0)

## Overview

TerraBiome is a science-informed strategy, exploration and ecosystem restoration game about the hidden life beneath our feet. It combines soil microbiology, plant biology and ecology with interactive storytelling and resource management.

As a Soil Guardian, your mission is to restore a degraded meadow within twelve game days. Explore underground habitats, uncover ecological relationships, manage limited resources and prepare the ecosystem for drought and heavy rainfall.

The game was developed during the SOILSCAPE Game Hackathon, 27–29 November 2026, under the theme **UNDERGROUND — Design the Invisible**.

## Game features

- Explore a pixel-art underground ecosystem.
- Discover six ecological processes with the animated BioLens.
- Manage compost, water, mulch, seeds and daily energy.
- Monitor eight ecological indicators and observe the consequences of your decisions.
- Protect fungal and earthworm habitats, establish legumes and improve soil conditions.
- Respond to drought and heavy rainfall across a twelve-day campaign.
- Unlock scientific discoveries in the Field Journal.
- Experience adaptive ambient music, adjustable volume and automatic saving (subject to browser storage availability).

## Scientific foundations

| Ecological process | Educational focus |
| --- | --- |
| Organic matter decomposition | Microbial activity and nutrient cycling |
| Mycorrhizal symbiosis | Plant–fungal nutrient exchange |
| Biological nitrogen fixation | Rhizobia and legume root nodules |
| Earthworm activity | Soil aggregation, structure and pore formation |
| Soil water dynamics | Moisture availability and environmental stress |
| Surface litter and mulching | Soil cover, organic matter and water conservation |

The ecosystem monitor tracks soil moisture, organic carbon, microbial activity, fungal networks, available nitrogen, available phosphorus, soil structure and plant vitality.

**Scientific limitations:** TerraBiome is an educational simulation, not a calibrated or validated soil model. The 0–100 indicators are fictional gameplay indices, not measured percentages or laboratory values. Biological timescales and organism sizes are simplified.

## How to play

| Control | Action |
| --- | --- |
| WASD / Arrow keys | Move |
| Mouse click | Move toward a location |
| E | Interact with a nearby ecological site |
| B | Toggle BioLens |
| End Day | Advance the simulation |

Activate the BioLens before investigating unfamiliar sites. Read the scientific observations, monitor soil conditions and plan interventions before advancing each day.

Desktop browsers are recommended. Mobile compatibility and the full revised campaign balance have not been comprehensively tested.

## Technical architecture

TerraBiome uses HTML5, CSS and vanilla JavaScript, with the Canvas API for pixel-art rendering, SVG for scientific illustrations, the Web Audio API for procedural audio and localStorage for game progress.

The version 2.0 source code is available in this repository and is organized into the following modules.

| File | Purpose |
| --- | --- |
| `index.html` | Game interface and layout |
| `v2.js` | Core engine, ecological simulation, movement and save system |
| `balance.js` | Campaign balance, delayed ecological effects and resource constraints |
| `visuals.js` | Procedural environmental graphics |
| `biolens.js` | Animated scientific discovery illustrations |
| `story.js` | Opening narrative and mission introduction |
| `audio.js` | Adaptive ambient music and volume controls |
| `science.js` | Scientific references, limitations and development credits |

Clone the repository and serve the game locally using Python (no additional dependencies are required):

```bash
git clone https://github.com/mkromah/TerraBiome.git
cd TerraBiome
python -m http.server 8000
```

Then open `http://localhost:8000` in a browser.

## Scientific reading

- FAO. (2020). [The State of Knowledge of Soil Biodiversity](https://www.fao.org/interactive/soil-biodiversity/en/).
- USDA Natural Resources Conservation Service. [Soil Health Management](https://www.nrcs.usda.gov/conservation-basics/soil/soil-health/soil-health-management).
- Smith, S. E., & Smith, F. A. (2011). [Roles of Arbuscular Mycorrhizas in Plant Nutrition and Growth](https://doi.org/10.1146/annurev-arplant-042110-103846). *Annual Review of Plant Biology*.
- Penn State Extension. [Inoculation of Forage and Grain Legumes](https://extension.psu.edu/inoculation-of-forage-and-grain-legumes).
- Karst, J., Jones, M. D., & Hoeksema, J. D. (2023). [Positive citation bias and overinterpreted results lead to misinformation on common mycorrhizal networks in forests](https://doi.org/10.1038/s41559-023-01986-1). *Nature Ecology & Evolution*.

## Hackathon and development credits

**Project developer:** M.A. Kromah

**Event:** [SOILSCAPE Game Hackathon 2026](https://itch.io/jam/soilscape-italia-2026)

**Creative inspiration:** Stardew Valley's cozy exploration, progression and resource management. TerraBiome is an independent project and does not use Stardew Valley game assets.

**AI disclosure:** OpenAI ChatGPT assisted with brainstorming, scientific content identification, substantial code generation and debugging, procedural graphics, audio implementation, narrative and promotional artwork. The project developer directed development, integrated the code and performed browser-based playtesting.

The game was submitted by email and acknowledged by an event organizer. No judging result or formal AI-use eligibility determination is claimed here.

## Project status and license

Version 2.0 is playable on [itch.io](https://mkromah.itch.io/terrabiome) and [GitHub Pages](https://mkromah.github.io/TerraBiome/). The packaged game is available from [GitHub Releases](https://github.com/mkromah/TerraBiome/releases/tag/v2.0.0). The game source code is available in this repository.

The source code and associated software documentation are licensed under the [MIT License](LICENSE), to the extent the developer holds the relevant rights. Promotional artwork is not included in this license grant; third-party materials, if any, remain subject to their own terms.

---

**BY M.A. KROMAH**

*Healthy soil is not simply dirt. It is a living kingdom.*

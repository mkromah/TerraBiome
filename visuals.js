
// =================================================
// TERRABIOME 2.1 — LIVING WORLD GRAPHICS
// BY M.A. KROMAH
// =================================================

(() => {
    "use strict";

    function polygon(points, color) {
        g.fillStyle = color;
        g.beginPath();

        points.forEach(([x, y], i) => {
            if (i === 0) g.moveTo(x, y);
            else g.lineTo(x, y);
        });

        g.closePath();
        g.fill();
    }

    // =================================================
    // 1. ATMOSPHERIC LANDSCAPE
    // =================================================

    drawSky = function (t) {

        const drought = s.weather === "Drought";
        const rain = s.weather === "Heavy rain";
        const restored = s.plant >= 65;

        const sky = g.createLinearGradient(0, 0, 0, 56);

        sky.addColorStop(
            0,
            rain ? "#405765" :
            drought ? "#c18b55" : "#649cae"
        );

        sky.addColorStop(
            1,
            rain ? "#849a98" :
            drought ? "#efcd91" : "#c4d7ac"
        );

        rect(0, 0, 320, 56, sky);

        // Sun and atmospheric glow

        if (!rain) {

            circle(274, 17, 15, "#ffe6a51a");
            circle(274, 17, 12, "#ffe6a533");
            circle(274, 17, 9, "#f9e4aa");

        }

        // Layered distant mountains

        polygon([
            [0, 43], [31, 19], [58, 38],
            [103, 12], [148, 42],
            [194, 17], [242, 42],
            [283, 22], [320, 39],
            [320, 56], [0, 56]
        ], drought ? "#ad9471" : "#88a89d");

        polygon([
            [0, 48], [39, 32], [78, 46],
            [123, 27], [164, 45],
            [217, 29], [265, 47],
            [304, 34], [320, 44],
            [320, 56], [0, 56]
        ], drought ? "#8f8759" : "#587f6a");

        // Distant forest

        for (let i = 0; i < 35; i++) {

            const x = i * 10;
            const h = 5 + noise(i + 810) * 10;

            polygon([
                [x, 48 - h],
                [x - 5, 49],
                [x + 5, 49]
            ], drought ? "#77794c" : "#42694f");
        }

        // Moving clouds

        for (let i = 0; i < 5; i++) {

            const x =
                ((i * 79 + t * 1.7) % 360) - 30;

            const y = 5 + (i % 3) * 6;

            const color = rain
                ? "#a2b0b0"
                : "#e7e8ce";

            rect(x, y + 3, 28, 4, color);
            rect(x + 5, y, 16, 7, color);
            rect(x + 10, y - 2, 7, 3, color);
        }

        // Meadow surface

        rect(
            0, 47, 320, 9,
            drought ? "#96804a" :
            restored ? "#739c4e" : "#71854e"
        );

        rect(0, 53, 320, 3, "#465d38");

        // Varied grass and wildflowers

        for (let i = 0; i < 135; i++) {

            const x = noise(i + 1300) * 320;
            const h = 2 + noise(i + 700) * 5;

            const color = drought
                ? ["#ae9154", "#c4a668", "#897740"][i % 3]
                : ["#547b3b", "#86b85a", "#a4c779"][i % 3];

            rect(x, 49 - h, 1, h, color);

            if (restored && !drought && i % 9 === 0) {

                const flower =
                    ["#f0cb70", "#e9abb9", "#e8e2c6"][i % 3];

                rect(x - 1, 47 - h, 3, 2, flower);
            }
        }

        // Butterflies in recovered meadow

        if (restored && !drought && !rain) {

            for (let i = 0; i < 5; i++) {

                const x =
                    10 + (i * 61 + t * 4) % 300;

                const y =
                    28 + Math.sin(t * 1.5 + i) * 8;

                const wing =
                    Math.sin(t * 9 + i) > 0 ? 3 : 1;

                rect(x - wing, y, wing, 3, "#efd18a");
                rect(x + 1, y, wing, 3, "#e6a86f");
                rect(x, y, 1, 4, "#574635");
            }
        }
    };

    // =================================================
    // 2. LAYERED SOIL TEXTURES
    // =================================================

    drawSoil = function () {

        const dry = s.water < 35;
        const wet = s.water > 75;

        const top = dry ? "#896344" :
                    wet ? "#503b30" : "#6d4c35";

        const middle = dry ? "#6b5039" :
                       wet ? "#40332b" : "#50392c";

        const deep = wet ? "#292a27" : "#342a24";

        rect(0, 56, 320, 124, top);
        rect(0, 95, 320, 85, middle);
        rect(0, 139, 320, 41, deep);

        // Irregular soil layer boundaries

        for (let x = 0; x < 320; x += 3) {

            rect(
                x, 91 + noise(x + 90) * 6,
                3, 4, middle
            );

            rect(
                x, 134 + noise(x + 120) * 7,
                3, 5, deep
            );
        }

        // Soil aggregates

        for (let i = 0; i < 650; i++) {

            const x = noise(i + 101) * 320;
            const y = 57 + noise(i + 407) * 122;

            const w = 1 + i % 4;

            const color = [
                "#b18a6033",
                "#211b1938",
                "#d1a87522"
            ][i % 3];

            rect(x, y, w, 2, color);
        }

        // Underground exploration tunnels

        const paths = [
            [
                [25, 55], [36, 80], [61, 96],
                [110, 110], [150, 99],
                [204, 111], [246, 83], [285, 55]
            ],
            [
                [61, 96], [86, 143],
                [155, 156], [240, 144], [246, 83]
            ]
        ];

        paths.forEach(path => {

            line(path, "#291f1a", 12);
            line(path, "#97734d", 9);
            line(path, "#624831", 6);
        });

        // Mineral fragments and stones

        for (let i = 0; i < 48; i++) {

            const x = 5 + noise(i + 700) * 305;
            const y = 63 + noise(i + 850) * 111;

            const size = 2 + i % 4;

            rect(x, y, size + 2, size, "#3a3027");
            rect(x, y - 1, size + 1, size, "#87765c");
            rect(x + 1, y - 2, size - 1, 1, "#b1a080");
        }

        // Organic residues

        for (let i = 0; i < s.carbon / 3; i++) {

            const x = noise(i + 910) * 315;
            const y = 58 + noise(i + 930) * 32;

            rect(x, y, 4, 2, "#9b7446");
            rect(x + 1, y - 1, 2, 1, "#c19a5e");
        }

        // Protective mulch

        if (s.mulch > 0) {

            for (let i = 0; i < 75; i++) {

                const x = noise(i + 300) * 320;

                rect(x, 54 + i % 3, 5, 2, "#b68a53");
                rect(x, 54 + i % 3, 3, 1, "#dfbd7d");
            }
        }

        // Surface cracks under moisture stress

        if (dry && s.mulch === 0) {

            for (let i = 0; i < 12; i++) {

                const x = noise(i + 455) * 310;

                line([
                    [x, 55],
                    [x + 3, 61],
                    [x - 1, 66],
                    [x + 5, 71]
                ], "#3a2b24", 1);

            }
        }

        // Surface pooling when soil is too wet

        if (s.water > 80) {

            for (let i = 0; i < 5; i++) {

                const x = noise(i + 100) * 285;

                rect(x, 53, 20, 2, "#719cae");
                rect(x + 4, 53, 12, 1, "#a9d4db");
            }
        }
    };

    // =================================================
    // 3. LIVING VEGETATION AND ROOT SYSTEMS
    // =================================================

    drawPlants = function (t) {

        [58, 150, 246, 292].forEach((x, i) => {

            const healthy = s.plant >= 50;
            const dry = s.water < 35;

            const height = 9 + s.plant * 0.23;
            const top = 49 - height;

            const sway = Math.sin(t + i) * 1.4;

            const dark = dry
                ? "#817440" : "#3c653a";

            const light = dry
                ? "#b8a366" :
                healthy ? "#95c665" : "#8b9a59";

            line(
                [[x, 51], [x + sway, top]],
                dark,
                2
            );

            // Shaded organic leaf shapes

            for (let k = 0; k < 4; k++) {

                const y = top + 3 + k * height / 5;
                const side = k % 2 ? 1 : -1;

                polygon([
                    [x, y + 3],
                    [x + side * 7, y - 1],
                    [x + side * 12, y - 2],
                    [x + side * 8, y + 3]
                ], dark);

                polygon([
                    [x, y + 2],
                    [x + side * 7, y - 2],
                    [x + side * 11, y - 2],
                    [x + side * 6, y + 1]
                ], light);
            }

            // Flowering signals recovery

            if (s.plant >= 65 && !dry) {

                const flower = [
                    "#e6b2bb",
                    "#eed07b",
                    "#e9dfbd",
                    "#d9acd5"
                ][i];

                rect(x - 3, top - 2, 7, 4, flower);
                rect(x - 1, top - 4, 3, 8, flower);
                rect(x, top - 1, 2, 2, "#c18c4a");
            }

            // Main roots

            const depth = 27 + s.plant * 0.35;

            line([
                [x, 55],
                [x - 4, 68],
                [x + 3, 81],
                [x - 2, 55 + depth]
            ], "#705239", 4);

            line([
                [x, 55],
                [x - 4, 68],
                [x + 3, 81],
                [x - 2, 55 + depth]
            ], "#d0b185", 2);

            // Secondary and fine roots

            for (let k = 0; k < 6; k++) {

                const y = 63 + k * depth / 7;
                const side = k % 2 ? 1 : -1;

                line([
                    [x, y],
                    [x + side * 9, y + 5],
                    [x + side * 17, y + 11]
                ], "#b69a72");

                line([
                    [x + side * 9, y + 5],
                    [x + side * 11, y + 14]
                ], "#8f7958");

                line([
                    [x + side * 15, y + 9],
                    [x + side * 21, y + 7]
                ], "#8f7958");
            }

            // Legume-associated root nodules

            if (s.legumes && i === 2) {

                for (let k = 0; k < 5; k++) {

                    const nx = x + (k % 2 ? -4 : 5);
                    const ny = 68 + k * 5;

                    circle(nx, ny, 2.5, "#b98483");
                    circle(nx - 0.5, ny - 1, 1, "#edbdac");
                }
            }
        });
    };

    // =================================================
    // 4. DYNAMIC WEATHER EFFECTS
    // =================================================

    function drawWeather(t) {

        if (s.weather === "Heavy rain") {

            for (let i = 0; i < 65; i++) {

                const x = noise(i + 1200) * 320;

                const y =
                    (noise(i + 2000) * 56 + t * 65) % 56;

                line([
                    [x, y],
                    [x - 2, y + 5]
                ], "#c6dfe888");
            }
        }

        if (s.weather === "Drought") {

            rect(0, 0, 320, 56, "#df9a3820");

            for (let i = 0; i < 15; i++) {

                const x =
                    (noise(i + 3100) * 320 + t * 4) % 320;

                const y = 37 + noise(i + 4000) * 12;

                rect(x, y, 2, 1, "#e6c38a66");
            }
        }
    }

    const originalDrawSites = drawSites;

    drawSites = function (t) {

        drawWeather(t);
        originalDrawSites(t);
    };

    console.log("TerraBiome living world graphics enabled.");

})();

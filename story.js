
// =================================================
// TERRABIOME — STORY AND OPENING EXPERIENCE
// BY M.A. KROMAH
// =================================================

(() => {
    "use strict";

    const style = document.createElement("style");

    style.textContent = `
        #storyDialog {
            width: min(700px, 94vw);
            text-align: center;
            padding: 32px;
            background: radial-gradient(
                ellipse at top,
                #2d4935,
                #101f19 80%
            );
            border: 1px solid #779465;
            box-shadow: 0 0 60px #0008;
        }

        #storyDialog::backdrop {
            background: #07110ee8;
        }

        .story-brand {
            color: #b5df8b;
            font-size: clamp(28px, 6vw, 48px);
            font-weight: 800;
            letter-spacing: 2px;
            margin: 8px 0;
        }

        .story-subtitle {
            color: #e5c78b;
            letter-spacing: 3px;
            font-size: 13px;
        }

        .story-art {
            width: 100%;
            max-height: 155px;
            margin: 20px 0;
        }

        .story-narrative {
            color: #e8efdf;
            line-height: 1.8;
            font-size: 15px;
        }

        .story-mission {
            background: #29473580;
            border: 1px solid #547358;
            border-radius: 10px;
            padding: 14px;
            margin: 20px 0;
            text-align: left;
        }

        .story-mission strong {
            color: #b5df8b;
        }

        #beginJourney {
            width: 100%;
            padding: 16px;
            background: #466d43;
            color: #f1f6df;
            font-size: 16px;
            font-weight: bold;
            letter-spacing: 2px;
        }

        #beginJourney:hover {
            background: #64894e;
        }

        .story-credit {
            color: #e5c78b;
            letter-spacing: 3px;
            font-size: 11px;
            margin-top: 22px;
        }

        .story-event {
            color: #9aaf9e;
            font-size: 11px;
            margin-top: 8px;
        }
    `;

    document.head.appendChild(style);

    const story = document.createElement("dialog");

    story.id = "storyDialog";

    story.setAttribute(
        "aria-labelledby",
        "storyTitle"
    );

    story.innerHTML = `

        <div class="story-brand" id="storyTitle">
    TerraBiome
</div>

        <div class="story-subtitle">
            THE INVISIBLE KINGDOM
        </div>

        <svg class="story-art"
             viewBox="0 0 500 155"
             aria-hidden="true">

            <rect width="500" height="155"
                  rx="8" fill="#1b3027"/>

            <circle cx="416" cy="31"
                    r="19" fill="#e5ca89"/>

            <path d="M0 70 L75 25 L150 70
                     L230 17 L330 70
                     L420 43 L500 70"
                  fill="#51725e"/>

            <rect y="70" width="500"
                  height="12" fill="#849154"/>

            <rect y="82" width="500"
                  height="73" fill="#49382b"/>

            <g stroke="#bca77c"
               stroke-width="2"
               fill="none">

                <path d="M110 82 L105 105
                         L118 130 L112 150
                         M105 105 L80 125
                         M118 130 L145 145"/>

                <path d="M250 82 L255 110
                         L240 145
                         M255 110 L285 130
                         M250 120 L220 140"/>

                <path d="M390 82 L380 107
                         L395 145
                         M380 107 L350 125"/>

            </g>

            <g stroke="#829f59"
               stroke-width="4">

                <path d="M110 82 L110 47
                         M100 55 L110 60
                         M110 52 L125 46"/>

                <path d="M250 82 L250 42
                         M235 55 L250 60
                         M250 49 L267 45"/>

                <path d="M390 82 L390 48
                         M375 57 L390 64
                         M390 53 L405 47"/>

            </g>

            <g stroke="#c5a0dd"
               stroke-width="1.5"
               fill="none">

                <path d="M45 125 L90 110
                         L140 135 L190 110
                         L245 128 L300 115
                         L350 138 L420 115"/>

                <path d="M140 135 L155 150
                         M190 110 L180 90
                         M300 115 L320 95"/>

            </g>

            <g fill="#b4d785">
                <circle cx="70" cy="108" r="3"/>
                <circle cx="170" cy="136" r="3"/>
                <circle cx="210" cy="103" r="2"/>
                <circle cx="330" cy="145" r="3"/>
                <circle cx="450" cy="125" r="2"/>
            </g>

        </svg>

        <div class="story-narrative">

            <p>
                Once, this meadow flourished.
                Today, its plants are struggling,
                its soil is degrading, and the
                hidden relationships that sustain
                life are beginning to break down.
            </p>

            <p>
                Beneath your feet lies an extraordinary
                world of microorganisms, roots, fungi
                and soil animals.
            </p>

            <p>
                <strong style="color:#e5c78b">
                    You are the Soil Guardian.
                </strong>
            </p>

            <p>
                Your mission is not simply to grow plants,
                but to restore the living relationships
                that make their survival possible.
            </p>

        </div>

        <div class="story-mission">

            <strong>YOUR MISSION</strong>

            <p>
                Explore the underground world.
                Use your BioLens to uncover six
                ecological processes. Restore the soil
                and help the meadow withstand drought
                and heavy rainfall within twelve game days.
            </p>

            <p>
                Every decision matters.
                Observe before you intervene.
            </p>

        </div>

        <button id="beginJourney">
            BEGIN YOUR JOURNEY
        </button>

        <div class="story-credit">
            BY M.A. KROMAH
        </div>

        <div class="story-event">
            SOILSCAPE GAME HACKATHON 2026
            <br>
            UNDERGROUND — Design the Invisible
        </div>

    `;

    // Replace the HTML line break with normal layout.
    document.body.appendChild(story);

    const STORY_KEY = "terrabiome_intro_seen";

    function markStorySeen() {
        try {
            localStorage.setItem(STORY_KEY, "yes");
        } catch (error) {
            console.warn(error);
        }
    }

    function openStory() {

        if (document.querySelector("dialog[open]")) {
            return;
        }

        keys.clear();
        destination = null;

        document.getElementById(
            "beginJourney"
        ).textContent =
            s.day > 1 || s.discovered.size > 0
                ? "CONTINUE YOUR JOURNEY"
                : "BEGIN YOUR JOURNEY";

        story.showModal();
    }

    document.getElementById(
        "beginJourney"
    ).addEventListener("click", () => {

        markStorySeen();

        story.close();

        if (!s.ended) {
            observe(
                "Your journey begins beneath the meadow. " +
                "Activate the BioLens and investigate " +
                "the hidden ecological relationships."
            );
        }

        canvas.focus();

        playSound(660);
    });

    story.addEventListener("close", markStorySeen);

    const storyButton = document.createElement("button");

    storyButton.textContent = "Story";

    storyButton.addEventListener("click", openStory);

    document.querySelector(
        ".header-controls"
    ).prepend(storyButton);

    let seen = false;

    try {
        seen =
            localStorage.getItem(STORY_KEY) === "yes";
    } catch (error) {
        console.warn(error);
    }

    if (!seen) {
        openStory();
    }

    console.log(
        "TerraBiome storytelling enabled."
    );

})();

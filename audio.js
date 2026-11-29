
// =================================================
// TERRABIOME — ADAPTIVE ATMOSPHERIC SOUNDTRACK
// BY M.A. KROMAH
// =================================================

(() => {
    "use strict";

    let master = null;
    let timer = null;
    let chordIndex = 0;

    // =================================================
    // PLAYER VOLUME CONTROL
    // =================================================

    let playerVolume = 0.75;

    try {
        const savedVolume = localStorage.getItem(
            "terrabiome_volume"
        );

        if (savedVolume !== null) {
            const value = Number(savedVolume);

            if (Number.isFinite(value)) {
                playerVolume = Math.max(
                    0, Math.min(1.5, value)
                );
            }
        }
    } catch (error) {
        console.warn(error);
    }

    const volumePanel = document.createElement("div");

    volumePanel.style.cssText = `
        display:flex;
        align-items:center;
        gap:8px;
        padding:8px 12px;
        background:#20382b;
        border:1px solid #52715a;
        border-radius:7px;
    `;

    volumePanel.innerHTML = `
        <label for="volumeSlider"
               style="font-size:13px">
            🔊
        </label>

        <input
            id="volumeSlider"
            type="range"
            min="0"
            max="100"
            step="1"
            value="${Math.round(playerVolume / 1.5 * 100)}"
            aria-label="Game volume"
            style="
                width:85px;
                accent-color:#b5df8b;
                cursor:pointer;
            "
        >

        <span id="volumePercentage"
              style="
                  color:#e5c78b;
                  font-size:12px;
                  min-width:35px;
              ">
            ${Math.round(playerVolume / 1.5 * 100)}%
        </span>
    `;

    $("soundBtn").after(volumePanel);

    $("volumeSlider").addEventListener("input", e => {

        const percentage = Number(e.target.value);

        playerVolume = percentage / 100 * 1.5;

        $("volumePercentage").textContent =
            percentage + "%";

        if (master && audioContext && s.sound &&
            !document.hidden) {

            master.gain.cancelScheduledValues(
                audioContext.currentTime
            );

            master.gain.setTargetAtTime(
                playerVolume,
                audioContext.currentTime,
                0.05
            );
        }

        try {
            localStorage.setItem(
                "terrabiome_volume",
                String(playerVolume)
            );
        } catch (error) {
            console.warn(error);
        }
    });

    // Route interaction sound effects through
    // the same adjustable volume control.

    playSound = function (frequency) {

        if (!s.sound || document.hidden) return;

        try {
            if (!initializeAudio()) return;

            audioContext.resume().catch(() => {});

            tone(
                frequency,
                audioContext.currentTime,
                0.2,
                0.06,
                "sine"
            );

        } catch (error) {
            console.warn(error);
        }
    };


    const soundscapes = {

        meadow: [
            [130.81, 164.81, 196.00],
            [110.00, 130.81, 164.81],
            [87.31, 130.81, 174.61],
            [98.00, 146.83, 196.00]
        ],

        underground: [
            [110.00, 130.81, 164.81],
            [87.31, 110.00, 130.81],
            [98.00, 130.81, 146.83],
            [110.00, 146.83, 164.81]
        ],

        drought: [
            [110.00, 164.81],
            [103.83, 155.56],
            [98.00, 146.83]
        ],

        rain: [
            [87.31, 130.81, 174.61],
            [98.00, 116.54, 146.83],
            [110.00, 130.81, 164.81]
        ],

        restored: [
            [130.81, 164.81, 196.00, 261.63],
            [87.31, 130.81, 174.61, 220.00],
            [98.00, 146.83, 196.00, 246.94],
            [130.81, 164.81, 196.00, 261.63]
        ]
    };

    // 1. SELECT MUSIC FROM ECOSYSTEM CONDITIONS

    function currentSoundscape() {

        if (s.weather === "Drought") {
            return "drought";
        }

        if (s.weather === "Heavy rain") {
            return "rain";
        }

        if (s.won || s.plant >= 65) {
            return "restored";
        }

        if (player.y >= 56) {
            return "underground";
        }

        return "meadow";
    }

    // 2. INITIALIZE BROWSER AUDIO

    function initializeAudio() {

        if (!audioContext) {

            const AudioClass =
                window.AudioContext ||
                window.webkitAudioContext;

            if (!AudioClass) return false;

            audioContext = new AudioClass();
        }

        if (!master) {

            master = audioContext.createGain();
            master.gain.value = playerVolume;

            master.connect(
                audioContext.destination
            );
        }

        return true;
    }

    // 3. GENERATE SOFT MUSICAL NOTES

    function tone(
        frequency,
        start,
        duration,
        volume,
        type = "sine"
    ) {

        const oscillator =
            audioContext.createOscillator();

        const envelope =
            audioContext.createGain();

        oscillator.type = type;

        oscillator.frequency.value =
            frequency;

        envelope.gain.setValueAtTime(
            0.0001,
            start
        );

        envelope.gain.exponentialRampToValueAtTime(
            volume,
            start + duration * 0.20
        );

        envelope.gain.exponentialRampToValueAtTime(
            0.0001,
            start + duration
        );

        oscillator.connect(envelope);
        envelope.connect(master);

        oscillator.start(start);
        oscillator.stop(start + duration + 0.05);

        oscillator.onended = () => {
            oscillator.disconnect();
            envelope.disconnect();
        };
    }

    // 4. PLAY ADAPTIVE AMBIENT CHORDS

    function playAmbientChord() {

        if (
            !s.sound ||
            document.hidden ||
            !audioContext ||
            audioContext.state !== "running"
        ) return;

        const scene = currentSoundscape();

        const progression = soundscapes[scene];

        const chord =
            progression[chordIndex % progression.length];

        chordIndex++;

        const now = audioContext.currentTime;

        chord.forEach((frequency, i) => {

            tone(
                frequency,
                now + i * 0.18,
                3.5,
                0.045,
                "sine"
            );

        });

        // Gentle melodic accents

        if (scene !== "drought") {

            tone(
                chord[chord.length - 1] * 2,
                now + 0.8,
                1.8,
                0.025,
                "triangle"
            );

            tone(
                chord[0] * 4,
                now + 1.8,
                1.5,
                0.015,
                "sine"
            );
        }
    }

    // 5. START AND STOP MUSIC

    async function startAmbient() {

        if (!s.sound || document.hidden) return;

        try {

            if (!initializeAudio()) return;

            await audioContext.resume();

            if (!s.sound || document.hidden) return;

            master.gain.cancelScheduledValues(
                audioContext.currentTime
            );

                master.gain.setTargetAtTime(
                    playerVolume,
                    audioContext.currentTime,
                    0.15
                );
        

            if (timer === null) {

                playAmbientChord();

                timer = setInterval(
                    playAmbientChord,
                    4000
                );
            }

        } catch (error) {

            console.warn(
                "Ambient audio unavailable:",
                error
            );
        }
    }

    function stopAmbient() {

        if (timer !== null) {

            clearInterval(timer);
            timer = null;
        }

        if (master && audioContext) {

            master.gain.cancelScheduledValues(
                audioContext.currentTime
            );

            master.gain.setTargetAtTime(
                0.0001,
                audioContext.currentTime,
                0.10
            );
        }
    }

    // 6. CONNECT TO EXISTING SOUND CONTROL

    $("soundBtn").addEventListener(
        "click",
        () => {

            if (s.sound) {
                startAmbient();
            } else {
                stopAmbient();
            }

            saveProgress();
        }
    );

    // Respect browser autoplay restrictions.

    document.addEventListener(
        "pointerdown",
        () => {
            if (s.sound && timer === null) {
                startAmbient();
            }
        }
    );

    document.addEventListener(
        "keydown",
        () => {
            if (s.sound && timer === null) {
                startAmbient();
            }
        }
    );

    // Pause music when leaving the browser tab.

    document.addEventListener(
        "visibilitychange",
        () => {

            if (document.hidden) {
                stopAmbient();
            } else if (s.sound) {
                startAmbient();
            }
        }
    );

    window.addEventListener(
        "pagehide",
        stopAmbient
    );

    console.log(
        "TerraBiome adaptive soundtrack enabled."
    );

})();

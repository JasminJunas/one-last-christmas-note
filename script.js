// LETTER OPEN AND CLOSE

const openLetter = document.getElementById("openLetter");
const closeLetter = document.getElementById("closeLetter");
const letter = document.getElementById("letter");

openLetter.addEventListener("click", () => {
    letter.classList.add("show");
});

closeLetter.addEventListener("click", () => {
    letter.classList.remove("show");
});


// MUSIC PLAYER

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const restartButton = document.getElementById("restartButton");
const musicStatus = document.getElementById("musicStatus");


// PLAY AND PAUSE MUSIC

musicButton.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();

            musicButton.textContent = "⏸ Pause music";
            musicStatus.textContent = "Now playing ♡";

        } catch (error) {
            console.error("Music playback failed:", error);
            console.error("Audio source:", music.currentSrc);
            console.error("Audio error:", music.error);

            musicButton.textContent = "▶ Play music";
            musicStatus.textContent = "Error: " + error.message;
        }

    } else {
        music.pause();

        musicButton.textContent = "▶ Play music";
        musicStatus.textContent = "Music paused";
    }
});


// RESTART MUSIC

restartButton.addEventListener("click", async () => {
    try {
        music.currentTime = 0;
        await music.play();

        musicButton.textContent = "⏸ Pause music";
        musicStatus.textContent = "Playing from the beginning ♡";

    } catch (error) {
        console.error("Music restart failed:", error);
        console.error("Audio source:", music.currentSrc);
        console.error("Audio error:", music.error);

        musicStatus.textContent = "Error: " + error.message;
    }
});


// UPDATE PLAYER WHEN MUSIC IS PAUSED

music.addEventListener("pause", () => {
    if (!music.ended) {
        musicButton.textContent = "▶ Play music";
    }
});


// UPDATE PLAYER WHEN MUSIC STARTS

music.addEventListener("play", () => {
    musicButton.textContent = "⏸ Pause music";
    musicStatus.textContent = "Now playing ♡";
});


// HANDLE AUDIO ERRORS

music.addEventListener("error", () => {
    console.error("Audio file failed to load.");
    console.error("Audio source:", music.currentSrc);
    console.error("Audio error details:", music.error);

    musicStatus.textContent = "Audio file could not be loaded.";
});


// HANDLE MUSIC END

music.addEventListener("ended", () => {
    musicButton.textContent = "▶ Play music";
    musicStatus.textContent = "Music finished.";
});
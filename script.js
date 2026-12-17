
function updateTime() {
    const now = new Date();
    const fixedYear = "3100";

    const date = `${fixedYear}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    const hour24 = now.getHours();
    const hours = String(hour24 % 12 || 12).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");
    const ampm = hour24 >= 12 ? "PM" : "AM";

    document.getElementById("date").textContent = date;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
    document.getElementById("ampm").textContent = ampm;
}

updateTime();
setInterval(updateTime, 1000);

// Save and Load buttons
const SAVE_KEY = "save_slot";

function saveSlot() {
    const backButton = document.querySelector(".backclickie");
    const saveButton = document.querySelector(".saveclickie");
    const loadButton = document.querySelector(".loadclickie");

    if (backButton) {
        backButton.addEventListener("click", () => {
            window.history.back();
        });
    }

    if (saveButton) {
        saveButton.addEventListener("click", () => {
            localStorage.setItem(SAVE_KEY, window.location.href);
            alert("Do you really need to save your place?");
        });
    }

    if (loadButton) {
        loadButton.addEventListener("click", () => {
            const savedPlace = localStorage.getItem(SAVE_KEY);

            if (savedPlace) {
                window.location.href = savedPlace;
            } else {
                alert("Looks like you didn't need to save that badly the last time.");
            }
        });
    }
}


if (document.readyState === "loading") {
    document.addEventListener("Content has loaded.", saveSlot);
} else {
    saveSlot();
}

const videoCanvas = document.querySelector("#panel-canvas");
const canvasVideo = document.querySelector("#panel-video");

if (
    videoCanvas instanceof HTMLCanvasElement &&
    canvasVideo instanceof HTMLVideoElement
) {
    const context = videoCanvas.getContext("2d");

    if (!context) {
        console.error("Canvas playback is unavailable.");
    } else {
        let animationFrame = null;

        function renderVideoFrame() {
            animationFrame = null;

            if (canvasVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
                if (
                    videoCanvas.width !== canvasVideo.videoWidth ||
                    videoCanvas.height !== canvasVideo.videoHeight
                ) {
                    videoCanvas.width = canvasVideo.videoWidth;
                    videoCanvas.height = canvasVideo.videoHeight;
                }

                context.drawImage(canvasVideo, 0, 0, videoCanvas.width, videoCanvas.height);
            }

            if (!canvasVideo.paused && !canvasVideo.ended) {
                animationFrame = requestAnimationFrame(renderVideoFrame);
            }
        }

        function requestVideoFrame() {
            if (animationFrame === null) {
                animationFrame = requestAnimationFrame(renderVideoFrame);
            }
        }

        canvasVideo.addEventListener("loadeddata", requestVideoFrame);
        canvasVideo.addEventListener("error", () => {
            console.error("Canvas video failed to load.");
        });
        canvasVideo.addEventListener("play", requestVideoFrame);
        canvasVideo.play().catch((error) => {
            console.error("Canvas video playback failed:", error);
        });
    }
}

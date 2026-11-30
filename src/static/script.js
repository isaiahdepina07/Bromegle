const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const statusText = document.getElementById("status");

startBtn.addEventListener("click", async () => {
    startBtn.disabled = true;

    await startCamera();

    if (localStream) {
        stopBtn.disabled = false;
        statusText.textContent = "Camera and microphone ready!";
    } else {
        startBtn.disabled = false;
        statusText.textContent = "Unable to access camera or microphone.";
    }
});

stopBtn.addEventListener("click", () => {
    stopCamera();

    startBtn.disabled = false;
    stopBtn.disabled = true;

    statusText.textContent = "Camera and microphone stopped.";
});
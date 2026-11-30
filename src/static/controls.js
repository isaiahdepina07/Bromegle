const micBtn = document.getElementById("micBtn");
const cameraBtn = document.getElementById("cameraBtn");

micBtn.addEventListener("click", () => {
    const audioTrack = localStream?.getAudioTracks()[0];

    if (!audioTrack) return;

    audioTrack.enabled = !audioTrack.enabled;

    micBtn.innerHTML = audioTrack.enabled
        ? '<i data-lucide="mic"></i>'
        : '<i data-lucide="mic-off"></i>';

    micBtn.classList.toggle("inactive", !audioTrack.enabled);

    lucide.createIcons();
});

cameraBtn.addEventListener("click", () => {
    const videoTrack = localStream?.getVideoTracks()[0];

    if (!videoTrack) return;

    videoTrack.enabled = !videoTrack.enabled;

    cameraBtn.innerHTML = videoTrack.enabled
        ? '<i data-lucide="video"></i>'
        : '<i data-lucide="video-off"></i>';

    cameraBtn.classList.toggle("inactive", !videoTrack.enabled);

    lucide.createIcons();
});

localVideo.addEventListener("loadedmetadata", () => {
    micBtn.disabled = false;
    cameraBtn.disabled = false;
});

localVideo.addEventListener("emptied", () => {
    micBtn.disabled = true;
    cameraBtn.disabled = true;

    micBtn.classList.remove("inactive");
    cameraBtn.classList.remove("inactive");

    micBtn.innerHTML = '<i data-lucide="mic"></i>';
    cameraBtn.innerHTML = '<i data-lucide="video"></i>';

    lucide.createIcons();
});

const connectionStatus = document.getElementById("connectionStatus");
const connectionText = document.getElementById("connectionText");

function updateConnectionStatus() {
    connectionText.textContent = socket.connected ? "Online" : "Offline";
    connectionStatus.classList.toggle("online", socket.connected);
}

socket.on("connect", updateConnectionStatus);
socket.on("disconnect", updateConnectionStatus);

updateConnectionStatus();

const strangerBox = strangerVideo.closest(".video-box");

function showSearching() {
    strangerBox.classList.add("searching");
}

function hideSearching() {
    strangerBox.classList.remove("searching");
}

socket.on("matched", hideSearching);

socket.on("disconnect", hideSearching);

stopBtn.addEventListener("click", hideSearching);
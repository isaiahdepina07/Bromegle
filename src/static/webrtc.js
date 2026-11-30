const localVideo = document.getElementById("myVideo");

let localStream = null;

async function startCamera() {
    try {
        localStream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: true
        });

        localVideo.srcObject = localStream;

    } catch (error) {
        console.error("Error accessing camera:", error);
    }
}

function stopCamera() {
    if (localStream) {
        localStream.getTracks().forEach(track => {
            track.stop();
        });

        localStream = null;
        localVideo.srcObject = null;
    }
}
const localVideo = document.getElementById("myVideo");
const strangerVideo = document.getElementById("strangerVideo");
let peerConnection = null;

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

//put two users together in a p2p connection
function createPeerConnection() {
    peerConnection = new RTCPeerConnection({
        iceServers: [{urls: "stun:stun.l.google.com:19302"}]
    });

    const tracks = localStream.getTracks();

    tracks.forEach((track) => {
        peerConnection.addTrack(track, localStream);
    });

    peerConnection.ontrack = (event) => {
        strangerVideo.srcObject = event.streams[0];
    };
    peerConnection.onicecandidate = (event) => {
        if (event.candidate) {
            console.log("Sending candidate");
            socket.emit("ice_candidate", {to: partnerId, candidate: event.candidate});
        }
    };
}
function closePeerConnection() {
        if (peerConnection) {
            peerConnection.close()
            peerConnection = null;
        }
        strangerVideo.srcObject = null;
    }
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const statusText = document.getElementById("status");
const socket = io();

//listen for serverside matching of two users
let partnerId = null;

//listen for a match
socket.on("matched", async (data) => {
    partnerId = data.partner;
    console.log("Matched with:", data.partner, "| I am the caller:", data.initiator);
    statusText.textContent = "Matched with a stranger!";

    //initiator sends offer for a p2p connection to other user
    if (data.initiator) {
        const offer = await peerConnection.createOffer();
        await peerConnection.setLocalDescription(offer);
        socket.emit("offer", { to: partnerId, offer: offer });
    }
});

//listen for an ICE candidate
socket.on("ice_candidate", async (data) => {
    console.log("Got a candidate");
    await peerConnection.addIceCandidate(data.candidate);
});

//listens for another user offering a connection
socket.on("offer", async (data) => {
    partnerId = data.from;

    await peerConnection.setRemoteDescription(data.offer);
    const answer = await peerConnection.createAnswer();
    await peerConnection.setLocalDescription(answer);
    socket.emit("answer", {to: partnerId, answer: answer});
});

//caller waits for an answer from callee, init peer connection
socket.on("answer", async (data) => {
    await peerConnection.setRemoteDescription(data.answer);
    console.log("Handshake state:", peerConnection.signalingState);
});



startBtn.addEventListener("click", async () => {
    startBtn.disabled = true;

    await startCamera();

    if (localStream) {
        stopBtn.disabled = false;
        statusText.textContent = "Camera and microphone ready!";
        createPeerConnection();
        showSearching();
        socket.emit("find_partner"); //ask server for a partner
    } else {
        startBtn.disabled = false;
        statusText.textContent = "Unable to access camera or microphone.";
    }
});

stopBtn.addEventListener("click", () => {
    stopCamera();
    closePeerConnection();
    partnerId = null;

    startBtn.disabled = false;
    stopBtn.disabled = true;



    statusText.textContent = "Camera and microphone stopped.";
});
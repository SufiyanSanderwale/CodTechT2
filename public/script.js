const socket = io();

function sendMessage() {
    let msg = document.getElementById("message").value;

    if (msg.trim() !== "") {
        socket.emit("chatMessage", msg);
        document.getElementById("message").value = "";
    }
}

socket.on("chatMessage", (msg) => {
    let chatBox = document.getElementById("chatBox");
    let p = document.createElement("p");
    p.innerText = msg;
    chatBox.appendChild(p);
});

function handleEnter(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
}
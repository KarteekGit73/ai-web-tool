async function sendMessage() {
    const inputField = document.getElementById("message");
    const chatBox = document.getElementById("chat-box");
    const message = inputField.value.trim();

    if (!message) return;

    // User bubble
    const userDiv = document.createElement("div");
    userDiv.classList.add("message", "user-message");
    userDiv.innerText = message;
    chatBox.appendChild(userDiv);

    inputField.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;

    const response = await fetch("/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: message })
    });

    const data = await response.json();

    // AI bubble
    const aiDiv = document.createElement("div");
    aiDiv.classList.add("message", "ai-message");
    aiDiv.innerText = data.response;  // keeps line breaks
    chatBox.appendChild(aiDiv);

    chatBox.scrollTop = chatBox.scrollHeight;
}
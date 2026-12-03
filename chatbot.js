const apiUrl = "https://76jjg8qm4m.execute-api.eu-west-2.amazonaws.com/chat";

const chatbotToggle = document.getElementById("chatbot-toggle");
const chatbotBox = document.getElementById("chatbot-box");
const chatbotClose = document.getElementById("chatbot-close");
const chatbotSend = document.getElementById("chatbot-send");
const chatbotInput = document.getElementById("chatbot-input");
const chatbotMessages = document.getElementById("chatbot-messages");

chatbotToggle.addEventListener("click", () => {
    chatbotBox.classList.toggle("hidden");
});

chatbotClose.addEventListener("click", () => {
    chatbotBox.classList.add("hidden");
});

chatbotSend.addEventListener("click", sendMessage);
chatbotInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        sendMessage();
    }
});

function appendMessage(message, className) {
    const messageDiv = document.createElement("div");
    messageDiv.className = className;
    messageDiv.textContent = message;
    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

async function sendMessage() {
    const userMessage = chatbotInput.value.trim();

    if (!userMessage) return;

    appendMessage(userMessage, "user-message");
    chatbotInput.value = "";

    appendMessage("Thinking...", "bot-message");

    try {
        const response = await fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: userMessage })
        });

        const data = await response.json();

        chatbotMessages.lastChild.remove();

        if (data.reply) {
            appendMessage(data.reply, "bot-message");
        } else {
            appendMessage("Sorry, no response was returned.", "bot-message");
        }
    } catch (error) {
        chatbotMessages.lastChild.remove();
        appendMessage("An error occurred while contacting the AI assistant.", "bot-message");
        console.error(error);
    }
}

"use strict";

// Secure CloudFront API endpoint

const apiUrl = "/chat";

const chatbotToggle = document.getElementById("chatbot-toggle");
const chatbotBox = document.getElementById("chatbot-box");
const chatbotClose = document.getElementById("chatbot-close");
const chatbotSend = document.getElementById("chatbot-send");
const chatbotInput = document.getElementById("chatbot-input");
const chatbotMessages = document.getElementById("chatbot-messages");
const chatbotForm = document.getElementById("chatbot-form");

const suggestions = [
    ...document.querySelectorAll(".chatbot-suggestions button")
];

let busy = false;


// Open and close chatbot

function setOpen(open) {

    chatbotBox.classList.toggle("hidden", !open);

    chatbotToggle.setAttribute(
        "aria-expanded",
        String(open)
    );

    (open ? chatbotInput : chatbotToggle).focus();
}


chatbotToggle.addEventListener("click", () => {

    setOpen(
        chatbotBox.classList.contains("hidden")
    );

});


chatbotClose.addEventListener("click", () => {

    setOpen(false);

});


chatbotBox.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        setOpen(false);
    }

});


// Submit questions

chatbotForm.addEventListener("submit", event => {

    event.preventDefault();

    sendMessage(chatbotInput.value);

});


// Suggested recruiter questions

suggestions.forEach(button => {

    button.addEventListener("click", () => {

        sendMessage(button.dataset.question);

    });

});


// Automatically scroll to latest message

function scrollMessages() {

    chatbotMessages.scrollTop =
        chatbotMessages.scrollHeight;

}


// Safely format AI responses

function appendMessage(message, className) {

    const element = document.createElement("div");

    element.className = className;

    if (className === "bot-message") {

        const parts = String(message).split(
            /(\*\*[^*\n]+\*\*)/g
        );

        for (const part of parts) {

            if (
                part.startsWith("**") &&
                part.endsWith("**") &&
                part.length > 4
            ) {

                const strong =
                    document.createElement("strong");

                strong.textContent = part.slice(2, -2);

                element.append(strong);

            } else {

                element.append(
                    document.createTextNode(part)
                );

            }

        }

    } else {

        element.textContent = message;

    }

    chatbotMessages.append(element);

    scrollMessages();

    return element;

}


// Animated typing indicator

function showTyping() {

    const element = document.createElement("div");

    element.className = "bot-message chatbot-typing";

    element.setAttribute(
        "aria-label",
        "Assistant is preparing a response"
    );

    for (let i = 0; i < 3; i++) {

        const dot = document.createElement("span");

        dot.setAttribute("aria-hidden", "true");

        element.append(dot);

    }

    chatbotMessages.append(element);

    scrollMessages();

    return element;

}


// Communicate with AWS AI backend

async function sendMessage(value) {

    const question = String(value || "").trim();

    if (busy || !question) {
        return;
    }

    // Client-side input validation

    if (question.length > 1000) {

        appendMessage(
            "Please enter a question of up to 1,000 characters.",
            "bot-message"
        );

        return;

    }

    // Prevent duplicate submissions

    busy = true;

    chatbotSend.disabled = true;

    suggestions.forEach(button => {
        button.disabled = true;
    });

    appendMessage(question, "user-message");

    chatbotInput.value = "";

    const typing = showTyping();

    // Request timeout

    const controller = new AbortController();

    const timeout = setTimeout(
        () => controller.abort(),
        35000
    );

    let answer;

    try {

        const response = await fetch(apiUrl, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: question
            }),

            signal: controller.signal,

            cache: "no-store"

        });

        const data = await response.json().catch(
            () => ({})
        );


        // Daily request limit or throttling

        if (response.status === 429) {

            answer = data.reply ||
                "Too many requests. Please try again later.";

        }


        // Authorisation and security errors

        else if (
            response.status === 401 ||
            response.status === 403
        ) {

            answer =
                "Access is temporarily restricted. Please try again later.";

        }


        // Backend errors

        else if (!response.ok) {

            answer =
                "The AI assistant is temporarily unavailable. Please try again later.";

        }


        // Successful AI response

        else {

            answer =
                typeof data.reply === "string" &&
                data.reply.trim()

                ? data.reply

                : "No response was returned. Please try another question.";

        }

    } catch (error) {

        answer = error.name === "AbortError"

            ? "The request timed out. Please try again."

            : "Unable to connect to the AI assistant. Please try again later.";

    } finally {

        clearTimeout(timeout);

        typing.remove();

        appendMessage(answer, "bot-message");

        busy = false;

        chatbotSend.disabled = false;

        suggestions.forEach(button => {
            button.disabled = false;
        });

    }

}

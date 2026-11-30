
const DESIGN = {
  timings: {
    historyWindowMs: 2000,
    withdrawnDurationMs: 2000
  },

  rules: {
    withdrawalThreshold: 3
  },

  text: {
    initial: "I'm here. What's on your mind?",
    immediateReply: "I'm listening. Tell me more.",
    memoryReply: "I'm still here. Go on.",
    withdrawn: "...",
    recovered: "I'm back. What would you like to say?",
    immediateDescription: "Every message receives a response.",
    memoryDescription:
      "The conversation remembers your recent turns. Send three messages within two seconds to see what changes."
  }
};

const form = document.getElementById("messageForm");
const input = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");
const messages = document.getElementById("messages");
const mode = document.getElementById("mode");
const modeDescription = document.getElementById("modeDescription");
const resetButton = document.getElementById("resetButton");
const status = document.getElementById("status");

let recentTurns = [];
let isWithdrawn = false;
let recoveryTimer = null;
let conversationVersion = 0;

function addMessage(text, sender) {
  const bubble = document.createElement("div");

  bubble.classList.add("message", sender);
  bubble.textContent = text;

  messages.appendChild(bubble);
  messages.scrollTop = messages.scrollHeight;
}

function updateModeDescription() {
  modeDescription.textContent =
    mode.value === "immediate"
      ? DESIGN.text.immediateDescription
      : DESIGN.text.memoryDescription;
}

function updateControls() {
  input.disabled = isWithdrawn;
  sendButton.disabled = isWithdrawn;

  if (!isWithdrawn) {
    input.focus();
  }
}

function clearConversation() {
  conversationVersion += 1;

  if (recoveryTimer !== null) {
    clearTimeout(recoveryTimer);
    recoveryTimer = null;
  }

  recentTurns = [];
  isWithdrawn = false;
  messages.innerHTML = "";

  addMessage(DESIGN.text.initial, "bot");

  status.textContent = "The conversation is open.";

  updateControls();
}

function withdrawConversation() {
  isWithdrawn = true;

  addMessage(DESIGN.text.withdrawn, "withdrawn");
  status.textContent = "The conversation has gone quiet.";

  updateControls();

  const thisConversation = conversationVersion;

  recoveryTimer = setTimeout(() => {
    if (thisConversation !== conversationVersion) {
      return;
    }

    isWithdrawn = false;
    recentTurns = [];
    recoveryTimer = null;

    addMessage(DESIGN.text.recovered, "bot");
    status.textContent = "The conversation is open again.";

    updateControls();
  }, DESIGN.timings.withdrawnDurationMs);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();

  if (!text || isWithdrawn) {
    return;
  }

  addMessage(text, "user");
  input.value = "";

  if (mode.value === "immediate") {
    addMessage(DESIGN.text.immediateReply, "bot");
    status.textContent = "Every message receives a reply.";
    return;
  }

  const now = Date.now();

  recentTurns = recentTurns.filter(
    (timestamp) => now - timestamp < DESIGN.timings.historyWindowMs
  );

  recentTurns.push(now);

  if (recentTurns.length >= DESIGN.rules.withdrawalThreshold) {
    withdrawConversation();
  } else {
    addMessage(DESIGN.text.memoryReply, "bot");
    status.textContent = "The conversation remembers your recent turns.";
  }
});

mode.addEventListener("change", () => {
  updateModeDescription();
  clearConversation();
});

resetButton.addEventListener("click", clearConversation);

updateModeDescription();
updateControls();

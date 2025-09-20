function submitQuery() {
  let query = document.querySelector(".query-box input").value;
  if (query.trim() === "") {
    alert("Please enter a query!");
  } else {
    alert("Your query submitted: " + query);
  }
}

function toggleChat() {
  const chatBox = document.getElementById("chatbotBox");
  chatBox.style.display = chatBox.style.display === "flex" ? "none" : "flex";
}

function sendMessage() {
  let input = document.getElementById("chatInput");
  let message = input.value.trim();
  if (message === "") return;

  let chatMessages = document.getElementById("chatMessages");

  // User message
  let userMsg = document.createElement("p");
  userMsg.classList.add("user-msg");
  userMsg.textContent = message;
  chatMessages.appendChild(userMsg);

  // Bot reply (dummy)
  let botMsg = document.createElement("p");
  botMsg.classList.add("bot-msg");
  botMsg.textContent = "🤖 I’ll process: " + message;
  chatMessages.appendChild(botMsg);

  // Scroll down
  chatMessages.scrollTop = chatMessages.scrollHeight;

  input.value = "";
}

// 🎤 Dummy mic function
function startMic() {
  alert("🎤 Mic feature will be added here!");
}

function handleKeyPress(event) {
  if (event.key === 'Enter') {
    sendMessage();
  }
}

// Fullscreen toggle
document.getElementById("fullscreenBtn").onclick = () => {
  const chatBox = document.getElementById("chatbotBox");
  chatBox.classList.toggle("fullscreen");
};

// Upload image
document.getElementById("fileUpload").onchange = (event) => {
  const file = event.target.files[0];
  if (file) {
    let chatMessages = document.getElementById("chatMessages");
    let img = document.createElement("img");
    img.src = URL.createObjectURL(file);
    img.style.maxWidth = "120px";
    img.style.borderRadius = "8px";
    chatMessages.appendChild(img);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
};

function showWeather() {
  document.getElementById("weatherSection").style.display = "block";
  window.scrollTo({ top: document.getElementById("weatherSection").offsetTop, behavior: "smooth" });
}

function hideWeather() {
  document.getElementById("weatherSection").style.display = "none";
}


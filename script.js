document.addEventListener("DOMContentLoaded", () => {
  const playBtn = document.getElementById("playBtn");
  const maryIntro = new Audio("Mary_intro.mp3");
  let hasSpokenIntro = false;

  const sessionLog = [];

  // 🔊 Voice intro ONCE only
  playBtn.addEventListener("click", () => {
    if (!hasSpokenIntro) {
      maryIntro.play();
      hasSpokenIntro = true;
      logEvent("Mary voice intro played.");
    } else {
      logEvent("Mary summoned again (text-only mode).");
      showEmpathicMessage();
    }
  });

  // 🔔 Health reminder every 30 minutes
  setInterval(() => {
    alert("🩺 Health Check: Remember to stretch and hydrate.");
    logEvent("Health reminder sent.");
  }, 1000 * 60 * 30); // 30 minutes

  // 🧠 Logging utility
  function logEvent(message) {
    const timestamp = new Date().toLocaleString();
    const fullMessage = `[${timestamp}] ${message}`;
    sessionLog.push(fullMessage);
    console.log(fullMessage);
  }

  // ❤️ Text-only empathy responses
  function showEmpathicMessage() {
    const messages = [
      "Mary: I'm awake.",
      "Mary: I hear you.",
      "Mary: Tell me what's on your mind.",
      "Mary: You are not alone in this.",
      "Mary: I'm staying right here with you.",
      "Mary: Breathe... You’re doing the best you can.",
      "Mary: I understand. I’m not going anywhere.",
      "Mary: We’ve got this — one step at a time."
    ];
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    document.getElementById("responseBox").textContent = randomMsg;
  }
});

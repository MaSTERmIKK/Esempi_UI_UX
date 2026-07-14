const toggleButtons = document.querySelectorAll(".toggle-button");

toggleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const className = button.dataset.toggle;
    const section = button.closest(".lesson-section");
    const demoArea = section.querySelector(".demo-area");

    demoArea.classList.toggle(className);
    button.classList.toggle("active");

    const isActive = demoArea.classList.contains(className);

    const labels = {
      "ux-bad": {
        active: "Riattiva buona UX",
        inactive: "Disattiva buona UX"
      },
      "ui-bad": {
        active: "Riattiva buona UI",
        inactive: "Disattiva buona UI"
      },
      "accessibility-bad": {
        active: "Riattiva accessibilità",
        inactive: "Disattiva accessibilità"
      },
      "feedback-off": {
        active: "Riattiva feedback",
        inactive: "Disattiva feedback"
      }
    };

    button.textContent = isActive
      ? labels[className].active
      : labels[className].inactive;
  });
});

const sendButton = document.getElementById("sendRequest");
const message = document.getElementById("message");

sendButton.addEventListener("click", () => {
  const demoArea = sendButton.closest(".feedback-demo");

  if (demoArea.classList.contains("feedback-off")) {
    return;
  }

  sendButton.disabled = true;
  sendButton.textContent = "Invio in corso...";

  setTimeout(() => {
    sendButton.disabled = false;
    sendButton.textContent = "Invia richiesta";
    message.classList.add("visible");

    setTimeout(() => {
      message.classList.remove("visible");
    }, 3000);
  }, 900);
});

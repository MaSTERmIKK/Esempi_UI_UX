const toggleButtons = document.querySelectorAll(".toggle-button");

toggleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.target);
    const className = button.dataset.class;

    target.classList.toggle(className);
    button.classList.toggle("active");

    const active = target.classList.contains(className);

    const labels = {
      "cognitive-bad": [
        "Aumenta il carico cognitivo",
        "Riduci il carico cognitivo"
      ],
      "error-bad": [
        "Disattiva la prevenzione",
        "Riattiva la prevenzione"
      ],
      "control-bad": [
        "Rimuovi annulla",
        "Riattiva annulla"
      ],
      "disclosure-bad": [
        "Mostra tutto insieme",
        "Riattiva progressive disclosure"
      ]
    };

    button.textContent = active
      ? labels[className][1]
      : labels[className][0];

    if (className === "error-bad") {
      updateDeleteState();
    }
  });
});

const confirmDelete = document.getElementById("confirmDelete");
const deleteButton = document.getElementById("deleteButton");
const deleteMessage = document.getElementById("deleteMessage");
const errorDemo = document.getElementById("error-demo");

function updateDeleteState() {
  const preventionDisabled = errorDemo.classList.contains("error-bad");
  deleteButton.disabled = preventionDisabled ? false : !confirmDelete.checked;
}

confirmDelete.addEventListener("change", updateDeleteState);

deleteButton.addEventListener("click", () => {
  deleteMessage.textContent = errorDemo.classList.contains("error-bad")
    ? "Progetto eliminato senza una conferma preventiva."
    : "Eliminazione autorizzata dopo la conferma.";
});

const removeItem = document.getElementById("removeItem");
const cartItem = document.getElementById("cartItem");
const undoBox = document.getElementById("undoBox");
const undoButton = document.getElementById("undoButton");
const controlDemo = document.getElementById("control-demo");

removeItem.addEventListener("click", () => {
  cartItem.style.display = "none";

  if (!controlDemo.classList.contains("control-bad")) {
    undoBox.classList.add("visible");
  }
});

undoButton.addEventListener("click", () => {
  cartItem.style.display = "flex";
  undoBox.classList.remove("visible");
});

const advancedToggle = document.getElementById("advancedToggle");
const advancedSettings = document.getElementById("advancedSettings");

advancedToggle.addEventListener("click", () => {
  advancedSettings.classList.toggle("visible");

  advancedToggle.textContent = advancedSettings.classList.contains("visible")
    ? "Nascondi impostazioni avanzate"
    : "Mostra impostazioni avanzate";
});

updateDeleteState();

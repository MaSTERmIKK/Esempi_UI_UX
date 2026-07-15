const toggleButtons=document.querySelectorAll(".toggle-button");
toggleButtons.forEach(button=>{
  button.addEventListener("click",()=>{
    const target=document.getElementById(button.dataset.target);
    const className=button.dataset.class;
    target.classList.toggle(className);
    button.classList.toggle("active");
    const active=target.classList.contains(className);
    const labels={
      "jakob-bad":["Rompi le convenzioni","Ripristina le convenzioni"],
      "restorff-bad":["Elimina l'elemento distintivo","Ripristina l'elemento distintivo"],
      "serial-bad":["Nascondi le azioni importanti","Ripristina le azioni importanti"],
      "tesler-bad":["Sposta la complessità sull'utente","Riporta la complessità al sistema"]
    };
    button.textContent=active?labels[className][1]:labels[className][0];
  });
});
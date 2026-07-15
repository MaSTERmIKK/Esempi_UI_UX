const toggleButtons=document.querySelectorAll(".toggle-button");
toggleButtons.forEach(button=>{
  button.addEventListener("click",()=>{
    const target=document.getElementById(button.dataset.target);
    const className=button.dataset.class;
    target.classList.toggle(className);
    button.classList.toggle("active");

    if(className==="constraints-bad"){
      const quantity=document.getElementById("quantity");
      if(target.classList.contains(className)){
        quantity.removeAttribute("min");
        quantity.removeAttribute("max");
      }else{
        quantity.setAttribute("min","1");
        quantity.setAttribute("max","5");
      }
    }

    const active=target.classList.contains(className);
    const labels={
      "recognition-bad":["Obbliga l'utente a ricordare","Ripristina il riconoscimento"],
      "mapping-bad":["Inverti i controlli","Ripristina il mapping"],
      "constraints-bad":["Rimuovi i vincoli","Ripristina i vincoli"],
      "aesthetic-bad":["Disattiva la cura estetica","Ripristina la cura estetica"]
    };

    button.textContent=active?labels[className][1]:labels[className][0];
  });
});
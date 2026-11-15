const links=[...document.querySelectorAll(".nav-item")];
const panels=[...document.querySelectorAll(".content-panel")];

function activate(link, updateHash=true){
  const target=link.getAttribute("href");
  links.forEach(item=>{
    const active=item===link;
    item.classList.toggle("active",active);
    if(active)item.setAttribute("aria-current","page");
    else item.removeAttribute("aria-current");
  });
  panels.forEach(panel=>panel.classList.toggle("active",`#${panel.id}`===target));
  if(updateHash && history.replaceState) history.replaceState(null,"",target);
}

links.forEach(link=>{
  link.addEventListener("click",event=>{
    event.preventDefault();
    activate(link);
  });
});

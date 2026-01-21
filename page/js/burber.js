const navToggleButton = document.querySelector(".nav-toggle-button");
const nav = document.getElementById("primary-nav");
const navList = document.querySelector(".nav-list");

function setExpanded(val){
    navToggleButton.setAttribute("aria-expanded", val);
    nav.setAttribute("aria-expanded", val);
    if (val){
        navToggleButton.setAttribute("aria-label", "luk navigation")
    }
    else{
        navToggleButton.setAttribute("aria-label", "Åben navigation")
    }
}

navToggleButton.addEventListener("click", () =>{
    const open = navToggleButton.getAttribute("aria-expanded") === "true";
    setExpanded(!open);
});

navList.addEventListener("click", (event) =>{
    if (event.target.tagName === "A" && window.matchMedia("(max-width:960px)"))
    setExpanded(false);
    
});

document.addEventListener("keydown", (event) =>{
    if (event.key ==="Escape" && nav.getAttribute("aria-expanded") === "true")
        setExpanded(false);
        navToggleButton.focus();
});

const mq = window.matchMedia("(min-width:961px)");
function handleChange(){
    if (mq.matches){
        navToggleButton.setAttribute("aria-expanded", "false");
        nav.setAttribute("aria-expanded", "false");
    }
}
mq.addEventListener("change", handleChange);


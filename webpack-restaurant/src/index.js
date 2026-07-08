import  {content,pageLoad} from "./page-load.js";
import { addAccessibilityTab} from "./accessibility.js"; 
import{showAboutTab} from "./about.js";
import {addMenuTab} from "./menu.js";
import {addServicesTab} from "./services.js";
import {addWorkingTab} from "./working.js";
function showTab(tabName){
    let mainContent=document.querySelector("main");
    switch(tabName){
        case "menu":
            mainContent.appendChild(addMenuTab());
            break;
        case "working=with-us":
            mainContent.appendChild(addWorkingTab());
            break;
        case "accessibility":
            mainContent.appendChild(addAccessibilityTab());
            break;
        case "services":
            mainContent.appendChild(addServicesTab());
            break;
        case "about":
            mainContent.appendChild(showAboutTab());
            break;
        case default:
            mainContent.appendChild(pageLoad());
            break;
    }
}
let tabs=Array.from(document.querySelectorAll("button"));
tabs.forEach((tab)=>{
    tab.addEventListener("click",()=>{
        let tabContent=document.querySelector("div");
        tabContent.remove();
        showTab(tab.getAttribute("class"));
    });

});
pageLoad();
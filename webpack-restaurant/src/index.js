import  {content,pageLoad} from "./page-load.js";
import { addAccessibilityTab} from "./accessibility.js"; 
import{showAboutTab} from "./about.js";
import {addMenuTab} from "./menu.js";
import {addServicesTab} from "./services.js";
import {addWorkingTab} from "./working.js";
function showTab(tabName){
    let mainContent=document.querySelector(".main-content");
    console.log(typeof mainContent);

    switch(tabName){
        case "menu":
            document.body.appendChild(addMenuTab());
            break;
        case "working=with-us":
            document.body.appendChild(addWorkingTab());
            break;
        case "accessibility":
            document.body.appendChild(addAccessibilityTab());
            break;
        case "services":
            document.body.appendChild(addServicesTab());
            break;
        case "about":
            document.body.appendChild(showAboutTab());
            break;
        default:
            document.body.appendChild(pageLoad());
            break;
    }
}
let tabs=Array.from(document.querySelectorAll("button"));
tabs.forEach((tab)=>{
    tab.addEventListener("click",()=>{
        let tabContent=document.querySelector("div");
        tabContent.remove;
        showTab(tab.getAttribute("class"));
    });

});
document.body.appendChild(pageLoad());
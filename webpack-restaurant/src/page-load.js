
function pageLoad(){
let content=document.createElement("div");    
    let mainHeading=document.createElement("h1");
    mainHeading.innerText="Welcome to AccessiTable!";
    content.appendChild(mainHeading);
    let firstPara=document.createElement("p");
    firstPara.innerText="Welcome to accessiTable! This is a restaurant designed for accessibility and people with disabilities from the ground up. It is deisigned so that all can feel welcome and included in a fun and safe environment. ";
    content.appendChild(firstPara);
    let secondPara=document.createElement("p");
    secondPara.innerText="This isn't limited to who we serve,but who we work with and our work environment as well!";
    content.appendChild(secondPara);
    let thirdPara=document.createElement("p");
    thirdPara.innerText="To learn more about us, use the buttons at the top of the page.";
    content.appendChild(thirdPara);
    return content;
}
export{pageLoad};
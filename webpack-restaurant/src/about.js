
function showAboutTab(){
    let content=document.createElement("div");
    content.setAttribute("class","about");
    
    let aboutHeading=document.createElement("h1");
    aboutHeading.innerText="About AccessiTable";
    content.appendChild(aboutHeading);
    let aboutInfo=document.createElement("p");
    aboutInfo.innerText="AccessiTable was created because of the inaccessibility of many buisnesses for those with disabilities. AccessiTable was created to prevent that and add a space that lets those who have blocked out in, and allows them to be the main target audience of the buisness. This focus also allows AccessiTable to help everyone,because helping people with disabiltiies helps everyone as well. This done by both helping those who may need accomadations but don't realize it, or show others that disabled people are important and valuable once given a space to freely show who they are.";
    content.appendChild(aboutInfo);
    let missionHeading=document.createElement("h2");
    missionHeading.inerText="Mission Statement";
    content.appendChild(missionHeading);
    let missionText=document.createElement("p");
    missionText.innerText="The mission of AccessiTable is to be a restaurant that serves disabled people as the people they are by giving them an accessible, welcoming, aand inclusive environment. AccessiTable also seeks to be a restaurant that is built on accessibility from the beginning, and not at the end in order to better serve not just disabled people, but all people, and give them access to the table.";
    content.appendChild(missionText);
    return content;

    
}
export{showAboutTab};
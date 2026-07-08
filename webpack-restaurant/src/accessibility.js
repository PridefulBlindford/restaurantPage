function addAccessibilityTab(){
    let content=document.createElement("div");
    let mainHeading=document.createElement("h1");
    mainHeading.innerText="Accessibility and Accomadations";
    content.appendChild(mainHeading);
    let accessibilityInfo=document.createElement("p");
    accessibilityInfo.innerText="The main idea of AccessiTable is to have a place where accessibility is front and center. Below, we have listed different accessibility features that are part of the restaurant to make it accessible for all customers.";
    content.appendChild(accessibilityInfo);
    let accessibilityList=document.createElement("ul");
    let items=["The building itself is accessible with a wheelchair ramp and having no steps or stairs throughout the interior rather opting for ramps and elevators instead.","The building is in an area close to public transportation to make getting to the location easier","the tables are arranged to allow for longer paths and the tables are arranged in a grid pattern to make moving around easier.","There are many different rooms with different types of lightings and environments along with an outdoor area depending on the need,and all rooms on all floors are easy to get to and do not require neavigating through other rooms.","All bathrooms on all floors are accessible, and there are also both gendered and nongendered bathrooms on each floor as well.","The person at the front desk will ask you what type of room you would want but can also describe the rooms or give out maps in standard,large print,or tactile formats.","Additionally,all waiters are trained in guiding and good verbal instruction,and are also willing to help in other ways as well in terms of helping navigate you.","Service animals are more than welcome as well.","Along with the standard menu,large print and braille menus can also be given as well upon request.","When giving food, waiters will use the clock pattern to better describe what is going on.","There are rooms for those who have senesory overload designed fto be less stimulating and quieter.","If you have any other accessibility needs or questions,feel free to contact us and we will try to help you as much as we are able in order to fulfill your accessibility need."];
    items.forEach((item)=>{
        let listItem=document.createElement("li");
        listItem.innerText=item;
        accessibilityList.appendChild(listItem);
    });
    content.appendChild(accessibilityList);
    return content;
}
export{addAccessibilityTab};
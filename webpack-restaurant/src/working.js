function addWorkingTab(){
    let content=document.createElement("div");
    let mainHeading=document.createElement("h1");
    mainHeading.innerText="Working With Us";
    content.appendChild(mainHeading);
    let workingInfo=document.createElement("p");
    workingInfo.innerText="Whether working with us as a contracter or as an employee, here is information about how even this realm is accessible as well.";
    let contractingHeading=document.createElement("h2");
    contractingHeading.innerText="Contracting with Us";
    content.appendChild(contractingHeading);
    let contractingInfo=document.createElement("p");
    contracitingInfo.inerText="If we plan to contract with you, before signing the papers, we will want to make sure you are inclusive and accessible as well. We do not want to collaborate with companies that go against our core mission and have histories of dscrimination,ablism,or inaccessibility. However, if youa re the opposite,we would love to contract with you in order to support those who do the right thing and help us reach our goals.";
    content.appendChild(cotractingInfo);
    let performanceHeading=document.createElement("h2");
    performanceHeading.innerText="Performances and events";
    content.appendChild(performanceHeading);
    let performanceInfo=document.createElement("p");
    performanceInfo.innerText="In addition to our food, we hope to put on different perofrmances and events using our great and accessible space. We especially hope to highlight those who are disabled or come from other marginalized backgrounds to give them a space to come together and show off their talents. We also hope to put on events that are not just accessible but also inclusive and seek to highlight the different communities that make each of us special and wodnerful. If you have any dieas in this space, or are a performer from a marginalzied background, plase contact us.";
    content.appendChild(performanceInfo);
    let hiringHeading=document.createElement("h2");
    hiringHeading.innerText="Hiring";
    content.appendChild(hringHeading);
    let hriingInfo=document.createElement("p");
    hriingInfo.innerText="As part of our business, we want our hiring to be accessible as well. We are an employer who values all, and views disability and uniqueness as something good and not something bad. We have made efforts to ensure our of our hring practices,including applying,onboarding,and promotions are accessible,inclusive, and equitable to all of our current and potential employees. If you have any accessibility needs, pelase let us know so we can support you, and we also actively seek out those with disabiltiies to work with us,along with those of other marginalized backgrounds.";
    content.appendChild(hiringInfo);

    return content;
}
export{addWorkingTab};
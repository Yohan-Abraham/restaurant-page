import "./menu.css";

const content = document.querySelector("#content");

function menuPage() {

    //footer
    const footer = document.createElement("footer");
    content.appendChild(footer);

    const footerName = document.createElement("h3");
    footerName.textContent = `Ember & Olive`;
    footer.appendChild(footerName);

    const storeInfo = document.createElement("div");
    storeInfo.classList.add("store-info");
    footer.appendChild(storeInfo);

    const storeHeader = document.createElement("h4");
    storeHeader.textContent = `Our Store`;
    storeInfo.appendChild(storeHeader);

    const home = document.createElement("p");
    home.textContent = `Home`;
    storeInfo.appendChild(home);

    const menu = document.createElement("p");
    menu.textContent = `Menu`;
    storeInfo.appendChild(menu);

    const about = document.createElement("p");
    about.textContent = `About`;
    storeInfo.appendChild(about);

    const hours = document.createElement("div");
    hours.classList.add("hours");
    footer.appendChild(hours);

    const hoursHeader = document.createElement("h4");
    hoursHeader.textContent = `Hours`;
    hours.appendChild(hoursHeader);

    const hrs1 = document.createElement("p");
    hrs1.textContent = `Tue - Thu: 11:30 AM - 9:30 PM`;
    hours.appendChild(hrs1);

    const hrs2 = document.createElement("p");
    hrs2.textContent = `Fri - Sat: 11:30 AM - 11:00 PM`;
    hours.appendChild(hrs2);

    const hrs3 = document.createElement("p");
    hrs3.textContent = `Sun - Mon: 11:30 AM - 8:30 PM`;
    hours.appendChild(hrs3);

    const contactContainer = document.createElement("div");
    contactContainer.classList.add("contact");
    footer.appendChild(contactContainer);

    const contactHeader = document.createElement("h4");
    contactHeader.textContent = `Contact Us`;
    contactContainer.appendChild(contactHeader);

    const address = document.createElement("p");
    address.textContent = `47 Oakwood Lane, London, UK`;
    contactContainer.appendChild(address);

    const phoneNumber = document.createElement("p");
    phoneNumber.textContent = `+1 111 111 1111`;
    contactContainer.appendChild(phoneNumber);

    const email = document.createElement("p");
    email.textContent = `hello@emberandolive.com`;
    contactContainer.appendChild(email);
}

export { menuPage };

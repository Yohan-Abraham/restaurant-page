import "./home.css";

const home = document.querySelector("#home");
const menu = document.querySelector("#menu");
const about = document.querySelector("#about");
const content = document.querySelector("#content");

function homePage() {
    menu.style.borderBottom = "none";
    about.style.borderBottom = "none";
    home.style.borderBottom = "3px solid orange";

    //Hero section
    const container = document.createElement("div");
    container.classList.add("hero");
    content.appendChild(container);

    const header = document.createElement("h2");
    container.appendChild(header);
    header.textContent = "Where Fire Meets Freshness";

    const subtext = document.createElement("h3");
    container.appendChild(subtext);
    subtext.textContent = "Seasonal Mediterranean dishes, crafted with care and shared with love. Join us for unforgettable meals inspired by the warmth of the Mediterranean";

    const learnMore = document.createElement("button");
    learnMore.textContent = "Learn More";
    container.appendChild(learnMore);

    learnMore.addEventListener('click', () => {
        home.style.borderBottom = "none";
        menu.style.borderBottom = "none";
        about.style.borderBottom = "3px solid orange";
        resetPage();
    });

    //Signature dishes display
    const dishesContainer = document.createElement("div");
    dishesContainer.classList.add("signature-display");
    content.appendChild(dishesContainer);

    const dishesDisplay = document.createElement("div");
    dishesDisplay.classList.add("dishes-display");
    dishesContainer.appendChild(dishesDisplay);

    const dishHeader = document.createElement("h1");
    dishHeader.textContent = "A Taste of Ember & Olive";
    dishesDisplay.appendChild(dishHeader);

    //dish 1
    const dish1Name = document.createElement("h3");
    dish1Name.textContent = "Charcoal-Grilled Lamb Skewers";
    const dish1Dot = document.createElement("span");
    dish1Dot.classList.add("dot");
    dish1Dot.textContent = " ...................... ";
    const dish1Price = document.createElement("span");
    dish1Price.textContent = "20";
    dish1Name.appendChild(dish1Dot);
    dish1Name.appendChild(dish1Price)
    dishesDisplay.appendChild(dish1Name);

    const dish1Info = document.createElement("p");
    dish1Info.textContent = "Marinated in rosemary, garlic, and olive oil, served with charred lemon and minted yogurt.";
    dishesDisplay.appendChild(dish1Info);

    //dish 2
    const dish2Name = document.createElement("h3");
    dish2Name.textContent = "Mediterranean Mezze Board";
    const dish2Dot = document.createElement("span");
    dish2Dot.classList.add("dot");
    dish2Dot.textContent = " .............................. ";
    const dish2Price = document.createElement("span");
    dish2Price.textContent = "16";
    dish2Name.appendChild(dish2Dot);
    dish2Name.appendChild(dish2Price)
    dishesDisplay.appendChild(dish2Name);

    const dish2Info = document.createElement("p");
    dish2Info.textContent = "A colorful spread of hummus, baba ganoush, marinated olives, warm pita, and seasonal dips.";
    dishesDisplay.appendChild(dish2Info);

    //dish 3
    const dish3Name = document.createElement("h3");
    dish3Name.textContent = "Seared Sea Bass with Citrus Couscous";
    const dish3Dot = document.createElement("span");
    dish3Dot.classList.add("dot");
    dish3Dot.textContent = " ........ ";
    const dish3Price = document.createElement("span");
    dish3Price.textContent = "27";
    dish3Name.appendChild(dish3Dot);
    dish3Name.appendChild(dish3Price)
    dishesDisplay.appendChild(dish3Name);

    const dish3Info = document.createElement("p");
    dish3Info.textContent = "Pan-seared and paired with pearl couscous, roasted peppers, and a bright citrus glaze.";
    dishesDisplay.appendChild(dish3Info);

    //menu button
    const menuBtn = document.createElement("button");
    menuBtn.textContent = "View Full Menu";
    menuBtn.classList.add("view-menu");
    dishesDisplay.appendChild(menuBtn);

    menuBtn.addEventListener('click', () => {
        home.style.borderBottom = "none";
        about.style.borderBottom = "none";
        menu.style.borderBottom = "3px solid orange";
        resetPage();
    });

    //dishes images
    const foodImgs = document.createElement("div");
    foodImgs.classList.add("food-images");
    dishesContainer.appendChild(foodImgs);

    const story = document.createElement("div");
    story.classList.add("story");
    content.appendChild(story);

    const aboutInfo = document.createElement("div");
    aboutInfo.classList.add("about");
    story.appendChild(aboutInfo);

    const aboutHeader = document.createElement("h2");
    aboutHeader.textContent = "About Us";
    aboutInfo.appendChild(aboutHeader);

    const info = document.createElement("h3");
    info.textContent = "At Ember & Olive, we believe in bringing people together around a table filled with vibrant flavors, seasonal produce, and the timeless tradition of Mediterranean cooking.";
    aboutInfo.appendChild(info);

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

    const footerHome = document.createElement("p");
    footerHome.textContent = `Home`;
    storeInfo.appendChild(footerHome);

    const footerMenu = document.createElement("p");
    footerMenu.textContent = `Menu`;
    storeInfo.appendChild(footerMenu);

    const aboutUs = document.createElement("p");
    aboutUs.textContent = `About`;
    storeInfo.appendChild(aboutUs);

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


export { homePage };
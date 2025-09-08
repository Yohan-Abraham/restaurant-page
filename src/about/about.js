import "./about.css";

const content = document.querySelector("#content");

function aboutPage() {

    //section 1
    const aboutUs = document.createElement("div");
    aboutUs.classList.add("about-page");
    content.appendChild(aboutUs);

    const aboutImage = document.createElement("div");
    aboutImage.classList.add("about-us-image");
    aboutUs.appendChild(aboutImage);

    const aboutMessage = document.createElement("div");
    aboutMessage.classList.add("message");
    aboutUs.appendChild(aboutMessage);

    const header = document.createElement("h1");
    header.textContent = "The Story";
    aboutMessage.appendChild(header);

    const message = document.createElement("p");
    message.textContent = `Founded by friends who grew up gathering around long family tables, Ember & Olive was born out of a
                    love for sharing food and stories. Inspired by the rustic traditions of Mediterranean kitchens, we
                    bring warmth, flavor, and hospitality to every plate. At Ember & Olive, we believe that food is more
                    than a meal — it’s a way to connect, celebrate, and
                    create memories. Our passion lies in blending fire-grilled flavors with the freshness of seasonal
                    Mediterranean ingredients`;
    aboutMessage.appendChild(message);

    //section 2
    const ourValues = document.createElement("h2");
    ourValues.textContent = `Our Values`;
    content.appendChild(ourValues);

    const values = document.createElement("div");
    values.classList.add("values");
    content.appendChild(values);

    const value1 = document.createElement("div");
    value1.classList.add("value-1");
    values.appendChild(value1);

    const value1Header = document.createElement("h3");
    value1Header.textContent = "Fresh & Seasonal";
    value1.appendChild(value1Header);

    const value1Text = document.createElement("p");
    value1Text.textContent = `We source ingredients when they’re at their peak.`;
    value1.appendChild(value1Text);

    const value2 = document.createElement("div");
    value2.classList.add("value-2");
    values.appendChild(value2);

    const value2Header = document.createElement("h3");
    value2Header.textContent = "Made to Share";
    value2.appendChild(value2Header);

    const value2Text = document.createElement("p");
    value2Text.textContent = `Meals are designed to be enjoyed together.`;
    value2.appendChild(value2Text);

    const value3 = document.createElement("div");
    value3.classList.add("value-3");
    values.appendChild(value3);

    const value3Header = document.createElement("h3");
    value3Header.textContent = "Crafted with Care";
    value3.appendChild(value3Header);

    const value3Text = document.createElement("p");
    value3Text.textContent = `Every dish is prepared with passion and precision.`;
    value3.appendChild(value3Text);

    const value4 = document.createElement("div");
    value4.classList.add("value-4");
    values.appendChild(value4);

    const value4Header = document.createElement("h3");
    value4Header.textContent = "Inspired by the Seasons";
    value4.appendChild(value4Header);

    const value4Text = document.createElement("p");
    value4Text.textContent = `Our menu evolves with fresh, local, and seasonal ingredients.`;
    value4.appendChild(value4Text);

    //section 3
    const dinning = document.createElement("div");
    dinning.classList.add("dinning");
    content.appendChild(dinning);

    const backgroundText = document.createElement("p");
    backgroundText.textContent = `Whether you’re joining us for a cozy dinner, a family gathering, or a night out with friends, Ember & Olive
                offers a warm, welcoming atmosphere where every seat feels like home.`
    dinning.appendChild(backgroundText);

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

export { aboutPage };
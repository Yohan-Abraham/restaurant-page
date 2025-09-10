import "./menu.css";

const content = document.querySelector("#content");

function menuPage() {

    const menuContainer = document.createElement("div");
    menuContainer.classList.add("menu-display");
    content.appendChild(menuContainer);

    //dish 1
    const dish1Container = document.createElement("div");
    dish1Container.classList.add("mezze");
    menuContainer.appendChild(dish1Container);

    const dish1Image = document.createElement("div");
    dish1Image.classList.add("mezze-img");
    dish1Container.appendChild(dish1Image);

    const dish1Header = document.createElement("div");
    dish1Header.classList.add("mezze-header");
    dish1Header.textContent = "Mediterranean Mezze Board";
    dish1Container.appendChild(dish1Header);

    const dish1Price = document.createElement("div");
    dish1Price.classList.add("mezze-price");
    dish1Price.textContent = "$16";
    dish1Container.appendChild(dish1Price);

    const dish1Text = document.createElement("div");
    dish1Text.classList.add("mezze-text");
    dish1Text.textContent = `A colorful spread of hummus, baba ganoush, marinated olives, warm pita, and seasonal dips.`;
    dish1Container.appendChild(dish1Text);

    //dish 2
    const dish2Container = document.createElement("div");
    dish2Container.classList.add("platter");
    menuContainer.appendChild(dish2Container);

    const dish2Image = document.createElement("div");
    dish2Image.classList.add("platter-img");
    dish2Container.appendChild(dish2Image);

    const dish2Header = document.createElement("div");
    dish2Header.classList.add("platter-header");
    dish2Header.textContent = "Mixed Grill Platter";
    dish2Container.appendChild(dish2Header);

    const dish2Price = document.createElement("div");
    dish2Price.classList.add("platter-price");
    dish2Price.textContent = "$22";
    dish2Container.appendChild(dish2Price);

    const dish2Text = document.createElement("div");
    dish2Text.classList.add("platter-text");
    dish2Text.textContent = `Charcoal-grilled chicken, beef kofta, warm pita, fresh salad, house-pickled vegetables, served with tzatziki, zhoug, and hummus.`;
    dish2Container.appendChild(dish2Text);

    //dish 3
    const dish3Container = document.createElement("div");
    dish3Container.classList.add("paella");
    menuContainer.appendChild(dish3Container);

    const dish3Image = document.createElement("div");
    dish3Image.classList.add("paella-img");
    dish3Container.appendChild(dish3Image);

    const dish3Header = document.createElement("div");
    dish3Header.classList.add("paella-header");
    dish3Header.textContent = "Seafood Paella";
    dish3Container.appendChild(dish3Header);

    const dish3Price = document.createElement("div");
    dish3Price.classList.add("paella-price");
    dish3Price.textContent = "$24";
    dish3Container.appendChild(dish3Price);

    const dish3Text = document.createElement("div");
    dish3Text.classList.add("paella-text");
    dish3Text.textContent = `A Spanish classic featuring saffron rice simmered with shrimp, calamari, scallops, and garden peas, finished with fresh lemon and herbs.`;
    dish3Container.appendChild(dish3Text);

    //dish 4
    const dish4Container = document.createElement("div");
    dish4Container.classList.add("seabass");
    menuContainer.appendChild(dish4Container);

    const dish4Image = document.createElement("div");
    dish4Image.classList.add("seabass-img");
    dish4Container.appendChild(dish4Image);

    const dish4Header = document.createElement("div");
    dish4Header.classList.add("seabass-header");
    dish4Header.textContent = "Sea Bass";
    dish4Container.appendChild(dish4Header);

    const dish4Price = document.createElement("div");
    dish4Price.classList.add("seabass-price");
    dish4Price.textContent = "$20";
    dish4Container.appendChild(dish4Price);

    const dish4Text = document.createElement("div");
    dish4Text.classList.add("seabass-text");
    dish4Text.textContent = `Whole sea bass grilled over charcoal, finished with a bright olive and caper tapenade.`;
    dish4Container.appendChild(dish4Text);

    //dish 5
    const dish5Container = document.createElement("div");
    dish5Container.classList.add("ribeye");
    menuContainer.appendChild(dish5Container);

    const dish5Image = document.createElement("div");
    dish5Image.classList.add("ribeye-img");
    dish5Container.appendChild(dish5Image);

    const dish5Header = document.createElement("div");
    dish5Header.classList.add("ribeye-header");
    dish5Header.textContent = "Wood-Fired Ribeye Steak";
    dish5Container.appendChild(dish5Header);

    const dish5Price = document.createElement("div");
    dish5Price.classList.add("ribeye-price");
    dish5Price.textContent = "$30";
    dish5Container.appendChild(dish5Price);

    const dish5Text = document.createElement("div");
    dish5Text.classList.add("ribeye-text");
    dish5Text.textContent = `Dry-aged ribeye, seasoned with sea salt and thyme, served with roasted potatoes and grilled asparagus.`;
    dish5Container.appendChild(dish5Text);

    //dish 6
    const dish6Container = document.createElement("div");
    dish6Container.classList.add("slovaki");
    menuContainer.appendChild(dish6Container);

    const dish6Image = document.createElement("div");
    dish6Image.classList.add("slovaki-img");
    dish6Container.appendChild(dish6Image);

    const dish6Header = document.createElement("div");
    dish6Header.classList.add("slovaki-header");
    dish6Header.textContent = "Charred Chicken Souvlaki";
    dish6Container.appendChild(dish6Header);

    const dish6Price = document.createElement("div");
    dish6Price.classList.add("slovaki-price");
    dish6Price.textContent = "$22";
    dish6Container.appendChild(dish6Price);

    const dish6Text = document.createElement("div");
    dish6Text.classList.add("slovaki-text");
    dish6Text.textContent = `Skewered chicken marinated in lemon, oregano, and garlic, served with warm pita and tzatziki.`;
    dish6Container.appendChild(dish6Text);

    //dish 7
    const dish7Container = document.createElement("div");
    dish7Container.classList.add("baklava");
    menuContainer.appendChild(dish7Container);

    const dish7Image = document.createElement("div");
    dish7Image.classList.add("baklava-img");
    dish7Container.appendChild(dish7Image);

    const dish7Header = document.createElement("div");
    dish7Header.classList.add("baklava-header");
    dish7Header.textContent = "Baklava";
    dish7Container.appendChild(dish7Header);

    const dish7Price = document.createElement("div");
    dish7Price.classList.add("baklava-price");
    dish7Price.textContent = "$8";
    dish7Container.appendChild(dish7Price);

    const dish7Text = document.createElement("div");
    dish7Text.classList.add("baklava-text");
    dish7Text.textContent = `Crunchy layers of filo, honey, and pistachios.`;
    dish7Container.appendChild(dish7Text);

    //dish 8
    const dish8Container = document.createElement("div");
    dish8Container.classList.add("mangocake");
    menuContainer.appendChild(dish8Container);

    const dish8Image = document.createElement("div");
    dish8Image.classList.add("mangocake-img");
    dish8Container.appendChild(dish8Image);

    const dish8Header = document.createElement("div");
    dish8Header.classList.add("mangocake-header");
    dish8Header.textContent = "Mango Delight Cake";
    dish8Container.appendChild(dish8Header);

    const dish8Price = document.createElement("div");
    dish8Price.classList.add("mangocake-price");
    dish8Price.textContent = "$8";
    dish8Container.appendChild(dish8Price);

    const dish8Text = document.createElement("div");
    dish8Text.classList.add("mangocake-text");
    dish8Text.textContent = `A moist sponge layered with whipped cream and fresh mango purée, finished with seasonal mango slices.`;
    dish8Container.appendChild(dish8Text);

    //dish 9
    const dish9Container = document.createElement("div");
    dish9Container.classList.add("cheesecake");
    menuContainer.appendChild(dish9Container);

    const dish9Image = document.createElement("div");
    dish9Image.classList.add("cheesecake-img");
    dish9Container.appendChild(dish9Image);

    const dish9Header = document.createElement("div");
    dish9Header.classList.add("cheesecake-header");
    dish9Header.textContent = "New York Cheesecake";
    dish9Container.appendChild(dish9Header);

    const dish9Price = document.createElement("div");
    dish9Price.classList.add("cheesecake-price");
    dish9Price.textContent = "$9";
    dish9Container.appendChild(dish9Price);

    const dish9Text = document.createElement("div");
    dish9Text.classList.add("cheesecake-text");
    dish9Text.textContent = `Creamy vanilla cheesecake on a buttery graham cracker crust, topped with a light berry coulis.`;
    dish9Container.appendChild(dish9Text);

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
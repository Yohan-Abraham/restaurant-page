import "./style.css";
import "./hero.css"
import { content, heroHeadLine, heroSubtext, aboutUs } from "./home.js";

// const home = document.querySelector("#home");
// const menu = document.querySelector("#menu");
// const about = document.querySelector("#about");
// const contentBox = document.querySelector("#content");

// function homePage() {
//     home.style.borderBottom = "3px solid orange";

//     const container = document.createElement("div");
//     container.classList.add("hero");
//     content.appendChild(container);

//     const header = document.createElement("h2");
//     container.appendChild(header);
//     header.textContent = heroHeadLine;

//     const subtext = document.createElement("h3");
//     container.appendChild(subtext);
//     subtext.textContent = heroSubtext;

//     const reserveTable = document.createElement("button");
//     container.appendChild(reserveTable);
//     reserveTable.textContent = "Reserve Table";

//     const story = document.createElement("div");
//     story.classList.add("story");
//     content.appendChild(story);

//     const aboutInfo = document.createElement("div");
//     aboutInfo.classList.add("about");
//     story.appendChild(aboutInfo);

//     const aboutHeader = document.createElement("h2");
//     aboutHeader.textContent = "About Us";
//     aboutInfo.appendChild(aboutHeader);

//     const info = document.createElement("h2");
//     info.textContent = aboutUs;
//     aboutInfo.appendChild(info);
// }

// home.addEventListener("click", () => {
//     while (contentBox.firstChild) {
//         contentBox.removeChild(contentBox.firstChild);
//     }
//     homePage();
// });

// menu.addEventListener("click", () => {
//     while (contentBox.firstChild) {
//         contentBox.removeChild(contentBox.firstChild);
//     }
// });

// about.addEventListener("click", () => {
//     while (contentBox.firstChild) {
//         contentBox.removeChild(contentBox.firstChild);
//     }
// });

// homePage();
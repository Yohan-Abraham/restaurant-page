import "./style.css";
import "./menu/menu.css";
import { homePage } from "./home/home.js";
import { aboutPage } from "./about/about.js";
import { menuPage } from "./menu/menu.js";

// const home = document.querySelector("#home");
// const menu = document.querySelector("#menu");
// const about = document.querySelector("#about");
// const contentBox = document.querySelector("#content");

// //resets page layout to blank page
// function resetPage() {
//     while (contentBox.firstChild) {
//         contentBox.removeChild(contentBox.firstChild);
//     }
// }

// home.addEventListener("click", () => {
//     menu.style.borderBottom = "none";
//     about.style.borderBottom = "none";
//     home.style.borderBottom = "3px solid orange";
//     resetPage();
//     homePage();
// });

// menu.addEventListener("click", () => {
//     home.style.borderBottom = "none";
//     about.style.borderBottom = "none";
//     menu.style.borderBottom = "3px solid orange";
//     resetPage();
//     menuPage();
// });

// about.addEventListener("click", () => {
//     home.style.borderBottom = "none";
//     menu.style.borderBottom = "none";
//     about.style.borderBottom = "3px solid orange";
//     resetPage();
//     aboutPage();
// });

// homePage();

menuPage();
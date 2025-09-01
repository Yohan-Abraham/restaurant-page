import "./style.css";
import "./hero.css"
import { content, heroHeadLine, heroSubtext } from "./home.js";

const container = document.createElement("div");
content.appendChild(container);

const header = document.createElement("h2");
container.appendChild(header);
header.textContent = heroHeadLine;

const subtext = document.createElement("h3");
container.appendChild(subtext);
subtext.textContent = heroSubtext;


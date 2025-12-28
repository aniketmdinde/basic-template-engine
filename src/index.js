import { renderFile } from "./renderFile.js";

const renderedText = await renderFile("./templates/user.tpl", { name: "aniket", platform: "express gen" })
console.log(renderedText);

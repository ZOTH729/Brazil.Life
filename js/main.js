import { initGame } from "./core/game.js";

const app = document.querySelector("#app");
const startButton = document.querySelector("#start-button");

initGame({ app, startButton });

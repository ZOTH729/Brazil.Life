import { createInitialState } from "./state.js";
import { createCharacter } from "../systems/character.js";
import { saveGame, loadGame } from "./save.js";

export function initGame({ app, startButton }) {
  if (!app || !startButton) {
    console.error("Brazil.Life: elementos principais da interface não encontrados.");
    return;
  }

  const savedState = loadGame();
  if (savedState) {
    renderResume(app, savedState);
  }

  startButton.addEventListener("click", () => {
    const state = createInitialState();
    state.character = createCharacter({ name: "Nova pessoa" });
    saveGame(state);
    renderPlaceholder(app, state);
  });
}

function renderResume(app, state) {
  const name = state.character?.name ?? "Pessoa sem nome";
  app.innerHTML = `
    <section class="welcome-panel">
      <p class="eyebrow">VIDA SALVA ENCONTRADA</p>
      <h1>Bem-vindo de volta, <span>${escapeHTML(name)}</span>.</h1>
      <p class="intro">A estrutura de salvamento está conectada. A tela de continuação será implementada na etapa correspondente.</p>
    </section>`;
}

function renderPlaceholder(app, state) {
  app.innerHTML = `
    <section class="welcome-panel">
      <p class="eyebrow">PRIMEIRA VIDA CRIADA</p>
      <h1>Sua história <span>começou.</span></h1>
      <p class="intro">Personagem inicial: ${escapeHTML(state.character.name)}. A criação completa de personagem será desenvolvida na próxima etapa.</p>
    </section>`;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

const SAVE_KEY = "brazil-life-save-v1";

export function saveGame(state) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    return true;
  } catch (error) {
    console.error("Brazil.Life: não foi possível salvar a vida.", error);
    return false;
  }
}

export function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.error("Brazil.Life: o salvamento está inválido.", error);
    return null;
  }
}

export function advanceYear(state) {
  if (!state || !Number.isInteger(state.currentYear)) {
    throw new TypeError("Estado de jogo inválido para avançar o ano.");
  }
  state.currentYear += 1;
  if (state.character) state.character.age += 1;
  return state;
}

export function createCharacter({ name = "Pessoa sem nome" } = {}) {
  return {
    id: globalThis.crypto?.randomUUID?.() ?? String(Date.now()),
    name: String(name).trim() || "Pessoa sem nome",
    age: 0,
    birthDate: null,
    gender: null,
    city: null,
    state: null,
    attributes: {
      health: 50,
      happiness: 50,
      intelligence: 50,
      appearance: 50,
      reputation: 0
    }
  };
}

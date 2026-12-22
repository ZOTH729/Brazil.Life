export function createRelationship(personId, type = "acquaintance") {
  return { personId, type, affinity: 50, trust: 50, history: [] };
}

export function sortHeroesByHealth(heroes) {
  if (!Array.isArray(heroes)) {
    throw new Error('Input must be an array');
  }

  return [...heroes].sort((a, b) => {
    if (typeof a.health !== 'number' || typeof b.health !== 'number') {
      throw new Error('Hero health must be a number');
    }
    return b.health - a.health;
  });
}
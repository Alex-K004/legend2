import { sortHeroesByHealth } from '../src/sortHeroes.js';

describe('sortHeroesByHealth', () => {
  test('should sort heroes by health in descending order', () => {
    const heroes = [
      { name: 'мечник', health: 10 },
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
    ];

    const expected = [
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
      { name: 'мечник', health: 10 },
    ];

    const result = sortHeroesByHealth(heroes);
    
    expect(result).toEqual(expected);
  });

  test('should not mutate original array', () => {
    const heroes = [
      { name: 'мечник', health: 10 },
      { name: 'маг', health: 100 },
    ];

    const originalHeroes = [...heroes];
    sortHeroesByHealth(heroes);

    expect(heroes).toEqual(originalHeroes);
  });

  test('should handle empty array', () => {
    const heroes = [];
    const result = sortHeroesByHealth(heroes);
    expect(result).toEqual([]);
  });

  test('should handle single hero', () => {
    const heroes = [{ name: 'маг', health: 100 }];
    const result = sortHeroesByHealth(heroes);
    expect(result).toEqual([{ name: 'маг', health: 100 }]);
  });

  test('should handle heroes with same health', () => {
    const heroes = [
      { name: 'герой1', health: 50 },
      { name: 'герой2', health: 50 },
      { name: 'герой3', health: 100 },
    ];

    const expected = [
      { name: 'герой3', health: 100 },
      { name: 'герой1', health: 50 },
      { name: 'герой2', health: 50 },
    ];

    const result = sortHeroesByHealth(heroes);
    expect(result).toEqual(expected);
  });

  test('should throw error for non-array input', () => {
    expect(() => sortHeroesByHealth('not an array')).toThrow('Input must be an array');
    expect(() => sortHeroesByHealth(null)).toThrow('Input must be an array');
    expect(() => sortHeroesByHealth(undefined)).toThrow('Input must be an array');
    expect(() => sortHeroesByHealth(123)).toThrow('Input must be an array');
  });

  test('should throw error if health is not a number', () => {
    const invalidHeroes = [
      { name: 'герой1', health: 100 },
      { name: 'герой2', health: 'invalid' },
    ];

    expect(() => sortHeroesByHealth(invalidHeroes)).toThrow('Hero health must be a number');
  });
});
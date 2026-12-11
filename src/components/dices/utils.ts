export const rollDice = (dice: string): number => {
  const sides = Number(dice.replace(/^d/i, ''));

  if (![4, 6, 8, 10, 12, 20].includes(sides)) {
    throw new Error(`Unsupported dice: ${dice}`);
  }

  const random = new Uint32Array(1);
  const max = 2 ** 32;
  const limit = max - (max % sides);

  do {
    crypto.getRandomValues(random);
  } while (random[0] >= limit);

  return (random[0] % sides) + 1;
};

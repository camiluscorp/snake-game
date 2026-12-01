import { POINTS_PER_FOOD } from
  "../constants/game.constants";

import { FOOD_TYPES } from
  "../constants/food.constants";

export function getFoodStatistics(score: number) {

  const totalAnimals = Math.floor(
    score / POINTS_PER_FOOD
  );

  const totalTypes = FOOD_TYPES.length;

  const completeCycles = Math.floor(
    totalAnimals / totalTypes
  );

  const remainingAnimals =
    totalAnimals % totalTypes;

  const animals = FOOD_TYPES.map(
    (food, index) => ({
      ...food,
      count:
        completeCycles +
        (index < remainingAnimals ? 1 : 0),
    })
  );

  const lastAnimal =
    totalAnimals > 0
      ? FOOD_TYPES[
          (totalAnimals - 1) % totalTypes
        ]
      : null;

  return {
    totalAnimals,
    animals,
    lastAnimal,
  };
}
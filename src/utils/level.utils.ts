import { GAME_LEVELS } from
  "../constants/level.constants";

export function getGameLevel(interval: number) {

  return [...GAME_LEVELS]
    .reverse()
    .find(
      (item) => interval <= item.interval
    ) ?? GAME_LEVELS[0];

}
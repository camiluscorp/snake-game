import type {
  GameModeDefinition
} from "../types/game.types";

export const GAME_MODES: GameModeDefinition[] = [
  {
    id: "classic",
    name: "Modo clásico",
    subtitle: "Con límites",
    description:
      "El desafío original. Evita las paredes y no choques contra tu propio cuerpo.",
    hasWalls: true,
  },
  {
    id: "wrap",
    name: "Modo libre",
    subtitle: "Sin límites",
    description:
      "Atraviesa las paredes y aparece en el extremo contrario del tablero.",
    hasWalls: false,
  },
];
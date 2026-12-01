export type FoodType =
  | "mouse"
  | "frog"
  | "chick"
  | "lizard";

export interface FoodDefinition {
  type: FoodType;
  name: string;
  pluralName: string;
  emoji: string;
}

export const FOOD_TYPES: FoodDefinition[] = [
  {
    type: "mouse",
    name: "Ratón",
    pluralName: "Ratones",
    emoji: "🐁",
  },
  {
    type: "frog",
    name: "Rana",
    pluralName: "Ranas",
    emoji: "🐸",
  },
  {
    type: "chick",
    name: "Pollito",
    pluralName: "Pollitos",
    emoji: "🐤",
  },
  {
    type: "lizard",
    name: "Lagartija",
    pluralName: "Lagartijas",
    emoji: "🦎",
  },
];
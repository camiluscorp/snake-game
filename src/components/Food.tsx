import type { Position } from "../types/game.types";

import type { FoodType } from
  "../constants/food.constants";

interface FoodProps {
  position: Position;
  cellSize: number;
  type: FoodType;
}

function Food({
  position,
  cellSize,
  type,
}: FoodProps) {

  const x = position.x * cellSize + cellSize / 2;
  const y = position.y * cellSize + cellSize / 2;

  const scale = cellSize / 24;

  return (
    <g
      transform={`
        translate(${x} ${y})
        scale(${scale})
      `}
    >
      <g className="food-character">

        {/* Sombra */}

        <ellipse
          cx="0"
          cy="8"
          rx="9"
          ry="2.5"
          fill="#345A46"
          opacity="0.15"
        />

        {/* Ratón */}

        {type === "mouse" && (
          <>
            <path
              d="M -6 2 Q -13 0 -10 7
                 Q -8 10 -5 7"
              stroke="#D49A9F"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />

            <ellipse
              cx="-3"
              cy="1"
              rx="7"
              ry="6"
              fill="#A6A9B5"
            />

            <circle
              cx="2"
              cy="-5"
              r="4.5"
              fill="#A6A9B5"
            />

            <circle
              cx="2"
              cy="-5"
              r="2.8"
              fill="#F2C4CC"
            />

            <ellipse
              cx="5"
              cy="0"
              rx="6"
              ry="4.5"
              fill="#C5C8D2"
            />

            <circle
              cx="7"
              cy="-2"
              r="1.8"
              fill="#243B53"
            />

            <circle
              cx="7.5"
              cy="-2.5"
              r="0.6"
              fill="#FFFFFF"
            />

            <circle
              cx="11"
              cy="0"
              r="1.5"
              fill="#D98B96"
            />
          </>
        )}

        {/* Rana */}

        {type === "frog" && (
          <>
            <ellipse
              cx="-7"
              cy="6"
              rx="4.5"
              ry="3"
              fill="#639C72"
            />

            <ellipse
              cx="7"
              cy="6"
              rx="4.5"
              ry="3"
              fill="#639C72"
            />

            <ellipse
              cx="0"
              cy="1"
              rx="9"
              ry="7"
              fill="#8DC18A"
            />

            <circle
              cx="-5.5"
              cy="-5"
              r="4.5"
              fill="#8DC18A"
            />

            <circle
              cx="5.5"
              cy="-5"
              r="4.5"
              fill="#8DC18A"
            />

            <circle
              cx="-5.5"
              cy="-5"
              r="3"
              fill="#FFFFFF"
            />

            <circle
              cx="5.5"
              cy="-5"
              r="3"
              fill="#FFFFFF"
            />

            <circle
              cx="-5"
              cy="-5"
              r="1.5"
              fill="#243B36"
            />

            <circle
              cx="5"
              cy="-5"
              r="1.5"
              fill="#243B36"
            />

            <path
              d="M -4 2 Q 0 6 4 2"
              fill="none"
              stroke="#476F51"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </>
        )}

        {/* Polluelo */}

        {type === "chick" && (
          <>
            <path
              d="M -3 6 V 10 H -6
                 M 3 6 V 10 H 6"
              stroke="#C58D4C"
              strokeWidth="1.4"
              fill="none"
              strokeLinecap="round"
            />

            <ellipse
              cx="-1"
              cy="2"
              rx="8"
              ry="7"
              fill="#F4D477"
            />

            <circle
              cx="3"
              cy="-5"
              r="6"
              fill="#FCE8A0"
            />

            <ellipse
              cx="-3"
              cy="3"
              rx="4"
              ry="3"
              fill="#E8BD5E"
            />

            <path
              d="M 8 -5 L 12 -3 L 8 -1 Z"
              fill="#E7A052"
            />

            <circle
              cx="5"
              cy="-6"
              r="1.7"
              fill="#243B53"
            />

            <circle
              cx="5.5"
              cy="-6.5"
              r="0.6"
              fill="#FFFFFF"
            />
          </>
        )}

        {/* Lagartija */}

        {type === "lizard" && (
          <>
            <path
              d="M -4 0 Q -13 3 -10 9"
              fill="none"
              stroke="#83B98B"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            <path
              d="M -4 -2 L -7 -7 L -10 -6
                 M -4 2 L -7 7 L -10 6
                 M 3 -2 L 5 -7 L 8 -6
                 M 3 2 L 5 7 L 8 6"
              stroke="#639C72"
              strokeWidth="1.8"
              fill="none"
              strokeLinecap="round"
            />

            <ellipse
              cx="0"
              cy="0"
              rx="7"
              ry="4"
              fill="#83B98B"
            />

            <ellipse
              cx="7"
              cy="0"
              rx="4.5"
              ry="3.5"
              fill="#A9D59B"
            />

            <circle
              cx="8"
              cy="-2"
              r="1.4"
              fill="#243B36"
            />

            <circle
              cx="8"
              cy="2"
              r="1.4"
              fill="#243B36"
            />

            <circle cx="-3" cy="0" r="1" fill="#639C72" />
            <circle cx="0" cy="0" r="1" fill="#639C72" />
            <circle cx="3" cy="0" r="1" fill="#639C72" />
          </>
        )}

      </g>
    </g>
  );
}

export default Food;
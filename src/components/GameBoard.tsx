import { BOARD_SIZE } from "../constants/game.constants";
import type { Position } from "../types/game.types";

interface GameBoardProps {
  snake: Position[];
  food: Position | null;
}

export default function GameBoard({
  snake,
  food,
}: GameBoardProps) {
  return (
    <div
      className="game-board"
      style={{
        gridTemplateColumns: `repeat(${BOARD_SIZE}, 1fr)`,
        gridTemplateRows: `repeat(${BOARD_SIZE}, 1fr)`,
      }}
    >
      {Array.from({
        length: BOARD_SIZE * BOARD_SIZE,
      }).map((_, index) => {
        const x = index % BOARD_SIZE;
        const y = Math.floor(index / BOARD_SIZE);

        const isHead =
          snake[0]?.x === x && snake[0]?.y === y;

        const isSnake = snake.some(
          (segment) => segment.x === x && segment.y === y
        );

        const isFood = food?.x === x && food?.y === y;

        let cellClass = "cell";

        if (isHead) {
          cellClass += " snake-head";
        } else if (isSnake) {
          cellClass += " snake-body";
        } else if (isFood) {
          cellClass += " food";
        }

        return (
          <div key={index} className={cellClass} />
        );
      })}
    </div>
  );
}
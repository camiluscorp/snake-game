import {
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";

import {
  INITIAL_SNAKE,
  INITIAL_DIRECTION,
  INITIAL_SPEED,
  MIN_SPEED,
  SPEED_INCREMENT,
  POINTS_PER_FOOD,
} from "../constants/game.constants";

import type {
  Position,
  Direction,
  GameStatus,
  GameMode,
} from "../types/game.types";

import {
  generateFood,
  isSamePosition,
  isWallCollision,
  isSelfCollision,
  wrapPosition,
} from "../utils/game.utils";

// Estado general del juego.

interface GameState {
  snake: Position[];
  food: Position | null;
  score: number;
  status: GameStatus;
}

// Generar el estado inicial.

function createInitialState(
  status: GameStatus = "idle"
): GameState {

  return {
    snake: INITIAL_SNAKE,
    food: generateFood(INITIAL_SNAKE),
    score: 0,
    status,
  };

}

// Custom Hook del juego.

export function useSnakeGame(
  mode: GameMode = "classic"
) {

  const [game, setGame] = useState<GameState>(
    () => createInitialState()
  );

  // Dirección actual de la serpiente.

  const directionRef = useRef<Direction>(
    INITIAL_DIRECTION
  );

  // Próxima dirección.

  const nextDirectionRef = useRef<Direction>(
    INITIAL_DIRECTION
  );

  // Evitar múltiples giros en un movimiento.

  const turnLockedRef = useRef(false);

  // Calcular la velocidad según la puntuación.

  const speed = Math.max(
    MIN_SPEED,
    INITIAL_SPEED -
      (game.score / POINTS_PER_FOOD) *
      SPEED_INCREMENT
  );

  // Iniciar o reiniciar la partida.

  const startGame = useCallback(() => {

    directionRef.current = INITIAL_DIRECTION;

    nextDirectionRef.current = INITIAL_DIRECTION;

    turnLockedRef.current = false;

    setGame(
      createInitialState("playing")
    );

  }, []);

  // Cambiar la dirección de la serpiente.

  const changeDirection = useCallback(
    (newDirection: Direction) => {

      if (game.status !== "playing") {
        return;
      }

      if (turnLockedRef.current) {
        return;
      }

      const current = directionRef.current;

      const isOpposite =
        newDirection.x === -current.x &&
        newDirection.y === -current.y;

      if (isOpposite) {
        return;
      }

      nextDirectionRef.current = newDirection;

      turnLockedRef.current = true;

    },
    [game.status]
  );

  // Pausar o continuar la partida.

  const togglePause = useCallback(() => {

    setGame((previous) => {

      if (previous.status === "playing") {

        return {
          ...previous,
          status: "paused",
        };

      }

      if (previous.status === "paused") {

        return {
          ...previous,
          status: "playing",
        };

      }

      return previous;

    });

  }, []);

  // Ciclo principal del juego.

  useEffect(() => {

    if (game.status !== "playing") {
      return;
    }

    const interval = window.setInterval(() => {

      // Actualizar la dirección.

      const direction = nextDirectionRef.current;

      directionRef.current = direction;

      turnLockedRef.current = false;

      // Obtener la cabeza actual.

      const head = game.snake[0];

      // Calcular la próxima posición.

      let newHead: Position = {
        x: head.x + direction.x,
        y: head.y + direction.y,
      };

      // ========================================
      // VALIDAR MODALIDAD DEL JUEGO
      // ========================================

      if (mode === "classic") {

        // Modo clásico:
        // las paredes finalizan la partida.

        if (isWallCollision(newHead)) {

          setGame({
            ...game,
            status: "gameover",
          });

          return;

        }

      } else if (mode === "wrap") {

        // Modo libre:
        // atravesar las paredes del tablero.

        newHead = wrapPosition(newHead);

      }

      // ========================================
      // LÓGICA COMPARTIDA POR AMBOS MODOS
      // ========================================

      // Verificar si capturó un animal.

      const hasEaten =
        game.food !== null &&
        isSamePosition(newHead, game.food);

      // Excluir la cola si la serpiente no crece.

      const bodyToCheck = hasEaten
        ? game.snake
        : game.snake.slice(0, -1);

      // Detectar una colisión contra su cuerpo.

      if (isSelfCollision(newHead, bodyToCheck)) {

        setGame({
          ...game,
          status: "gameover",
        });

        return;

      }

      // Actualizar el cuerpo de la serpiente.

      const newSnake = [
        newHead,
        ...game.snake,
      ];

      // Movimiento normal sin capturar animales.

      if (!hasEaten) {

        newSnake.pop();

        setGame({
          ...game,
          snake: newSnake,
        });

        return;

      }

      // Generar un nuevo animal.

      const newFood = generateFood(newSnake);

      // Actualizar la puntuación.

      setGame({
        snake: newSnake,
        food: newFood,
        score: game.score + POINTS_PER_FOOD,
        status: newFood ? "playing" : "won",
      });

    }, speed);

    // Limpiar el intervalo.

    return () => {
      window.clearInterval(interval);
    };

  }, [game, speed, mode]);

  // Eventos del teclado.

  useEffect(() => {

    const handleKeyDown = (
      event: KeyboardEvent
    ) => {

      const target = event.target;

      if (
        target instanceof HTMLElement &&
        (
          target.closest(
            "input, textarea, select, button, dialog"
          ) ||
          target.isContentEditable
        )
      ) {
        return;
      }

      if (document.querySelector("dialog[open]")) {
        return;
      }

      switch (event.key) {

        case "ArrowUp":

          event.preventDefault();

          changeDirection({
            x: 0,
            y: -1,
          });

          break;

        case "ArrowDown":

          event.preventDefault();

          changeDirection({
            x: 0,
            y: 1,
          });

          break;

        case "ArrowLeft":

          event.preventDefault();

          changeDirection({
            x: -1,
            y: 0,
          });

          break;

        case "ArrowRight":

          event.preventDefault();

          changeDirection({
            x: 1,
            y: 0,
          });

          break;

        case " ":

          event.preventDefault();

          if (!event.repeat) {
            togglePause();
          }

          break;

      }

    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

    };

  }, [changeDirection, togglePause]);

  // Exponer las funcionalidades del juego.

  return {
    ...game,
    mode,
    speed,
    startGame,
    changeDirection,
    togglePause,
  };

}
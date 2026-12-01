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
} from "../types/game.types";

import {
  generateFood,
  isSamePosition,
  isWallCollision,
  isSelfCollision,
} from "../utils/game.utils";

// Estado general del juego
interface GameState {
  snake: Position[];
  food: Position | null;
  score: number;
  status: GameStatus;
}

// Generar el estado inicial del juego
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

// Custom Hook
export function useSnakeGame() {

  // Estado del juego
  const [game, setGame] = useState<GameState>(
    () => createInitialState()
  );

  // Dirección actual
  const directionRef = useRef<Direction>(
    INITIAL_DIRECTION
  );

  // Próxima dirección
  const nextDirectionRef = useRef<Direction>(
    INITIAL_DIRECTION
  );

  // Bloqueo de múltiples giros
  const turnLockedRef = useRef(false);

  // Calcular la velocidad del juego
  const speed = Math.max(
    MIN_SPEED,
    INITIAL_SPEED -
      (game.score / POINTS_PER_FOOD) * SPEED_INCREMENT
  );

  // Iniciar o reiniciar el juego
  const startGame = useCallback(() => {
    directionRef.current = INITIAL_DIRECTION;
    nextDirectionRef.current = INITIAL_DIRECTION;
    turnLockedRef.current = false;

    setGame(createInitialState("playing"));
  }, []);

  // Cambiar la dirección de la serpiente
  const changeDirection = useCallback(
    (newDirection: Direction) => {

      if (game.status !== "playing") {
        return;
      }

      if (turnLockedRef.current) {
        return;
      }

      const current = directionRef.current;

      // Evitar giros de 180 grados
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

  // Pausar o continuar el juego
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

  // ==========================================
  // MOVIMIENTO AUTOMÁTICO DE LA SERPIENTE
  // ==========================================

  useEffect(() => {

    if (game.status !== "playing") {
      return;
    }

    const interval = window.setInterval(() => {

      const direction = nextDirectionRef.current;

      directionRef.current = direction;
      turnLockedRef.current = false;

      // Obtener la cabeza actual
      const head = game.snake[0];

      // Calcular la nueva posición
      const newHead: Position = {
        x: head.x + direction.x,
        y: head.y + direction.y,
      };

      // Verificar si encontró comida
      const hasEaten =
        game.food !== null &&
        isSamePosition(newHead, game.food);

      // Excluir la cola cuando no existe crecimiento
      const bodyToCheck = hasEaten
        ? game.snake
        : game.snake.slice(0, -1);

      // Verificar colisiones
      if (
        isWallCollision(newHead) ||
        isSelfCollision(newHead, bodyToCheck)
      ) {
        setGame({
          ...game,
          status: "gameover",
        });

        return;
      }

      // Agregar la nueva cabeza
      const newSnake = [newHead, ...game.snake];

      // Movimiento sin consumir comida
      if (!hasEaten) {
        newSnake.pop();

        setGame({
          ...game,
          snake: newSnake,
        });

        return;
      }

      // Generar una nueva comida
      const newFood = generateFood(newSnake);

      // Actualizar serpiente y puntuación
      setGame({
        snake: newSnake,
        food: newFood,
        score: game.score + POINTS_PER_FOOD,
        status: newFood ? "playing" : "won",
      });

    }, speed);

    // Limpiar el temporizador
    return () => window.clearInterval(interval);

  }, [game, speed]);

  // ==========================================
  // PASO 18: EVENTOS DEL TECLADO
  // ==========================================

  useEffect(() => {

    const handleKeyDown = (event: KeyboardEvent) => {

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

    // Registrar el evento del teclado
    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    // Eliminar el evento al desmontar el componente
    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };

  }, [changeDirection, togglePause]);

  // ==========================================
  // PROPIEDADES Y FUNCIONES DEL CUSTOM HOOK
  // ==========================================

  return {
    ...game,
    speed,
    startGame,
    changeDirection,
    togglePause,
  };
}
import { useId } from "react";

import type {
  Position,
  GameMode,
} from "../types/game.types";

import {
  unwrapSnake,
  getRenderOffsets,
} from "../utils/snake-render.utils";

interface SnakeProps {
  snake: Position[];
  cellSize: number;
  mode?: GameMode;
}

function Snake({
  snake,
  cellSize,
  mode = "classic",
}: SnakeProps) {

  const gradientId = useId();

  if (snake.length === 0) {
    return null;
  }

  // ========================================
  // PREPARAR LAS COORDENADAS DE LA SERPIENTE
  // ========================================

  // Obtener coordenadas continuas según
  // la modalidad seleccionada.

  const renderPositions = unwrapSnake(
    snake,
    mode
  );

  // Obtener los desplazamientos necesarios
  // para dibujar la serpiente en los extremos.

  const renderOffsets = getRenderOffsets(
    renderPositions,
    mode
  );

  // Convertir las coordenadas del tablero
  // en coordenadas gráficas SVG.

  const points = renderPositions.map((segment) => ({
    x: segment.x * cellSize + cellSize / 2,
    y: segment.y * cellSize + cellSize / 2,
  }));

  // ========================================
  // CABEZA Y COLA
  // ========================================

  const head = points[0];

  const neck = points[1] ?? {
    x: head.x - cellSize,
    y: head.y,
  };

  const tail = points[points.length - 1];

  const previousTail =
    points[points.length - 2] ?? tail;

  // Dirección de la cabeza.

  const headAngle =
    Math.atan2(
      head.y - neck.y,
      head.x - neck.x
    ) * (180 / Math.PI);

  // Dirección de la cola.

  const tailAngle =
    Math.atan2(
      previousTail.y - tail.y,
      previousTail.x - tail.x
    ) * (180 / Math.PI);

  // ========================================
  // CONSTRUIR EL CUERPO CON CURVAS SUAVES
  // ========================================

  let bodyPath = `M ${head.x} ${head.y}`;

  for (let i = 1; i < points.length - 1; i++) {

    const current = points[i];

    const next = points[i + 1];

    const middleX = (current.x + next.x) / 2;

    const middleY = (current.y + next.y) / 2;

    bodyPath += `
      Q ${current.x} ${current.y}
        ${middleX} ${middleY}
    `;

  }

  bodyPath += ` L ${tail.x} ${tail.y}`;

  const bodyWidth = cellSize * 0.76;

  const scale = cellSize / 20;

  // ========================================
  // REPRESENTACIÓN GRÁFICA
  // ========================================

  return (

    <g className="animated-snake">

      {/* Definición del degradado */}

      <defs>

        <linearGradient
          id={gradientId}
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
        >

          <stop
            offset="0%"
            stopColor="#A9D59B"
          />

          <stop
            offset="100%"
            stopColor="#70A77B"
          />

        </linearGradient>

      </defs>

      {/* Dibujar la serpiente según la modalidad */}

      {renderOffsets.map((offset) => (

        <g
          key={`${offset.x}-${offset.y}`}
          transform={`
            translate(
              ${offset.x * cellSize}
              ${offset.y * cellSize}
            )
          `}
        >

          {/* Sombra del cuerpo */}

          <path
            d={bodyPath}
            fill="none"
            stroke="#345A46"
            strokeWidth={bodyWidth + 2 * scale}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.15"
            transform={`translate(0 ${2 * scale})`}
          />

          {/* Contorno */}

          <path
            d={bodyPath}
            fill="none"
            stroke="#476F51"
            strokeWidth={bodyWidth + 1.5 * scale}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Cuerpo principal */}

          <path
            d={bodyPath}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth={bodyWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Iluminación del cuerpo */}

          <path
            d={bodyPath}
            fill="none"
            stroke="#C5E5AE"
            strokeWidth={cellSize * 0.19}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.65"
          />

          {/* Pequeñas manchas decorativas */}

          {points.slice(1, -1).map((point, index) => (

            <ellipse
              key={index}
              cx={point.x}
              cy={point.y}
              rx={cellSize * 0.16}
              ry={cellSize * 0.12}
              fill="#52885F"
              opacity="0.55"
            />

          ))}

          {/* Cola */}

          <g
            transform={`
              translate(${tail.x} ${tail.y})
              rotate(${tailAngle})
              scale(${scale})
            `}
          >

            <path
              d="M -9 0 Q -4 -6 4 -6
                 L 4 6 Q -4 6 -9 0 Z"
              fill="#83B98B"
            />

          </g>

          {/* Cabeza */}

          <g
            transform={`
              translate(${head.x} ${head.y})
              rotate(${headAngle})
              scale(${scale})
            `}
          >

            {/* Forma de la cabeza */}

            <ellipse
              cx="0"
              cy="0"
              rx="9"
              ry="8.5"
              fill="#83B98B"
              stroke="#476F51"
              strokeWidth="0.7"
            />

            {/* Ojo superior */}

            <ellipse
              cx="3"
              cy="-4.5"
              rx="4.2"
              ry="4"
              fill="#FFFFFF"
            />

            {/* Ojo inferior */}

            <ellipse
              cx="3"
              cy="4.5"
              rx="4.2"
              ry="4"
              fill="#FFFFFF"
            />

            {/* Pupilas */}

            <circle
              cx="4.5"
              cy="-4.5"
              r="2.2"
              fill="#243B36"
            />

            <circle
              cx="4.5"
              cy="4.5"
              r="2.2"
              fill="#243B36"
            />

            {/* Brillo de los ojos */}

            <circle
              cx="5"
              cy="-5.3"
              r="0.8"
              fill="#FFFFFF"
            />

            <circle
              cx="5"
              cy="3.7"
              r="0.8"
              fill="#FFFFFF"
            />

            {/* Nariz */}

            <circle
              cx="7.5"
              cy="-1.5"
              r="0.6"
              fill="#476F51"
            />

            <circle
              cx="7.5"
              cy="1.5"
              r="0.6"
              fill="#476F51"
            />

            {/* Lengua animada */}

            <g className="snake-tongue">

              <path
                d="M 9 0 H 13
                   M 13 0 L 16 -2.5
                   M 13 0 L 16 2.5"
                stroke="#D98B96"
                strokeWidth="1.2"
                strokeLinecap="round"
                fill="none"
              />

            </g>

          </g>

        </g>

      ))}

    </g>

  );

}

export default Snake;
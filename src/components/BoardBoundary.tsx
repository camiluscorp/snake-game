import { useId } from "react";

import type { GameMode } from "../types/game.types";

interface BoardBoundaryProps {
  mode: GameMode;
  boardSize: number;
  cellSize: number;
}

function BoardBoundary({
  mode,
  boardSize,
  cellSize,
}: BoardBoundaryProps) {

  const brickId = useId();
  const stoneId = useId();
  const portalId = useId();

  const totalCells = Math.round(
    boardSize / cellSize
  );

  const positions = Array.from(
    { length: totalCells },
    (_, index) => index * cellSize + cellSize / 2
  );

  // ========================================
  // MODO CLÁSICO - PARED DE LADRILLOS
  // ========================================

  if (mode === "classic") {

    // Dimensiones de la pared.

    const wallWidth = 24;

    const brickWidth = 36;

    const brickHeight = 12;

    const cornerSize = 32;

    // Posiciones de las esquinas.

    const corners = [
      {
        x: -wallWidth,
        y: -wallWidth,
      },
      {
        x: boardSize + wallWidth - cornerSize,
        y: -wallWidth,
      },
      {
        x: -wallWidth,
        y: boardSize + wallWidth - cornerSize,
      },
      {
        x: boardSize + wallWidth - cornerSize,
        y: boardSize + wallWidth - cornerSize,
      },
    ];

    return (

      <g
        className="board-boundary board-brick-wall"
        aria-hidden="true"
      >

        <defs>

          {/* ========================================
              PATRÓN DE LADRILLOS
          ======================================== */}

          <pattern
            id={brickId}
            width={brickWidth}
            height={brickHeight * 2}
            patternUnits="userSpaceOnUse"
          >

            {/* Fondo del mortero */}

            <rect
              width={brickWidth}
              height={brickHeight * 2}
              fill="#B77D62"
            />

            {/* Primera fila de ladrillos */}

            <rect
              x="1"
              y="1"
              width={brickWidth - 2}
              height={brickHeight - 2}
              rx="2"
              fill="#D99A7D"
              stroke="#805D4B"
              strokeWidth="0.8"
            />

            {/* Iluminación de la primera fila */}

            <path
              d={`M 4 3 H ${brickWidth - 4}`}
              fill="none"
              stroke="#EDB89B"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Segunda fila - ladrillo izquierdo */}

            <rect
              x={-brickWidth / 2 + 1}
              y={brickHeight + 1}
              width={brickWidth - 2}
              height={brickHeight - 2}
              rx="2"
              fill="#C88B70"
              stroke="#805D4B"
              strokeWidth="0.8"
            />

            {/* Segunda fila - ladrillo derecho */}

            <rect
              x={brickWidth / 2 + 1}
              y={brickHeight + 1}
              width={brickWidth - 2}
              height={brickHeight - 2}
              rx="2"
              fill="#C88B70"
              stroke="#805D4B"
              strokeWidth="0.8"
            />

            {/* Iluminación de la segunda fila */}

            <path
              d={`
                M 0 ${brickHeight + 3}
                H ${brickWidth / 2 - 4}

                M ${brickWidth / 2 + 4}
                ${brickHeight + 3}
                H ${brickWidth}
              `}
              fill="none"
              stroke="#EDB89B"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

          </pattern>

          {/* ========================================
              DEGRADADO DE LAS PIEDRAS
          ======================================== */}

          <linearGradient
            id={stoneId}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >

            <stop
              offset="0%"
              stopColor="#F0D5B6"
            />

            <stop
              offset="50%"
              stopColor="#D9B895"
            />

            <stop
              offset="100%"
              stopColor="#C29B76"
            />

          </linearGradient>

        </defs>

        {/* ========================================
            PARED SUPERIOR
        ======================================== */}

        <rect
          x="0"
          y={-wallWidth}
          width={boardSize}
          height={wallWidth}
          fill={`url(#${brickId})`}
        />

        {/* ========================================
            PARED INFERIOR
        ======================================== */}

        <rect
          x="0"
          y={boardSize}
          width={boardSize}
          height={wallWidth}
          fill={`url(#${brickId})`}
        />

        {/* ========================================
            PARED IZQUIERDA
        ======================================== */}

        <g
          transform={`
            translate(0 0)
            rotate(90)
          `}
        >

          <rect
            x="0"
            y="0"
            width={boardSize}
            height={wallWidth}
            fill={`url(#${brickId})`}
          />

        </g>

        {/* ========================================
            PARED DERECHA
        ======================================== */}

        <g
          transform={`
            translate(${boardSize + wallWidth} 0)
            rotate(90)
          `}
        >

          <rect
            x="0"
            y="0"
            width={boardSize}
            height={wallWidth}
            fill={`url(#${brickId})`}
          />

        </g>

        {/* ========================================
            CONTORNO EXTERIOR
        ======================================== */}

        <rect
          x={-wallWidth}
          y={-wallWidth}
          width={boardSize + wallWidth * 2}
          height={boardSize + wallWidth * 2}
          rx="10"
          fill="none"
          stroke="#805D4B"
          strokeWidth="3"
        />

        {/* ========================================
            CONTORNO INTERIOR
        ======================================== */}

        <rect
          x="-1"
          y="-1"
          width={boardSize + 2}
          height={boardSize + 2}
          fill="none"
          stroke="#805D4B"
          strokeWidth="2"
        />

        {/* ========================================
            PIEDRAS DE LAS ESQUINAS
        ======================================== */}

        {corners.map((corner, index) => (

          <g
            key={index}
            transform={`
              translate(${corner.x} ${corner.y})
            `}
          >

            {/* Sombra de la piedra */}

            <rect
              x="0"
              y="0"
              width={cornerSize}
              height={cornerSize}
              rx="8"
              fill="#B28A68"
              stroke="#805D4B"
              strokeWidth="2.5"
            />

            {/* Superficie de la piedra */}

            <rect
              x="3"
              y="3"
              width={cornerSize - 6}
              height={cornerSize - 7}
              rx="5"
              fill={`url(#${stoneId})`}
            />

            {/* Relieve superior */}

            <path
              d={`
                M 6 12
                V 8
                Q 6 6 9 6
                H ${cornerSize - 9}
              `}
              fill="none"
              stroke="#F8E4CA"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Sombra inferior */}

            <path
              d={`
                M 7 ${cornerSize - 6}
                H ${cornerSize - 7}
              `}
              fill="none"
              stroke="#A98260"
              strokeWidth="2"
              strokeLinecap="round"
            />

          </g>

        ))}

      </g>

    );

  }

  // ========================================
  // MODO LIBRE - PORTALES DE ENERGÍA
  // PALETA MONOCROMÁTICA AZUL
  // ========================================

  return (

    <g
      className="board-boundary board-portal"
      aria-hidden="true"
    >

      <defs>

        {/* Degradado de energía */}

        <linearGradient
          id={portalId}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >

          <stop
            offset="0%"
            stopColor="var(--blue-600)"
          />

          <stop
            offset="50%"
            stopColor="var(--blue-400)"
          />

          <stop
            offset="100%"
            stopColor="var(--blue-600)"
          />

        </linearGradient>

      </defs>

      {/* Resplandor exterior */}

      <rect
        className="portal-glow"
        x="0"
        y="0"
        width={boardSize}
        height={boardSize}
        rx="10"
        fill="none"
        stroke="var(--blue-300)"
        strokeWidth="18"
      />

      {/* Borde principal de energía */}

      <rect
        x="0"
        y="0"
        width={boardSize}
        height={boardSize}
        rx="10"
        fill="none"
        stroke={`url(#${portalId})`}
        strokeWidth="8"
      />

      {/* Partículas de energía */}

      {positions.map((position, index) => (

        <g
          key={index}
          className="portal-particle"
          style={{
            animationDelay: `${-index * 0.15}s`,
          }}
          fill="var(--blue-50)"
        >

          <circle
            cx={position}
            cy="0"
            r="2.5"
          />

          <circle
            cx={position}
            cy={boardSize}
            r="2.5"
          />

          <circle
            cx="0"
            cy={position}
            r="2.5"
          />

          <circle
            cx={boardSize}
            cy={position}
            r="2.5"
          />

        </g>

      ))}

    </g>

  );

}

export default BoardBoundary;
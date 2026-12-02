function GameInstructions() {
  return (
    <section
      className="game-instructions"
      aria-label="Instrucciones del juego"
    >

      {/* ========================================
          INSTRUCCIONES PARA DISPOSITIVOS MÓVILES
      ======================================== */}

      <div className="instruction-mobile">

        <div className="instruction-icon">

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M8 13V5a2 2 0 0 1 4 0v6" />

            <path d="M12 11V9a2 2 0 0 1 4 0v3" />

            <path d="M16 12v-1a2 2 0 0 1 4 0v4a7 7 0 0 1-7 7h-1c-3 0-5-2-7-5l-2-3a2 2 0 0 1 3-2l2 2" />

          </svg>

        </div>

        <div className="instruction-content">

          <span className="instruction-title">
            ¿Cómo jugar?
          </span>

          <p className="instruction-description">
            Desliza el dedo sobre el tablero
            o utiliza los botones de dirección.
          </p>

        </div>

      </div>

      {/* ========================================
          INSTRUCCIONES PARA COMPUTADORAS
      ======================================== */}

      <div className="instruction-desktop">

        <div className="instruction-icon">

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >

            <rect
              x="2"
              y="5"
              width="20"
              height="14"
              rx="2"
            />

            <path d="M6 9h.01" />
            <path d="M10 9h.01" />
            <path d="M14 9h.01" />
            <path d="M18 9h.01" />

            <path d="M6 13h.01" />
            <path d="M10 13h.01" />
            <path d="M14 13h.01" />
            <path d="M18 13h.01" />

            <path d="M8 16h8" />

          </svg>

        </div>

        <div className="instruction-content">

          <span className="instruction-title">
            ¿Cómo jugar?
          </span>

          <p className="instruction-description">
            Utiliza las flechas del teclado
            para moverte y la barra espaciadora
            para pausar o continuar.
          </p>

        </div>

      </div>

    </section>
  );
}

export default GameInstructions;
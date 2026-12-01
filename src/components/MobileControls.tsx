import type { Direction } from "../types/game.types";

interface MobileControlsProps {
  onDirectionChange: (direction: Direction) => void;
  disabled: boolean;
}

function MobileControls({
  onDirectionChange,
  disabled,
}: MobileControlsProps) {
  return (
    <section
      className="mobile-controls"
      aria-label="Controles de dirección"
    >
      <span className="mobile-controls-title">
        Control de dirección
      </span>

      <div className="direction-pad">

        {/* Arriba */}
        <button
          type="button"
          className="direction-button direction-up"
          aria-label="Mover hacia arriba"
          disabled={disabled}
          onClick={() =>
            onDirectionChange({ x: 0, y: -1 })
          }
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 15 6-6 6 6" />
          </svg>
        </button>

        {/* Izquierda */}
        <button
          type="button"
          className="direction-button direction-left"
          aria-label="Mover hacia la izquierda"
          disabled={disabled}
          onClick={() =>
            onDirectionChange({ x: -1, y: 0 })
          }
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m15 6-6 6 6 6" />
          </svg>
        </button>

        {/* Abajo */}
        <button
          type="button"
          className="direction-button direction-down"
          aria-label="Mover hacia abajo"
          disabled={disabled}
          onClick={() =>
            onDirectionChange({ x: 0, y: 1 })
          }
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>

        {/* Derecha */}
        <button
          type="button"
          className="direction-button direction-right"
          aria-label="Mover hacia la derecha"
          disabled={disabled}
          onClick={() =>
            onDirectionChange({ x: 1, y: 0 })
          }
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m9 6 6 6-6 6" />
          </svg>
        </button>

      </div>

      <p className="mobile-instructions">
        Utiliza los botones o desliza el dedo
        sobre el tablero.
      </p>
    </section>
  );
}

export default MobileControls;
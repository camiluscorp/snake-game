import { useRef } from "react";

import type { PointerEvent } from "react";
import type { Direction } from "../types/game.types";

interface SwipePosition {
  x: number;
  y: number;
  pointerId: number;
}

const MIN_SWIPE_DISTANCE = 20;

export function useSwipe(
  onDirectionChange: (direction: Direction) => void,
  enabled: boolean = true
) {
  const startPosition = useRef<SwipePosition | null>(
    null
  );

  const handlePointerDown = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    if (!enabled || event.pointerType === "mouse") {
      return;
    }

    if (!event.isPrimary) {
      return;
    }

    startPosition.current = {
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId,
    };

    event.currentTarget.setPointerCapture(
      event.pointerId
    );
  };

  const handlePointerMove = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    const start = startPosition.current;

    if (
      !enabled ||
      !start ||
      start.pointerId !== event.pointerId
    ) {
      return;
    }

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;

    const distance = Math.max(
      Math.abs(deltaX),
      Math.abs(deltaY)
    );

    // Evitar movimientos accidentales.
    if (distance < MIN_SWIPE_DISTANCE) {
      return;
    }

    // Movimiento horizontal.
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      onDirectionChange({
        x: deltaX > 0 ? 1 : -1,
        y: 0,
      });
    } else {
      // Movimiento vertical.
      onDirectionChange({
        x: 0,
        y: deltaY > 0 ? 1 : -1,
      });
    }

    // Permitir otro gesto sin levantar el dedo.
    startPosition.current = {
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId,
    };
  };

  const handlePointerEnd = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    if (
      startPosition.current?.pointerId ===
      event.pointerId
    ) {
      startPosition.current = null;
    }
  };

  return {
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerEnd,
    onPointerCancel: handlePointerEnd,
    onLostPointerCapture: handlePointerEnd,
  };
}
import { useState } from "react";

import GameModeSelector from
  "./components/GameModeSelector";

import SnakeGame from
  "./components/SnakeGame";

import HighScores from
  "./components/HighScores";

import type {
  GameMode,
  GameScreen,
} from "./types/game.types";

import "./App.css";

function App() {

  // ========================================
  // ESTADOS DE NAVEGACIÓN
  // ========================================

  const [screen, setScreen] =
    useState<GameScreen>("menu");

  const [selectedMode, setSelectedMode] =
    useState<GameMode | null>(null);

  // ========================================
  // SELECCIONAR MODALIDAD
  // ========================================

  const handleSelectMode = (mode: GameMode) => {

    setSelectedMode(mode);

    setScreen("game");

  };

  // ========================================
  // REGRESAR AL MENÚ
  // ========================================

  const handleBackToMenu = () => {

    setSelectedMode(null);

    setScreen("menu");

  };

  // ========================================
  // MOSTRAR RÉCORDS
  // ========================================

  const handleShowHighScores = () => {

    setScreen("high-scores");

  };

  // ========================================
  // PANTALLA DE RÉCORDS
  // ========================================

  if (screen === "high-scores") {

    return (
      <HighScores
        onBackToMenu={handleBackToMenu}
      />
    );

  }

  // ========================================
  // PANTALLA DEL JUEGO
  // ========================================

  if (screen === "game" && selectedMode) {

    return (
      <SnakeGame
        mode={selectedMode}
        onBackToMenu={handleBackToMenu}
      />
    );

  }

  // ========================================
  // MENÚ PRINCIPAL
  // ========================================

  return (
    <GameModeSelector
      onSelectMode={handleSelectMode}
      onShowHighScores={handleShowHighScores}
    />
  );

}

export default App;
import { useState } from "react";

import GameModeSelector from "./components/GameModeSelector";
import SnakeGame from "./components/SnakeGame";

import type { GameMode } from "./types/game.types";

import "./App.css";

function App() {

  // Modalidad seleccionada por el usuario.

  const [selectedMode, setSelectedMode] =
    useState<GameMode | null>(null);

  // Seleccionar una modalidad.

  const handleSelectMode = (mode: GameMode) => {
    setSelectedMode(mode);
  };

  // Regresar al menú principal.

  const handleBackToMenu = () => {
    setSelectedMode(null);
  };

  // Mostrar el menú principal.

  if (selectedMode === null) {

    return (
      <GameModeSelector
        onSelectMode={handleSelectMode}
      />
    );

  }

  // Mostrar el juego con la modalidad seleccionada.

  return (
    <SnakeGame
      key={selectedMode}
      mode={selectedMode}
      onBackToMenu={handleBackToMenu}
    />
  );

}

export default App;
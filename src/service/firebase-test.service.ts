import {
  getHighScores,
  saveHighScore,
} from "./high-score.service";

export async function testFirebaseConnection(): Promise<void> {

  try {

    console.log("Consultando récords actuales...");

    const records = await getHighScores("classic");

    console.table(records);

    console.log("Registrando récord de prueba...");

    const result = await saveHighScore({
      playerName: "Jugador Prueba",
      gameMode: "classic",
      score: 100,
    });

    console.log("Resultado del registro:", result);

    if (result.saved) {

      console.log("Récord guardado correctamente.");

      const updatedRecords = await getHighScores(
        "classic"
      );

      console.table(updatedRecords);

    }

  } catch (error) {

    console.error("Error en la prueba de Firebase:", error);

  }

}
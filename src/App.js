// Importamos los estilos globales del componente y los hooks useState y useEffect de React
import './App.css';
import { useState, useEffect } from "react";
// Importamos los componentes hijos que representan la cabecera, el tablero y el botón de reinicio
import Header from "./Header";
import Board from "./Board";
import Reset from "./Reset";

// Constantes fuera del componente para evitar repetir cadenas de texto y prevenir errores tipográficos
// (al estar fuera, no se vuelven a crear en cada renderizado)
const PLAYERX = "Player 1 - Xs";
const PLAYER0 = "Player 2 - 0s";

function App() {
  // Estado que controla de quién es el turno actual; empieza jugando el Jugador 1 (PLAYERX)
  const [turn, setTurn] = useState(PLAYERX);

  // Estado que representa el tablero de 3x3 como una matriz (array de 3 filas, cada una con 3 casillas).
  // El guion "-" indica que la casilla está vacía al inicio.
  const [values, setValues] = useState([
    ["-", "-", "-"],
    ["-", "-", "-"],
    ["-", "-", "-"]
  ]);

  // Estado para llevar la cuenta de cuántos movimientos se han realizado en la partida actual
  const [moves, setMoves] = useState(0);

  // Al montar el componente ([]), recuperamos un estado guardado de partida desde una API JSON externa
  useEffect(() => {
    // Función asíncrona interna para poder usar await dentro del efecto
    async function fetchData() {
      const res = await fetch("https://api.npoint.io/c734e05e43c5b87dd971");
      // Parseamos el cuerpo de la respuesta como JSON (esperamos { turn, values, moves })
      const myjson = await res.json();
      // Sincronizamos los tres estados de la partida con los datos recibidos del servidor
      setTurn(myjson.turn);
      setValues(myjson.values);
      setMoves(myjson.moves);
    }
    fetchData();
  }, []);

  // Se ejecuta cuando el usuario pulsa una casilla en Board, recibiendo su fila y columna
  function appClick(rowNumber, columnNumber) {
    console.log("CLICK en " + rowNumber + columnNumber);

    // Hacemos una copia profunda de la matriz para no mutar directamente el estado 'values'
    let valuesCopy = JSON.parse(JSON.stringify(values));

    // Decidimos qué ficha toca poner según de quién sea el turno actual
    let newMovement = turn === PLAYERX ? "X" : "0";

    // Colocamos la ficha en la posición pulsada de la copia
    valuesCopy[rowNumber][columnNumber] = newMovement;

    // Alternamos el turno al otro jugador
    setTurn(turn === PLAYERX ? PLAYER0 : PLAYERX);

    // Guardamos la nueva matriz como estado para que React vuelva a dibujar el tablero
    setValues(valuesCopy);

    // Incrementamos el contador de movimientos usando la función actualizadora (valor previo + 1)
    setMoves(moves => moves + 1);
  }

  // Reinicia toda la partida a su estado inicial: turno del Jugador 1, tablero vacío y 0 movimientos
  function resetClick() {
    console.log("Reset");
    setTurn(PLAYERX);
    setValues([
      ["-", "-", "-"],
      ["-", "-", "-"],
      ["-", "-", "-"]
    ]);
    setMoves(0);
  }

  return (
    <div className="App">
      <h2>TicTacToe</h2>
      
      {/* Pasamos el turno actual por props a Header para mostrar a quién le toca jugar */}
      <Header turn={turn} />

      {/* Pasamos la matriz del tablero y la función appClick a Board para gestionar los clics */}
      <Board values={values} appClick={appClick} />

      {/* Mostramos el total de movimientos realizados hasta ahora */}
      <h3>Número de movimientos: {moves}</h3>

      {/* Pasamos resetClick a Reset para que al pulsar reiniciar se limpie el tablero y el contador */}
      <Reset resetClick={resetClick} />

    </div>
  );
}

export default App;
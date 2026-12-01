// Definimos fuera del componente el objeto de estilos para cada casilla (100x100 píxeles).
// Al estar fuera, no se vuelve a crear en cada renderizado de cada casilla.
const squareStyle = {
    height: "100px",
    width: "100px"
};

// Componente que representa una única casilla interactiva del tablero
export default function Square(props){
    // Renderiza un <button> con el tamaño definido en squareStyle
    // y muestra dentro el valor de la casilla ("-", "X" o "0") recibido por props desde Board
    return <button style={squareStyle}>{props.value}</button>;
}